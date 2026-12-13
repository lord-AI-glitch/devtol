import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';
import { vsComparisons } from '../data/vs-comparisons.js';
import { interpolateVs, vsCopyFor, vsCopyLocales, vsToolLabel } from '../data/vs-copy-locales.js';

// The /vs/* comparison pages carry localized titles and meta descriptions since
// PR2a, but their article only had an English and an Arabic arm, so the other
// eight locales shipped English prose under a German (or French, or …) H1.
// This spec pins the copy module that closes the gap for both consumers:
// `src/pages/VsCompare.page.vue` (hydrated DOM) and the prerender (served HTML).
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');
const distDir = path.join(repoRoot, 'dist');
const prerenderScript = path.join(repoRoot, 'scripts', 'prerender-seo-pages.js');
const vsPageComponent = path.join(repoRoot, 'src', 'pages', 'VsCompare.page.vue');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// The English literals of the comparison block, as prerendered and as rendered by the app.
const englishTexts = [
  'Why Engineers Choose DevTol Over',
  'Capability & Security Metric',
  'Data Privacy & Execution Model',
  'Pricing & Daily Task Quotas',
  'Offline Air-Gapped Support (PWA)',
  'Unified Toolchain Breadth',
  'Try the DevTol alternative now',
  'Is DevTol a completely free and private alternative',
  'How does DevTol protect sensitive files',
  'Frequently Asked Questions',
];

const vsSlugs = vsComparisons.map(sc => sc.pathSlug);
const ctaLabelKeys = ['default', 'pdf-tools', 'encryption', 'jwt-parser', 'json-prettify', 'regex-tester', 'base64-string-converter'];

function escapeHtml(value: string) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Mirrors the prerender pipeline: escape the template, then fill the already-escaped vars. */
function localizedHtml(lang: string, field: 'introHeading' | 'introBody', sc: { competitor?: string; focusArea?: string }) {
  const copy = vsCopyFor(lang);
  const template = String(copy?.[field] ?? '');
  const vars = { comp: escapeHtml(sc.competitor ?? ''), focus: escapeHtml(sc.focusArea ?? '') };
  return interpolateVs(field === 'introHeading' ? escapeHtml(template) : template.replace(/&/g, '&amp;'), vars);
}

