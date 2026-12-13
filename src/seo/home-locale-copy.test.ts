import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';
import { getHomePrerenderContent } from '../../scripts/seo-content-templates';

// The localized home pages served their hero and pillar copy from the English
// fallback because locales/<lang>.yml had no `home.hero` or `home.pillars` map
// at all. These are the keys `src/pages/Home.page.vue` renders after hydration.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

const HYDRATED_KEYS = [
  ['hero', 'title'],
  ['hero', 'description'],
  ['hero', 'searchPlaceholder'],
  ['pillars', 'privacyTitle'],
  ['pillars', 'privacyDesc'],
  ['pillars', 'speedTitle'],
  ['pillars', 'speedDesc'],
  ['pillars', 'frictionlessTitle'],
  ['pillars', 'frictionlessDesc'],
  ['categories', 'featuredTools'],
];

// Each locale is proved to be written in its own language by requiring one of its
// native function words. Product and technology names (DevTol, PDF, JWT,
// WebAssembly, PWA, OCR) are the stated exception and are not tested against, so
// a copy-paste of the English arm is the only thing that can fail here.
const MARKERS: Record<string, RegExp> = {
  de: /\b(und|die|deine|deiner|für|nicht|ohne|als)\b/i,
  es: /\b(y|de|tus|sin|para|con|que|una)\b/i,
  fr: /\b(et|les|vos|sans|pour|dans|aucun|une)\b/i,
  no: /\b(og|dine|ingen|for|fullstendig|som|uten)\b/i,
  pt: /\b(e|dos|seus|sem|para|suas|nenhum|totalmente)\b/i,
  vi: /\b(và|của|không|trong|bạn|khi|được)\b/i,
};

function home(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8')).home;
}

const englishHome = home('en');

describe.each(localizedLangs)('home catalog for /%s/', (lang) => {
  const catalog = home(lang);

  it.each(HYDRATED_KEYS.map(k => [k.join('.'), k]))(
    'renders %s from the page catalog, not the English fallback',
    (_label, keyPath) => {
      const value = keyPath.reduce((node: any, part) => node?.[part], catalog);
      const english = keyPath.reduce((node: any, part) => node?.[part], englishHome);
      expect(typeof value).toBe('string');
      expect(value.trim().length).toBeGreaterThan(2);
      expect(value).not.toBe(english);
    },
  );

  it('keeps the English arm of the catalog out of the served copy', () => {
    const prose = HYDRATED_KEYS
      .map(keyPath => keyPath.reduce((node: any, part) => node?.[part], catalog))
      .join(' ');

    for (const phrase of ['Your files', 'never leave', 'free tools', 'running entirely',
      'in your browser', 'No accounts', 'processed solely', 'Install DevTol',
      'Popular & Essential', 'Total Client-Side Privacy', 'Instant Execution']) {
      expect(prose).not.toContain(phrase);
    }

    if (MARKERS[lang]) {
      expect(prose).toMatch(MARKERS[lang]);
    }
    else {
      // uk is Cyrillic and zh is Han: the page language is provable by script.
      const native = prose.match(/[Ѐ-ӿ㐀-鿿぀-ヿ]/g)?.length ?? 0;
      expect(native / prose.length).toBeGreaterThan(0.3);
    }
  });
});

describe('english and arabic home catalogs', () => {
  it('keep the copy they had before this change', () => {
    expect(englishHome.categories.featuredTools).toBe('Popular & Essential Tools');
    expect(englishHome.hero.title).toContain('Never Leave Your Browser');
    expect(home('ar').hero.title.length).toBeGreaterThan(10);
    expect(home('ar').pillars.privacyTitle.length).toBeGreaterThan(2);
  });
});

describe('getHomePrerenderContent hero arm', () => {
  it.each(localizedLangs)('prerenders the /%s/ hero from the page catalog', (lang) => {
    const body = getHomePrerenderContent(lang, [], home(lang));
    expect(body).toContain(home(lang).hero.title);
    expect(body).toContain(home(lang).hero.description);
    expect(body).not.toContain('Files Never Leave Your Browser');
  });

  it('leaves the english and arabic literals untouched', () => {
    expect(getHomePrerenderContent('en', [], englishHome))
      .toContain('DevTol — Private PDF Tools & Developer Toolbox (Files Never Leave Your Browser)');
    expect(getHomePrerenderContent('ar', [], home('ar')))
      .toContain('DevTol — أدوات PDF الخاصة وأدوات المطورين');
    // Without a catalog argument every language keeps its literal arm, so an old
    // call site cannot silently lose content.
    expect(getHomePrerenderContent('de', [])).toContain('Files Never Leave Your Browser');
  });
});

// `src/tools/tools.store.ts` labels every category with
// t(`tools.categories.${name.toLowerCase()}`, name), so a key missing from a catalog
// does not fail the build — it silently paints the English category name on the
// filtered home after hydration. The vocabulary is read from the source list instead
// of a hand-copied array so a new category cannot pass by being forgotten here.
const toolsIndex = fs.readFileSync(path.join(repoRoot, 'src', 'tools', 'index.ts'), 'utf8');
const sourceCategories = [...new Set(
  [...toolsIndex.matchAll(/^ {4}name: '(.+?)',$/gm)].map(match => match[1].toLowerCase()),
)];

