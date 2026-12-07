import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';

// PR2b (SEO plan priority 2, spec §4): the 26 scenario sub-tool pages move their
// titles and meta descriptions into the same `pages:` map in locales/<lang>.yml that
// PR2a introduced. PR2a (12 pages: 4 editorial + 8 /vs/) is merged into main, so this
// file only guards the remaining 26 of the 38 localizable pages, plus the four legal
// pages and Arabic, which stay on the literals in the prerender script.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');
const prerenderScript = path.join(repoRoot, 'scripts', 'prerender-seo-pages.js');
const distDir = path.join(repoRoot, 'dist');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// 34 programmatic scenarios minus the 8 /vs/ pages already handled by PR2a.
const pr2bPages = [
  'docker-run-to-compose/nginx',
  'docker-run-to-compose/postgres',
  'docker-run-to-compose/redis',
  'docker-run-to-compose/mysql',
  'docker-run-to-compose/mongodb',
  'docker-run-to-compose/rabbitmq',
  'docker-run-to-compose/wordpress',
  'color-converter/hex-to-rgb',
  'color-converter/rgb-to-hex',
  'color-converter/hex-to-hsl',
  'color-converter/rgb-to-hsl',
  'date-converter/unix-timestamp-to-utc',
  'date-converter/unix-timestamp-to-iso',
  'date-converter/iso-to-unix-timestamp',
  'compress-pdf/100kb',
  'compress-pdf/200kb',
  'compress-pdf/500kb',
  'compress-pdf/1mb',
  'merge-pdf/combine-two-pdfs',
  'merge-pdf/merge-scanned-documents',
  'pdf-split/extract-pages',
  'pdf-split/split-by-range',
  'pdf-to-image/pdf-to-jpg',
  'pdf-to-image/pdf-to-png',
  'images-to-pdf/jpg-to-pdf',
  'images-to-pdf/png-to-pdf',
];

// Kept out of scope on purpose: the legal pages publish English-only, and the PR2a
// slugs already ship from main, so this branch must leave both groups exactly as they are.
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

const TITLE_MAX_BASE = 53;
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

describe('PR2b localized sub-tool page titles and descriptions', () => {
  it('covers exactly the 26 sub-tool pages and no PR2a or legal page', () => {
    expect(pr2bPages).toHaveLength(26);
    expect(new Set(pr2bPages).size).toBe(26);
    for (const slug of pr2aPages) {
      expect(pr2bPages).not.toContain(slug);
    }
    for (const legal of legalPages) {
      expect(pr2bPages).not.toContain(legal);
    }
  });

  it('declares all 26 keys in every localized locale', () => {
    for (const lang of localizedLangs) {
      const pages = loadLocale(lang).pages;
      expect(pages, `locales/${lang}.yml has no pages: section`).toBeTypeOf('object');
      for (const slug of pr2bPages) {
        expect(Object.keys(pages ?? {}), `locales/${lang}.yml pages keys`).toContain(slug);
      }
    }
  });

  it('carries 416 non-empty strings inside the SERP budgets', () => {
    let strings = 0;
    for (const lang of localizedLangs) {
      for (const slug of pr2bPages) {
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
    expect(strings).toBe(416);
  });

  it('is translated, not copied: no two locales share a string for one page', () => {
    const scripts: Record<string, RegExp> = {
      uk: /[\u0400-\u04FF]/,
      zh: /[\u4E00-\u9FFF]/,
      vi: /[\u1E00-\u1EFF]/,
    };
    for (const slug of pr2bPages) {
      for (const field of ['title', 'description'] as const) {
        const values = localizedLangs.map(lang => String(pageEntry(lang, slug)?.[field] ?? ''));
        expect(new Set(values).size, `${slug}.${field} is not localized per language`).toBe(localizedLangs.length);
      }
    }
    for (const [lang, pattern] of Object.entries(scripts)) {
      for (const slug of pr2bPages) {
        expect(String(pageEntry(lang, slug)?.title ?? ''), `${lang}/${slug}.title has no ${lang} characters`).toMatch(pattern);
      }
    }
  });

  it('reads the localized pair for the scenario pages from the prerender script', () => {
    const source = fs.readFileSync(prerenderScript, 'utf8');
    expect(source).toMatch(/allLocales\[lang\]\?\.pages/);
    expect(source).toMatch(/function localizedPageSeo|const localizedPageSeo/);
    expect(source).toMatch(/descriptionIsFinal/);
  });

  it('fixes the Portuguese docker-run tool description that shipped the English "to"', () => {
    const description = loadLocale('pt').tools?.['docker-run-to-docker-compose-converter']?.description;
    expect(description, 'pt docker-run tool description is missing').toBeTypeOf('string');
    expect(String(description)).not.toMatch(/\bDocker run to Docker\b/);
  });
});

const distReady = fs.existsSync(path.join(distDir, 'de', 'compress-pdf', '100kb', 'index.html'));
describe.skipIf(!distReady)('PR2b prerendered output', () => {
  it('publishes the localized title and description on every PR2b page', () => {
    const escapeHtml = (value: string) => value
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    for (const lang of localizedLangs) {
      for (const slug of pr2bPages) {
        const file = path.join(distDir, lang, `${slug}/index.html`);
        expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
        const html = fs.readFileSync(file, 'utf8');
        const entry = pageEntry(lang, slug);
        const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
        const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
        const expectedTitle = escapeHtml(String(entry?.title));
        expect(title.startsWith(expectedTitle), `${lang}/${slug} title is not localized: ${title}`).toBe(true);
        expect(description, `${lang}/${slug} description`).toBe(escapeHtml(String(entry?.description)));
      }
    }
  });
});