function localizedText(lang: string, field: 'faqQuestion', index: number, sc: { competitor?: string; focusArea?: string }) {
  const copy = vsCopyFor(lang);
  const template = field === 'faqQuestion' ? String(copy?.faqs[index]?.question ?? '') : '';
  return interpolateVs(template, { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' });
}

function loadPagesEntry(lang: string, slug: string) {
  const catalog = YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8')) as {
    pages?: Record<string, { title?: string; description?: string }>
  };
  return catalog.pages?.[slug];
}

/**
 * The localized /vs/ article markup: the comparison section plus the FAQ section after it.
 * The remainder of the page is the shared prerender shell, whose "4. Frequently Asked Questions
 * (FAQ)" block comes from scripts/seo-content-templates.js and is English on every locale
 * including Arabic, so it is a site-wide gap rather than something this spec governs.
 */
function articleRegion(html: string) {
  const start = html.indexOf('<section class="seo-comparison-section"');
  const faq = html.indexOf('<section class="seo-faq-section"', start);
  const end = html.indexOf('</section>', faq);
  return { article: html.slice(start, end), start, faq, end };
}

describe('/vs/ body copy exists for the eight PR2a locales', () => {
  it('covers exactly the locales with no body arm of their own', () => {
    expect(vsCopyLocales).toEqual(localizedLangs);
    expect(vsCopyFor('en')).toBeNull();
    expect(vsCopyFor('ar')).toBeNull();
  });

  it('serves the eight comparison pages the task lists', () => {
    expect(vsSlugs).toEqual([
      'vs/ilovepdf',
      'vs/smallpdf',
      'vs/cyberchef',
      'vs/devutils',
      'vs/jwt-io',
      'vs/jsonlint',
      'vs/regex101',
      'vs/base64decode',
    ]);
  });

  // 8 locales x 8 pages = the 64 URLs of the acceptance criteria.
  it('carries a complete body block per language', () => {
    for (const lang of localizedLangs) {
      const copy = vsCopyFor(lang);
      expect(copy, `${lang} has no /vs/ copy`).toBeTruthy();
      expect(String(copy?.introHeading).length, `${lang} intro heading`).toBeGreaterThan(20);
      expect(String(copy?.introBody).length, `${lang} intro body`).toBeGreaterThan(200);
      expect(copy?.tableHeaders).toHaveLength(2);
      expect(copy?.rows).toHaveLength(4);
      for (const row of copy?.rows ?? []) {
        for (const cell of [row.metric, row.devtol, row.competitor]) {
          expect(String(cell).trim().length, `${lang} ships a blank /vs/ table cell`).toBeGreaterThan(3);
        }
      }
      expect(copy?.faqs).toHaveLength(2);
      for (const faq of copy?.faqs ?? []) {
        expect(String(faq.question).trim().length).toBeGreaterThan(10);
        expect(String(faq.answer).trim().length).toBeGreaterThan(30);
      }
      expect(String(copy?.cta.lead).trim().length).toBeGreaterThan(3);
      expect(String(copy?.cta.suffix).trim().length).toBeGreaterThan(3);
      expect(String(copy?.notFound.heading).trim().length).toBeGreaterThan(3);
      expect(String(copy?.notFound.back).trim().length).toBeGreaterThan(3);
      for (const key of ctaLabelKeys) {
        expect(vsToolLabel(copy, key).trim().length, `${lang} CTA label for ${key} is blank`).toBeGreaterThan(3);
      }
    }
  });

  it('leaves no placeholder unresolved on any of the 64 pages', () => {
    for (const lang of localizedLangs) {
      const copy = vsCopyFor(lang);
      for (const sc of vsComparisons) {
        const vars = { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' };
        const body = interpolateVs(String(copy?.introBody ?? ''), vars);
        expect(body, `${lang}/${sc.pathSlug} kept a placeholder`).not.toMatch(/\{(comp|focus)\}/);
        expect(body, `${lang}/${sc.pathSlug} intro lost the competitor name`).toContain(vars.comp);
        expect(interpolateVs(String(copy?.introHeading ?? ''), vars)).toContain(vars.comp);
        for (const faq of copy?.faqs ?? []) {
          expect(interpolateVs(faq.question, vars)).not.toMatch(/\{(comp|focus)\}/);
        }
        expect(vsToolLabel(copy, sc.toolSlug).trim().length).toBeGreaterThan(3);
      }
    }
  });

  // The catalog focusArea is English, so a localized template that still asks for it
  // would ship an English clause inside a German (or Chinese, or …) H2.
  it('keeps the English focusArea phrase out of every localized template', () => {
    for (const lang of localizedLangs) {
      const copy = vsCopyFor(lang);
      expect(String(copy?.introHeading), `${lang} intro heading still interpolates {focus}`)
        .not.toContain('{focus}');
      expect(String(copy?.introBody), `${lang} intro body still interpolates {focus}`)
        .not.toContain('{focus}');
      for (const faq of copy?.faqs ?? []) {
        expect(faq.question, `${lang} FAQ question still interpolates {focus}`).not.toContain('{focus}');
        expect(faq.answer, `${lang} FAQ answer still interpolates {focus}`).not.toContain('{focus}');
      }
      for (const sc of vsComparisons) {
        expect(interpolateVs(String(copy?.introHeading ?? ''), { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' }))
          .not.toContain(String(sc.focusArea));
      }
    }
  });

  it('is translated per language instead of copied from English', () => {
    for (const lang of localizedLangs) {
      const copy = vsCopyFor(lang);
      for (const sc of vsComparisons) {
        const vars = { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' };
        expect(interpolateVs(String(copy?.introHeading ?? ''), vars)).not.toContain('Why Engineers Choose DevTol Over');
        expect(interpolateVs(String(copy?.introBody ?? ''), vars)).not.toContain('is a free, open, 100% client-side alternative');
        // englishTexts[2..5] are the four English metric labels.
        (copy?.rows ?? []).forEach((row, index) => {
          expect(row.metric).not.toBe(englishTexts[index + 2]);
        });
        for (const faq of copy?.faqs ?? []) {
          expect(faq.question).not.toContain('Is DevTol a completely free');
          expect(faq.answer).not.toContain('100% free with no daily limits');
        }
      }
      expect(copy?.faqHeading).not.toBe('Frequently Asked Questions');
      expect(copy?.cta.lead).not.toBe('Try the DevTol alternative now:');
      expect(copy?.tableHeaders[0]).not.toBe('Capability & Security Metric');
    }
  });

  // Norwegian, Danish and German share letters, so per-language distinctness is the check.
  it('gives every language its own sentences, in its own script', () => {
    for (const sc of vsComparisons) {
      const vars = { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' };
      const headings = localizedLangs.map(lang => interpolateVs(String(vsCopyFor(lang)?.introHeading ?? ''), vars));
      expect(new Set(headings).size, `${sc.pathSlug} heading is not localized per language`).toBe(localizedLangs.length);
    }
    const scripts: Record<string, RegExp> = {
      uk: /[\u0400-\u04FF]/,
      zh: /[\u4E00-\u9FFF]/,
      vi: /[\u1E00-\u1EFF]/,
    };
    for (const [lang, pattern] of Object.entries(scripts)) {
      const copy = vsCopyFor(lang);
      expect(copy?.introHeading, `${lang} copy is not in its own script`).toMatch(pattern);
      expect(copy?.rows?.[0]?.metric).toMatch(pattern);
    }
  });

  it('keeps the PR2a catalog pair the H1 and meta still read from', () => {
    for (const lang of localizedLangs) {
      for (const slug of vsSlugs) {
        const entry = loadPagesEntry(lang, slug);
        expect(entry?.title, `locales/${lang}.yml lost pages.${slug}.title`).toBeTruthy();
        expect(entry?.description, `locales/${lang}.yml lost pages.${slug}.description`).toBeTruthy();
      }
    }
  });

  it('is wired into both the served HTML and the hydrated page', () => {
    const component = fs.readFileSync(vsPageComponent, 'utf8');
    const script = fs.readFileSync(prerenderScript, 'utf8');
    expect(component).toMatch(/vsCopyFor\(locale\.value\)/);
    expect(component).toMatch(/copy\.value\.rows/);
    expect(script).toMatch(/vsCopyFor\(lang\)/);
    expect(script).toMatch(/buildComparisonArticleHtml\(sc, lang\)/);
    expect(component).toMatch(/copy\.value\.faqHeading/);
    expect(script).toMatch(/copy\.faqHeading/);
  });
});

const distReady = fs.existsSync(path.join(distDir, 'de', 'vs', 'smallpdf', 'index.html'));
describe.skipIf(!distReady)('/vs/ prerendered output', () => {
  it('publishes localized body prose on all 64 pages', () => {
    for (const lang of localizedLangs) {
      const copy = vsCopyFor(lang);
      for (const sc of vsComparisons) {
        const file = path.join(distDir, lang, `${sc.pathSlug}/index.html`);
        expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
        const html = fs.readFileSync(file, 'utf8');
        const entry = loadPagesEntry(lang, sc.pathSlug);
        expect(html, `${lang}/${sc.pathSlug} H1 is not the localized title`).toContain(`>${escapeHtml(String(entry?.title))}</h1>`);
        expect(html, `${lang}/${sc.pathSlug} lost the localized intro heading`).toContain(localizedHtml(lang, 'introHeading', sc));
        expect(html, `${lang}/${sc.pathSlug} lost the localized intro body`).toContain(localizedHtml(lang, 'introBody', sc).slice(0, 80));
        expect(html, `${lang}/${sc.pathSlug} table is still English`).toContain(escapeHtml(String(copy?.tableHeaders[0])));
        expect(html, `${lang}/${sc.pathSlug} CTA is still English`).toContain(escapeHtml(String(copy?.cta.lead)));
        // The FAQ reaches the page through JSON-LD, which is not HTML-escaped.
        expect(html, `${lang}/${sc.pathSlug} FAQ schema is still English`).toContain(localizedText(lang, 'faqQuestion', 0, sc));
        // And it reaches a reader as markup, in the page language, not only as schema.
        expect(html, `${lang}/${sc.pathSlug} has no localized FAQ heading`).toContain(escapeHtml(String(copy?.faqHeading)));
        expect(html, `${lang}/${sc.pathSlug} has no localized FAQ body`).toContain(escapeHtml(String(copy?.faqs?.[0]?.answer)));
        const { article, faq } = articleRegion(html);
        expect(faq, `${lang}/${sc.pathSlug} ships no localized FAQ section`).toBeGreaterThan(-1);
        for (const literal of englishTexts) {
          expect(article, `${lang}/${sc.pathSlug} article still ships "${literal}"`).not.toContain(escapeHtml(literal));
        }
        // The focusArea phrase is the English clause that used to ride inside the H2.
        expect(html, `${lang}/${sc.pathSlug} still ships the English focusArea`).not.toContain(escapeHtml(String(sc.focusArea)));
        expect(html, `${lang}/${sc.pathSlug} still ships the raw English focusArea`).not.toContain(String(sc.focusArea));
      }
    }
  });

  it('leaves the English and Arabic comparison pages untouched', () => {
    const en = fs.readFileSync(path.join(distDir, 'vs', 'smallpdf', 'index.html'), 'utf8');
    expect(en).toContain('Why Engineers Choose DevTol Over Smallpdf');
    expect(en).toContain('Capability &amp; Security Metric');
    const ar = fs.readFileSync(path.join(distDir, 'ar', 'vs', 'smallpdf', 'index.html'), 'utf8');
    expect(ar).toContain('لماذا يُعد DevTol البديل الأقوى');
    expect(ar).toContain('المعيار التقني');
  });
});
