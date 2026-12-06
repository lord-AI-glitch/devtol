import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';

// PR2a (SEO plan priority 2, spec §4): the titles and meta descriptions of the
// fixed pages and the /vs/ pages move from literals inside the prerender script
// into locales/<lang>.yml under a `pages:` map keyed by path slug.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');
const prerenderScript = path.join(repoRoot, 'scripts', 'prerender-seo-pages.js');
const distDir = path.join(repoRoot, 'dist');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// 4 editorial pages (the legal ones stay English-only) + 8 /vs/ pages = 12.
const pr2aPages = [
  'guides',
  'deals',
  'pdf-tools',
  'about',
  'vs/ilovepdf',
  'vs/smallpdf',
  'vs/cyberchef',
  'vs/devutils',
  'vs/jwt-io',
  'vs/jsonlint',
  'vs/regex101',
  'vs/base64decode',
];

const legalPages = ['privacy-policy', 'terms-of-service', 'contact', 'disclaimer'];

// `buildTitle` keeps the base title intact as long as base + ' | DevTol' fits in
// the 62-char SERP budget, so a base of at most 53 chars can never be cut.
const TITLE_MAX_BASE = 53;
// A localized page description is published verbatim (it skips the generic
// language tail the tool pages get), so only the SERP ceiling applies.
const DESC_MIN_BASE = 60;
const DESC_MAX_BASE = 158;

function loadLocale(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8')) as {
    pages?: Record<string, { title?: string; description?: string }>
    tools?: Record<string, { title?: string; description?: string }>
  };
}

function pageEntry(lang: string, slug: string) {
  return loadLocale(lang).pages?.[slug];
}

describe('PR2a localized page titles and descriptions', () => {
  it('covers exactly the 12 PR2a pages and none of the legal pages', () => {
    expect(pr2aPages).toHaveLength(12);
    for (const legal of legalPages) {
      expect(pr2aPages).not.toContain(legal);
    }
  });

  // PR2b extends the same `pages:` map with the 26 scenario sub-tool pages, so this
  // checks containment (and uniqueness) instead of an exhaustive key set: a second
  // `pages:` block in one file makes YAML.parse throw and the prerender silently loses
  // the whole locale.
  it('declares the same 12 keys in every localized locale', () => {
    for (const lang of localizedLangs) {
      const pages = loadLocale(lang).pages;
      expect(pages, `locales/${lang}.yml has no pages: section`).toBeTypeOf('object');
      const keys = Object.keys(pages ?? {});
      expect(new Set(keys).size, `locales/${lang}.yml has duplicate pages keys`).toBe(keys.length);
      for (const slug of pr2aPages) {
        expect(keys, `locales/${lang}.yml pages keys`).toContain(slug);
      }
    }
  });

  it('carries 192 non-empty strings inside the SERP budgets', () => {
    let strings = 0;
    for (const lang of localizedLangs) {
      for (const slug of pr2aPages) {
        const entry = pageEntry(lang, slug);
        for (const field of ['title', 'description'] as const) {
          const value = entry?.[field];
          expect(value, `${lang}/${slug}.${field} is missing`).toBeTypeOf('string');
          const text = String(value);
          expect(text.trim(), `${lang}/${slug}.${field} is blank`).toEqual(text);
          expect(text).not.toMatch(/[\n\t]/);
          if (field === 'title') {
            expect(text.length, `${lang}/${slug}.title too long`).toBeLessThanOrEqual(TITLE_MAX_BASE);
            expect(text.length, `${lang}/${slug}.title too short`).toBeGreaterThanOrEqual(12);
          }
          else {
            expect(text.length, `${lang}/${slug}.description too long`).toBeLessThanOrEqual(DESC_MAX_BASE);
            expect(text.length, `${lang}/${slug}.description too short`).toBeGreaterThanOrEqual(DESC_MIN_BASE);
          }
          strings += 1;
        }
      }
    }
    expect(strings).toBe(192);
  });

  it('is translated, not copied: no two locales share a string for one page', () => {
    const scripts: Record<string, RegExp> = {
      uk: /[\u0400-\u04FF]/,
      zh: /[\u4E00-\u9FFF]/,
      vi: /[\u1E00-\u1EFF]/,
    };
    for (const slug of pr2aPages) {
      for (const field of ['title', 'description'] as const) {
        const values = localizedLangs.map(lang => String(pageEntry(lang, slug)?.[field] ?? ''));
        expect(new Set(values).size, `${slug}.${field} is not localized per language`).toBe(localizedLangs.length);
      }
    }
    for (const [lang, pattern] of Object.entries(scripts)) {
      for (const slug of pr2aPages) {
        expect(String(pageEntry(lang, slug)?.title ?? ''), `${lang}/${slug}.title has no ${lang} characters`).toMatch(pattern);
      }
    }
  });

  it('reads the localized pair from the prerender script', () => {
    const source = fs.readFileSync(prerenderScript, 'utf8');
    expect(source).toMatch(/locales\[lang\]\?\.pages|allLocales\[lang\]\?\.pages/);
    expect(source).toMatch(/function localizedPageSeo|const localizedPageSeo/);
  });

  it('fixes the Portuguese docker-run tool title that shipped in Spanish', () => {
    const title = loadLocale('pt').tools?.['docker-run-to-docker-compose-converter']?.title;
    expect(title).toBe('Conversor de Docker run para Docker Compose');
  });
});

const distReady = fs.existsSync(path.join(distDir, 'de', 'guides', 'index.html'));
describe.skipIf(!distReady)('PR2a prerendered output', () => {
  it('publishes the localized title and description on every PR2a page', () => {
    for (const lang of localizedLangs) {
      for (const slug of pr2aPages) {
        const file = path.join(distDir, lang, `${slug}/index.html`);
        expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
        const html = fs.readFileSync(file, 'utf8');
        const entry = pageEntry(lang, slug);
        const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
        const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
        const escapeHtml = (value: string) => value
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        const expectedTitle = escapeHtml(String(entry?.title));
        expect(title.startsWith(expectedTitle), `${lang}/${slug} title is not localized: ${title}`).toBe(true);
        expect(description, `${lang}/${slug} description`).toBe(escapeHtml(String(entry?.description)));
      }
    }
  });
});
