import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { vsComparisons } from '../data/vs-comparisons.js';
import { vsCompetitorCopyFor, vsCompetitorCopySlugs } from '../data/vs-competitor-copy.js';

// The eight /vs/* pages share one comparison template, so a crawler that lands on
// /vs/ilovepdf and /vs/smallpdf reads the same ~196 words twice. This spec pins the
// per-competitor arm in `src/data/vs-competitor-copy.js`: it has to carry the page's
// own vocabulary, and it has to reach the delivered HTML rather than only the source.
//
// Measurement, so the numbers below are not a matter of taste:
//   * A page's text is tokenized into lowercase word tokens (Arabic into its own
//     script, with the leading و/ال clitics stripped so "والضغط" and "الضغط" match).
//   * A token counts toward a page only if it appears in NO other /vs/ page's own
//     copy and NOT in the shared template that every comparison page renders.
//   * Both the occurrence count and the distinct-type count are asserted, so a page
//     cannot reach the bar by repeating one unusual word three hundred times.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const distDir = path.join(repoRoot, 'dist');
const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

const MIN_UNIQUE_WORDS = 300;
const MIN_UNIQUE_TYPES = 120;
const MIN_UNIQUE_WORDS_AR = 150;
const MIN_UNIQUE_TYPES_AR = 60;
// A run of eight consecutive words reused verbatim between two pages is a copied
// block, not a coincidence of a shared vocabulary.
const NGRAM = 8;

const vsSlugs = vsComparisons.map(sc => sc.pathSlug);

// Anchors proving the sentence extractor below really is reading the live template.
// If the shared /vs/ copy is rewritten, this fails before the uniqueness bar moves.
const TEMPLATE_ANCHORS = [
  'is a free, open, 100% client-side alternative',
  'Capability & Security Metric',
  'Frequently Asked Questions',
  'المعيار التقني',
  'لماذا يُعد DevTol البديل الأقوى',
];

/**
 * The prose every comparison page renders regardless of competitor: the intro block,
 * the four metric rows, the CTA and the two boilerplate FAQs. `VsCompare.page.vue`
 * hardcodes it in English and Arabic, so it is excluded from the uniqueness pool
 * rather than credited to a page. Extracted from the component instead of restated
 * here so the exclusion list cannot drift behind the template.
 */
function sharedTemplateTokens(script: 'latin' | 'arabic') {
  const component = fs.readFileSync(path.join(repoRoot, 'src', 'pages', 'VsCompare.page.vue'), 'utf8');
  const literals = [...component.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)]
    .map(m => (m[1] ?? m[2] ?? m[3] ?? ''))
    .map(text => text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))))
    .filter(text => text.length > 12);
  const joined = literals.join(' ');
  for (const anchor of TEMPLATE_ANCHORS) {
    expect(joined, `the shared template no longer contains "${anchor}" — update this spec`).toContain(anchor);
  }
  return tokens(joined, script);
}

function stemArabic(word: string) {
  if (word.startsWith('وال') && word.length > 5) {
    return word.slice(3);
  }
  if (word.startsWith('ال') && word.length > 4) {
    return word.slice(2);
  }
  if (word.startsWith('و') && word.length > 3) {
    return word.slice(1);
  }
  return word;
}

