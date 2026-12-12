import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';

// PR3 (inbox 2026-12-10-qoder-devtol-subtool-seo): the 26 scenario sub-tool pages were thin
// (24-37 visible words) and orphaned (zero <a> tags in the delivered HTML), so the crawler never
// reached them. Titles and metas were already localized by PR #30, so nothing here touches them;
// this file guards the two things the task asked for: body copy in the served HTML, and real
// parent/child links in that same HTML. The legal pages stay out of the copy work — only their
// duplicated titles and metas move into the locales `pages:` map.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');
const prerenderScript = path.join(repoRoot, 'scripts', 'prerender-seo-pages.js');
const distDir = path.join(repoRoot, 'dist');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// `parent` is the registry slug that owns a prerendered page, which is not always the URL prefix
// the scenario lives under (/compress-pdf, /merge-pdf and /docker-run-to-compose are aliases).
const families: Record<string, { parent: string; children: string[] }> = {
  'color-converter': { parent: 'color-converter', children: ['hex-to-rgb', 'hex-to-hsl', 'rgb-to-hex', 'rgb-to-hsl'] },
  'compress-pdf': { parent: 'pdf-compress', children: ['100kb', '200kb', '500kb', '1mb'] },
  'date-converter': { parent: 'date-converter', children: ['unix-timestamp-to-utc', 'unix-timestamp-to-iso', 'iso-to-unix-timestamp'] },
  'docker-run-to-compose': {
    parent: 'docker-run-to-docker-compose-converter',
    children: ['nginx', 'postgres', 'redis', 'mysql', 'mongodb', 'rabbitmq', 'wordpress'],
  },
  'images-to-pdf': { parent: 'images-to-pdf', children: ['jpg-to-pdf', 'png-to-pdf'] },
  'merge-pdf': { parent: 'pdf-merge', children: ['combine-two-pdfs', 'merge-scanned-documents'] },
  'pdf-split': { parent: 'pdf-split', children: ['extract-pages', 'split-by-range'] },
  'pdf-to-image': { parent: 'pdf-to-image', children: ['pdf-to-jpg', 'pdf-to-png'] },
};

const scenarioPages = Object.entries(families)
  .flatMap(([prefix, family]) => family.children.map(child => `${prefix}/${child}`));

// The legal pages still publish these literals for English and Arabic; the eight localized locales
// must now carry their own copy instead of inheriting these strings.
const legalSlugs = ['contact', 'disclaimer', 'privacy-policy', 'terms-of-service'];
const legalEn = {
  'contact': 'Contact Us & Technical Support',
  'disclaimer': 'Disclaimer & RFC Compliance',
  'privacy-policy': 'Privacy Policy & Local Data Processing',
  'terms-of-service': 'Terms of Service',
};

const TITLE_MAX = 53;
const TITLE_MIN = 12;
const DESC_MIN = 60;
const DESC_MAX = 158;
const AUDIT_WORD_FLOOR = 250;
const COPY_BAND = [150, 280] as const;

function loadLocale(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8')) as {
    pages?: Record<string, { title?: string; description?: string }>
  };
}

function pageEntry(lang: string, slug: string) {
  return loadLocale(lang).pages?.[slug];
}

