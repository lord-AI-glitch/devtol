import fs from 'node:fs';
import path from 'node:path';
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