const englishDoc = YAML.parse(fs.readFileSync(path.join(localesDir, 'en.yml'), 'utf8'));

// Words spelled identically in the locale and in English, so equality proves nothing
// about a missing translation: they are pinned to the expected spelling instead.
const SHARED_CATEGORY_SPELLINGS: Record<string, string[]> = {
  de: ['web', 'text'],
  no: ['web', 'data'],
  es: ['web'],
  fr: ['web'],
  pt: ['web'],
  vi: ['web'],
  zh: ['web'],
  uk: [],
};

function catalogDoc(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8'));
}

describe('hydrated category buttons on the localized homes', () => {
  it('derives a non-trivial category vocabulary from the tools source', () => {
    expect(sourceCategories.length).toBeGreaterThanOrEqual(15);
    expect(sourceCategories).toContain('pdf tools');
    expect(sourceCategories).toContain('image & media');
  });

  it.each(localizedLangs)('%s resolves every source category to its own label', (lang) => {
    const categories = catalogDoc(lang).tools?.categories ?? {};
    const shared = SHARED_CATEGORY_SPELLINGS[lang] ?? [];
    for (const key of sourceCategories) {
      const value = categories[key];
      expect(typeof value, `${lang} is missing tools.categories.${key}`).toBe('string');
      expect((value as string).trim().length, `${lang} has an empty tools.categories.${key}`)
        .toBeGreaterThan(1);
      if (!shared.includes(key)) {
        expect(value, `${lang} renders the English fallback for ${key}`)
          .not.toBe(englishDoc.tools.categories[key]);
      }
    }
  });

  it.each(localizedLangs)('%s spells every shared category label as the language does', (lang) => {
    const categories = catalogDoc(lang).tools?.categories ?? {};
    for (const key of SHARED_CATEGORY_SPELLINGS[lang] ?? []) {
      expect(typeof categories[key], `${lang} is missing tools.categories.${key}`).toBe('string');
    }
  });

  it('keeps the english and arabic category arms on their own literals', () => {
    expect(englishDoc.tools.categories['pdf tools']).toBe('PDF Tools');
    const arabic = catalogDoc('ar').tools.categories;
    for (const key of sourceCategories) {
      expect(typeof arabic[key], `arabic is missing tools.categories.${key}`).toBe('string');
      expect(arabic[key]).not.toBe(englishDoc.tools.categories[key]);
    }
  });
});

// Tool blurbs are the other half of the home grid. Titles are out of scope because the
// tool name stays a product name in every language, but a description copied verbatim
// from the English arm is untranslated copy served to a localized visitor.
const englishSlugs = Object.keys(englishDoc.tools)
  .filter(slug => slug !== 'categories' && typeof englishDoc.tools[slug]?.description === 'string');

describe('tool descriptions in the localized catalogs', () => {
  it.each(localizedLangs)('%s translates every tool description it publishes', (lang) => {
    const tools = catalogDoc(lang).tools;
    const englishLiteral = englishSlugs.filter(slug => tools[slug]?.description
      === englishDoc.tools[slug].description);
    expect(englishLiteral, `${lang} copies the English description for: ${englishLiteral.join(', ')}`)
      .toEqual([]);
  });

  it.each(localizedLangs)('%s publishes a description for every english tool slug', (lang) => {
    const tools = catalogDoc(lang).tools;
    const absent = englishSlugs.filter(slug => typeof tools[slug]?.description !== 'string');
    expect(absent, `${lang} has no tools.<slug>.description for: ${absent.join(', ')}`).toEqual([]);
  });
});

// The catalogs prove what the page asks for; this proves what the server actually
// served. A card blurb copied out of en.yml can only reach dist through a missing
// catalog entry, so the delivered home is read back after the prerender step.
// REQUIRE_DIST is set by the post-build step: there a missing dist is a failure, not a skip.
const distDir = path.join(repoRoot, 'dist');
const distReady = fs.existsSync(path.join(distDir, 'de', 'index.html'));
const requireDist = process.env.REQUIRE_DIST === '1';

function visibleText(lang: string) {
  return fs.readFileSync(path.join(distDir, lang, 'index.html'), 'utf8')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, '\'')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

// Only multi-word prose is demanded: single technical nouns (Crypto, Converter, Web)
// are legal inside product names and standards names such as "W3C Web Crypto API".
const englishProse = englishSlugs
  .map(slug => englishDoc.tools[slug].description as string)
  .filter(text => text.split(/\s+/).length >= 3);

describe.skipIf(!distReady && !requireDist)('delivered localized home body', () => {
  it.each(localizedLangs)('/%s/ serves no english tool blurb', (lang) => {
    expect(distReady, `REQUIRE_DIST=1 but dist/${lang}/index.html was never built`).toBe(true);
    const text = visibleText(lang);
    const leaked = englishProse.filter(prose => text.includes(prose));
    expect(leaked, `/${lang}/ serves the English description for: ${leaked.join(' | ')}`).toEqual([]);
  });

  it.each(localizedLangs)('/%s/ serves its own hero copy', (lang) => {
    expect(visibleText(lang)).toContain(home(lang).hero.title);
  });
});