function visibleWords(html: string) {
  const text = html
    .replace(/<(script|style|noscript|head)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;|&#\d+;/gi, ' ');
  return (text.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
}

function sectionWords(html: string, name: string) {
  const section = new RegExp(`<section class="${name}">([\\s\\S]*?)</section>`).exec(html);
  return section ? visibleWords(section[1]) : -1;
}

function hrefs(html: string) {
  return [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map(match => match[1]);
}

// The reading region only: header, language switcher and footer chrome are allowed to differ
// between locales, the legal prose itself is not. The <header> carries the localized title and
// meta description, so it is dropped before the comparison.
function bodyOf(html: string) {
  const region = /<main[\s\S]*?<\/main>/.exec(html) ?? /<article[\s\S]*?<\/article>/.exec(html);
  const stripped = region
    ? region[0].replace(/<header[\s\S]*?<\/header>/i, ' ')
    : html
      .replace(/<head[\s\S]*?<\/head>/i, ' ')
      .replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  return stripped.replace(/\s+/g, ' ').trim();
}

describe('PR3 scenario content and link wiring', () => {
  it('covers the 26 scenario pages across eight families', () => {
    expect(Object.keys(families)).toHaveLength(8);
    expect(scenarioPages).toHaveLength(26);
    expect(new Set(scenarioPages).size).toBe(26);
  });

  it('feeds the scenario copy and the child links from the prerender script', () => {
    const source = fs.readFileSync(prerenderScript, 'utf8');
    expect(source).toMatch(/from '\.\/subtool-scenario-content\.js'/);
    expect(source).toMatch(/SUBTOOL_SCENARIOS/);
    expect(source).toMatch(/SUBTOOL_PARENT_SLUG/);
    expect(source).toMatch(/SUBTOOL_CARD_BLURB/);
    expect(source).toMatch(/class="scenario-howto"/);
    expect(source).toMatch(/class="scenario-faq"/);
    // the parent page gains its children as visible cards
    expect(source).toMatch(/scenarioChildrenByParent/);
    // and the child page gains the parent plus its siblings as visible links
    expect(source).toMatch(/scenarioRelatedTools/);
  });

  it('gives every localized legal page a title and meta of its own', () => {
    for (const lang of localizedLangs) {
      for (const slug of legalSlugs) {
        const entry = pageEntry(lang, slug);
        expect(entry, `locales/${lang}.yml has no pages.${slug}`).toBeTypeOf('object');
        const title = String(entry?.title ?? '');
        const description = String(entry?.description ?? '');
        expect(title.trim()).toEqual(title);
        expect(description.trim()).toEqual(description);
        expect(title.length, `${lang}/${slug}.title length ${title.length}`).toBeLessThanOrEqual(TITLE_MAX);
        expect(title.length, `${lang}/${slug}.title too short`).toBeGreaterThanOrEqual(TITLE_MIN);
        expect(description.length, `${lang}/${slug}.description length ${description.length}`).toBeLessThanOrEqual(DESC_MAX);
        expect(description.length, `${lang}/${slug}.description too short`).toBeGreaterThanOrEqual(DESC_MIN);
        expect(title, `${lang}/${slug}.title still the English literal`).not.toBe(legalEn[slug]);
      }
    }
    for (const slug of legalSlugs) {
      const titles = localizedLangs.map(lang => String(pageEntry(lang, slug)?.title));
      const descriptions = localizedLangs.map(lang => String(pageEntry(lang, slug)?.description));
      expect(new Set(titles).size, `${slug}.title is shared between locales`).toBe(localizedLangs.length);
      expect(new Set(descriptions).size, `${slug}.description is shared between locales`).toBe(localizedLangs.length);
    }
  });

  it('writes legal metadata in the target language', () => {
    const scripts: Record<string, RegExp> = {
      uk: /[\u0400-\u04FF]/,
      zh: /[\u4E00-\u9FFF]/,
      vi: /[\u1E00-\u1EFF]/,
    };
    for (const [lang, pattern] of Object.entries(scripts)) {
      for (const slug of legalSlugs) {
        expect(String(pageEntry(lang, slug)?.title), `${lang}/${slug}.title is not in ${lang} script`).toMatch(pattern);
        expect(String(pageEntry(lang, slug)?.description), `${lang}/${slug}.description is not in ${lang} script`).toMatch(pattern);
      }
    }
  });
});

const distReady = fs.existsSync(path.join(distDir, 'color-converter', 'hex-to-rgb', 'index.html'));
// The unit suite runs before the build in ci.yml, so this block used to skip itself green on every
// PR. REQUIRE_DIST is set by the post-build step: there a missing dist is a failure, not a skip.
const requireDist = process.env.REQUIRE_DIST === '1';

describe.skipIf(!distReady && !requireDist)('PR3 delivered HTML', () => {
  it('runs against a build, not against an absent dist', () => {
    expect(distReady, 'REQUIRE_DIST=1 but dist/color-converter/hex-to-rgb/index.html was never built').toBe(true);
  });

  it('publishes at least 250 visible words on every scenario page', () => {
    for (const slug of scenarioPages) {
      const file = path.join(distDir, `${slug}/index.html`);
      expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
      const html = fs.readFileSync(file, 'utf8');
      const howto = sectionWords(html, 'scenario-howto');
      const faq = sectionWords(html, 'scenario-faq');
      expect(howto, `${slug} has no how-to section`).toBeGreaterThan(0);
      expect(faq, `${slug} has no FAQ section`).toBeGreaterThan(0);
      const copy = howto + faq;
      expect(copy, `${slug} ships ${copy} words of scenario copy`).toBeGreaterThanOrEqual(COPY_BAND[0]);
      expect(copy, `${slug} ships ${copy} words of scenario copy`).toBeLessThanOrEqual(COPY_BAND[1]);
      expect(visibleWords(html), `${slug} is still thin`).toBeGreaterThanOrEqual(AUDIT_WORD_FLOOR);
      const faqSection = /<section class="scenario-faq">([\s\S]*?)<\/section>/.exec(html)?.[1] ?? '';
      expect([...faqSection.matchAll(/<h3>/g)].length, `${slug} FAQ count`).toBeGreaterThanOrEqual(3);
      expect([...faqSection.matchAll(/<h3>/g)].length).toBe([...faqSection.matchAll(/<p>/g)].length);
      const steps = /<ol>([\s\S]*?)<\/ol>/.exec(html)?.[1] ?? '';
      expect([...steps.matchAll(/<li>/g)].length, `${slug} step count`).toBeGreaterThanOrEqual(3);
    }
  });

  it('links every scenario page to its parent tool and to each sibling', () => {
    for (const [prefix, family] of Object.entries(families)) {
      for (const child of family.children) {
        const html = fs.readFileSync(path.join(distDir, `${prefix}/${child}/index.html`), 'utf8');
        const links = hrefs(html);
        expect(links, `/${prefix}/${child} does not link /${family.parent}`).toContain(`/${family.parent}`);
        for (const sibling of family.children) {
          if (sibling === child) {
            continue;
          }
          expect(links, `/${prefix}/${child} does not link /${prefix}/${sibling}`).toContain(`/${prefix}/${sibling}`);
        }
        expect(links.length, `/${prefix}/${child} anchor count`).toBeGreaterThan(1);
      }
    }
  });

  it('links every parent tool page to all of its scenario pages, in English and localized', () => {
    for (const [prefix, family] of Object.entries(families)) {
      for (const lang of ['en', 'de', 'ar']) {
        const dir = lang === 'en' ? '' : `${lang}/`;
        const file = path.join(distDir, `${dir}${family.parent}/index.html`);
        expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
        const links = hrefs(fs.readFileSync(file, 'utf8'));
        for (const child of family.children) {
          expect(links, `${lang}/${family.parent} does not link ${child}`).toContain(`/${dir}${prefix}/${child}`);
        }
      }
    }
  });

  it('publishes the localized legal title and meta without touching the page copy', () => {
    const escapeHtml = (value: string) => value
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    for (const lang of localizedLangs) {
      for (const slug of legalSlugs) {
        const file = path.join(distDir, lang, `${slug}/index.html`);
        expect(fs.existsSync(file), `${file} was not prerendered`).toBe(true);
        const html = fs.readFileSync(file, 'utf8');
        const english = fs.readFileSync(path.join(distDir, `${slug}/index.html`), 'utf8');
        const entry = pageEntry(lang, slug);
        const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
        const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
        const englishDescription = /<meta name="description" content="([^"]*)"/.exec(english)?.[1] ?? '';
        expect(title, `${lang}/${slug} title`).toContain(escapeHtml(String(entry?.title)));
        expect(description, `${lang}/${slug} description`).toBe(escapeHtml(String(entry?.description)));
        expect(description, `${lang}/${slug} still publishes the English meta`).not.toBe(englishDescription);
        // the body is the legal text itself, so it must stay byte-identical across locales
        expect(bodyOf(html), `${lang}/${slug} legal page copy changed`).toBe(bodyOf(english));
      }
    }
  });
});
