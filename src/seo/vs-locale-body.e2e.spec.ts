import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import YAML from 'yaml';
import { vsComparisons } from '../data/vs-comparisons.js';
import { interpolateVs, vsCopyFor, vsToolLabel } from '../data/vs-copy-locales.js';
import { localizedPath } from './scenario-links.js';

// PR2a localized the /vs/ titles and meta descriptions, but the article itself only had an
// English and an Arabic arm in `VsCompare.page.vue`, so `createApp().mount('#app')` replaced
// the localized prerendered prose with English on the eight other locales. Only a real browser
// shows that: the delivered HTML and the hydrated DOM are two different documents.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// Article-only literals: none of them appears in the app shell, so they cannot collide.
const englishArticleTexts = [
  'Why Engineers Choose DevTol Over',
  'Capability & Security Metric',
  '100% Client-Side in Browser RAM',
  'Try the DevTol alternative now',
];

function pageEntry(lang: string, slug: string) {
  const catalog = YAML.parse(fs.readFileSync(path.join(repoRoot, 'locales', `${lang}.yml`), 'utf8')) as {
    pages?: Record<string, { title?: string; description?: string }>
  };
  return catalog.pages?.[slug] ?? {};
}

/** The visible tail of the intro paragraph, tags and entities resolved. */
function introTail(copy: { introBody?: string }, vars: { comp: string; focus: string }) {
  const html = interpolateVs(String(copy.introBody ?? ''), vars)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, '\'')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  return html.slice(-70).trim();
}

async function openComparisonPage(page: import('@playwright/test').Page, urlPath: string) {
  await page.goto(urlPath);
  await page.waitForLoadState('load');
  // The page was taken over by the app: the prerendered inline-styled article is gone.
  await expect(page.locator('.seo-comparison-section')).toHaveCount(1);
}

for (const lang of localizedLangs) {
  test.describe(`/vs/ body prose stays ${lang} after the app takes over`, () => {
    for (const sc of vsComparisons) {
      const urlPath = localizedPath(sc.pathSlug, lang);

      test(`${urlPath} renders ${lang} copy`, async ({ page }) => {
        const copy = vsCopyFor(lang);
        const vars = { comp: sc.competitor ?? '', focus: sc.focusArea ?? '' };
        const entry = pageEntry(lang, sc.pathSlug);

        await openComparisonPage(page, urlPath);

        // PR2a output must not regress: H1 and meta description stay the catalog pair.
        await expect(page.locator('h1'), `${urlPath} H1 is not the PR2a title`).toHaveText(String(entry.title));
        await expect(page.locator('head meta[name="description"]'), `${urlPath} meta description changed`)
          .toHaveAttribute('content', String(entry.description));

        // The body is what was broken.
        await expect(page.locator('.seo-comparison-section h2'), `${urlPath} intro heading is English`)
          .toHaveText(interpolateVs(String(copy?.introHeading ?? ''), vars));
        await expect(page.locator('.seo-comparison-section p').nth(1), `${urlPath} intro body is English`)
          .toContainText(introTail(copy ?? {}, vars));
        await expect(page.locator('.seo-comparison-table thead th').first(), `${urlPath} table head is English`)
          .toHaveText(String(copy?.tableHeaders?.[0]));
        await expect(page.locator('.seo-comparison-table tbody td').first(), `${urlPath} first metric is English`)
          .toHaveText(String(copy?.rows?.[0]?.metric));
        await expect(page.locator('section.mt-12 h2'), `${urlPath} FAQ heading is English`)
          .toHaveText(String(copy?.faqHeading));
        await expect(page.locator('section.mt-12 h3').first(), `${urlPath} first FAQ is English`)
          .toHaveText(interpolateVs(String(copy?.faqs?.[0]?.question ?? ''), vars));
        await expect(page.locator('p.mt-6'), `${urlPath} CTA is English`).toContainText(String(copy?.cta.lead));
        await expect(page.locator('p.mt-6 a'), `${urlPath} CTA anchor is English`)
          .toHaveText(vsToolLabel(copy, sc.toolSlug));

        const introSection = page.locator('.seo-comparison-section');
        const faqSection = page.locator('section.mt-12');
        // The catalog focusArea is English, so it must not survive inside a localized H2.
        for (const literal of [...englishArticleTexts, String(sc.focusArea)]) {
          await expect(introSection, `${urlPath} still renders "${literal}"`).not.toContainText(literal);
          await expect(faqSection, `${urlPath} still renders "${literal}"`).not.toContainText(literal);
        }
      });
    }
  });
}

test.describe('the locales that already had an arm keep it', () => {
  test('/vs/smallpdf keeps the English article', async ({ page }) => {
    await openComparisonPage(page, '/vs/smallpdf');
    await expect(page.locator('.seo-comparison-section h2')).toContainText('Why Engineers Choose DevTol Over Smallpdf');
    await expect(page.locator('.seo-comparison-table thead th').first()).toHaveText('Capability & Security Metric');
    await expect(page.locator('section.mt-12 h2')).toHaveText('Frequently Asked Questions');
    await expect(page.locator('p.mt-6')).toContainText('Try the DevTol alternative now:');
  });

  test('/ar/vs/smallpdf keeps the Arabic article', async ({ page }) => {
    await openComparisonPage(page, '/ar/vs/smallpdf');
    const h2 = (await page.locator('.seo-comparison-section h2').innerText()).trim();
    expect(h2).toContain('لماذا يُعد DevTol');
    expect(h2).toContain('Smallpdf');
    await expect(page.locator('.seo-comparison-table thead th').first()).toContainText('المعيار التقني');
    await expect(page.locator('section.mt-12 h2')).toContainText('الأسئلة الشائعة');
    await expect(page.locator('.seo-comparison-section h2')).not.toContainText('Why Engineers Choose');
  });
});