function tokens(text: string, script: 'latin' | 'arabic') {
  const cleaned = stripHtml(text).toLowerCase();
  if (script === 'arabic') {
    return (cleaned.match(/[\u0600-\u06FF]+/g) ?? []).map(stemArabic).filter(word => word.length > 1);
  }
  return cleaned.match(/[a-z0-9][a-z0-9'-]*/g)?.filter(word => word.length > 1) ?? [];
}

function stripHtml(value: string) {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, '\'')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');
}

function blockText(slug: string, lang: 'en' | 'ar', script: 'latin' | 'arabic') {
  const block = vsCompetitorCopyFor(lang, slug);
  if (!block) {
    return [];
  }
  const parts = [
    block.deepDive.heading,
    ...block.deepDive.paragraphs,
    ...block.deepDive.bullets.flatMap(b => [b.label, b.text]),
    block.verdict.heading,
    block.verdict.devtol.lead,
    ...block.verdict.devtol.items,
    block.verdict.competitor.lead,
    ...block.verdict.competitor.items,
    ...block.faqs.flatMap(f => [f.question, f.answer]),
  ];
  return tokens(parts.join(' '), script);
}

function uniqueStats(slug: string, lang: 'en' | 'ar') {
  const script = lang === 'ar' ? 'arabic' : 'latin';
  const own = blockText(slug, lang, script);
  const foreign = new Set([
    ...vsSlugs.filter(other => other !== slug).flatMap(other => blockText(other, lang, script)),
    ...sharedTemplateTokens(script),
  ]);
  const unique = own.filter(word => !foreign.has(word));
  return { occurrences: unique.length, types: new Set(unique).size };
}

function ngrams(list: string[], size: number) {
  const seen = new Map<string, string>();
  const collisions: string[] = [];
  list.forEach((slug) => {
    const words = blockText(slug, 'en', 'latin');
    for (let i = 0; i + size <= words.length; i++) {
      const gram = words.slice(i, i + size).join(' ');
      const owner = seen.get(gram);
      if (owner && owner !== slug) {
        collisions.push(`${owner} / ${slug}: "${gram}"`);
      }
      seen.set(gram, slug);
    }
  });
  return collisions;
}

describe('the eight /vs/ pages each carry their own competitor copy', () => {
  it('covers exactly the eight comparison slugs, in English and Arabic', () => {
    expect(vsCompetitorCopySlugs).toEqual(vsSlugs);
    for (const slug of vsSlugs) {
      expect(vsCompetitorCopyFor('en', slug), `${slug} has no English competitor copy`).toBeTruthy();
      expect(vsCompetitorCopyFor('ar', slug), `${slug} has no Arabic competitor copy`).toBeTruthy();
    }
  });

  it('stays out of the eight locales that keep their translated template', () => {
    for (const lang of localizedLangs) {
      for (const slug of vsSlugs) {
        expect(vsCompetitorCopyFor(lang, slug), `${lang}/${slug} is not covered by a translation`).toBeNull();
      }
    }
  });

  it('keeps each script clean inside its own block', () => {
    // Long generated prose picks up stray characters from the wrong script, and a
    // CJK glyph or an Arabic letter inside English copy is invisible in a diff.
    for (const slug of vsSlugs) {
      const en = JSON.stringify(vsCompetitorCopyFor('en', slug));
      const ar = JSON.stringify(vsCompetitorCopyFor('ar', slug));
      expect(en, `${slug} English copy carries Arabic script`).not.toMatch(/[\u0600-\u06FF]/);
      expect(ar, `${slug} copy carries CJK`).not.toMatch(/[\u3000-\u9FFF\uFF00-\uFFEF]/);
      const arabicShare = (ar.match(/[\u0600-\u06FF]/g) ?? []).length / ar.length;
      expect(arabicShare, `${slug} Arabic copy is mostly not Arabic (${Math.round(arabicShare * 100)}%)`).toBeGreaterThan(0.45);
    }
  });

  it('names its own competitor and no other competitor', () => {
    for (const sc of vsComparisons) {
      const slug = sc.pathSlug;
      for (const lang of ['en', 'ar'] as const) {
        const text = stripHtml(JSON.stringify(vsCompetitorCopyFor(lang, slug))).toLowerCase();
        expect(text, `${lang}/${slug} never names ${sc.competitor}`).toContain(String(sc.competitor).toLowerCase());
        for (const other of vsComparisons) {
          if (other.pathSlug === slug) {
            continue;
          }
          expect(text, `${lang}/${slug} talks about ${other.competitor}`).not.toContain(String(other.competitor).toLowerCase());
        }
      }
    }
  });

  it('gives every page at least 300 words no other comparison page uses', () => {
    const shortfalls: string[] = [];
    for (const slug of vsSlugs) {
      const en = uniqueStats(slug, 'en');
      if (en.occurrences < MIN_UNIQUE_WORDS || en.types < MIN_UNIQUE_TYPES) {
        shortfalls.push(`en/${slug}: ${en.occurrences} unique words, ${en.types} types`);
      }
      const ar = uniqueStats(slug, 'ar');
      if (ar.occurrences < MIN_UNIQUE_WORDS_AR || ar.types < MIN_UNIQUE_TYPES_AR) {
        shortfalls.push(`ar/${slug}: ${ar.occurrences} unique words, ${ar.types} types`);
      }
    }
    expect(shortfalls, `pages below the uniqueness floor:\n${shortfalls.join('\n')}`).toEqual([]);
  });

  it('recycles no sentence block between two comparison pages', () => {
    const collisions = ngrams(vsSlugs, NGRAM);
    expect(collisions, `shared ${NGRAM}-word runs:\n${collisions.slice(0, 8).join('\n')}`).toEqual([]);
  });

  it('keeps the copy structured enough for both consumers to render', () => {
    for (const slug of vsSlugs) {
      for (const lang of ['en', 'ar'] as const) {
        const block = vsCompetitorCopyFor(lang, slug);
        expect(block?.deepDive?.paragraphs?.length, `${lang}/${slug} deep dive paragraphs`).toBeGreaterThanOrEqual(2);
        expect(block?.deepDive?.bullets?.length, `${lang}/${slug} deep dive bullets`).toBeGreaterThanOrEqual(4);
        expect(block?.verdict?.devtol?.items?.length, `${lang}/${slug} DevTol-side items`).toBeGreaterThanOrEqual(3);
        expect(block?.verdict?.competitor?.items?.length, `${lang}/${slug} competitor-side items`).toBeGreaterThanOrEqual(3);
        expect(block?.faqs?.length, `${lang}/${slug} FAQs`).toBeGreaterThanOrEqual(5);
        for (const faq of block?.faqs ?? []) {
          expect(faq.question.trim().length, `${lang}/${slug} blank FAQ question`).toBeGreaterThan(15);
          expect(faq.answer.trim().length, `${lang}/${slug} blank FAQ answer`).toBeGreaterThan(60);
        }
      }
    }
  });
});

const distReady = fs.existsSync(path.join(distDir, 'vs', 'smallpdf', 'index.html'));
describe.skipIf(!distReady)('the competitor copy reaches the delivered HTML', () => {
  it('publishes the unique English copy on all eight pages', () => {
    const shortfalls: string[] = [];
    for (const slug of vsSlugs) {
      const decoded = stripHtml(fs.readFileSync(path.join(distDir, `${slug}/index.html`), 'utf8'));
      const block = vsCompetitorCopyFor('en', slug);
      const published = tokens(decoded, 'latin');
      const foreign = new Set(vsSlugs
        .filter(other => other !== slug)
        .flatMap(other => tokens(stripHtml(fs.readFileSync(path.join(distDir, `${other}/index.html`), 'utf8')), 'latin')));
      const uniquePublished = published.filter(word => !foreign.has(word) && word !== 'devtol');
      if (!decoded.includes(stripHtml(block!.deepDive.heading))) {
        shortfalls.push(`en/${slug}: deep-dive heading missing from the delivered HTML`);
      }
      if (!decoded.includes(stripHtml(block!.verdict.heading))) {
        shortfalls.push(`en/${slug}: verdict heading missing from the delivered HTML`);
      }
      if (!decoded.includes(stripHtml(block!.faqs[0].question))) {
        shortfalls.push(`en/${slug}: first competitor FAQ missing from the delivered HTML`);
      }
      if (published.length <= 500) {
        shortfalls.push(`en/${slug}: body shrank to ${published.length} words`);
      }
      if (uniquePublished.length < MIN_UNIQUE_WORDS) {
        shortfalls.push(`en/${slug}: delivers ${uniquePublished.length} unique words, floor ${MIN_UNIQUE_WORDS}`);
      }
      const source = uniqueStats(slug, 'en');
      if (source.occurrences < MIN_UNIQUE_WORDS) {
        shortfalls.push(`en/${slug}: module ships ${source.occurrences} unique words`);
      }
    }
    expect(shortfalls, `delivered pages below the contract:\n${shortfalls.join('\n')}`).toEqual([]);
  });

  it('publishes the Arabic copy under the Arabic URL', () => {
    for (const slug of vsSlugs) {
      const decoded = stripHtml(fs.readFileSync(path.join(distDir, `ar/${slug}/index.html`), 'utf8'));
      const block = vsCompetitorCopyFor('ar', slug)!;
      expect(decoded, `dist/ar/${slug} lost the Arabic deep-dive heading`).toContain(stripHtml(block.deepDive.heading));
      expect(decoded, `dist/ar/${slug} lost the Arabic verdict heading`).toContain(stripHtml(block.verdict.heading));
    }
  });

  it('leaves the eight translated templates free of the new English copy', () => {
    for (const lang of localizedLangs) {
      for (const slug of vsSlugs) {
        const decoded = stripHtml(fs.readFileSync(path.join(distDir, lang, `${slug}/index.html`), 'utf8'));
        for (const other of ['en', 'ar'] as const) {
          const block = vsCompetitorCopyFor(other, slug)!;
          expect(decoded, `${lang}/${slug} leaked the ${other} deep-dive heading`).not.toContain(stripHtml(block.deepDive.heading));
          expect(decoded, `${lang}/${slug} leaked the ${other} verdict heading`).not.toContain(stripHtml(block.verdict.heading));
          expect(decoded, `${lang}/${slug} leaked an ${other} FAQ question`).not.toContain(stripHtml(block.faqs[0].question));
        }
      }
    }
  });
});
