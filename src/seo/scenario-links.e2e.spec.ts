import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { SCENARIO_FAMILIES, localizedPath } from './scenario-links.js';

// The scenario pages ship their parent + sibling links in the prerendered HTML, but
// `createApp().mount('#app')` wipes that markup, so a visitor with JS on never saw the cluster.
// These specs run the built app in a real browser, which is the only place the delivered HTML and
// the hydrated DOM meet. The package is ESM, so the module is imported with its built extension.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const families = Object.entries(SCENARIO_FAMILIES);

async function openScenarioPage(page: import('@playwright/test').Page, urlPath: string) {
  await page.goto(urlPath);
  await page.waitForLoadState('load');
  return page;
}

test.describe('Scenario sub-tool links survive the app taking over the page', () => {
  for (const [prefix, family] of families) {
    const child = family.children[0];
    const urlPath = localizedPath(`${prefix}/${child}`, '');

    test(`${urlPath} keeps its parent and sibling links after hydration`, async ({ page }) => {
      await openScenarioPage(page, urlPath);

      const nav = page.getByTestId('scenario-links');
      await expect(nav, `${urlPath} shows no scenario nav`).toBeVisible();
      // The prerendered block is gone at this point; the app must be the one publishing it.
      await expect(page.locator('nav.scenario-links')).toHaveCount(1);
      await expect(nav).toContainText('Related developer tools');
      await expect(nav.locator('a')).toHaveCount(family.children.length);

      const hrefs = await nav.locator('a').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')));
      expect(hrefs, `${urlPath} lost its parent link`).toContain(localizedPath(family.parent, ''));
      for (const sibling of family.children) {
        if (sibling === child) {
          continue;
        }
        expect(hrefs, `${urlPath} lost ${prefix}/${sibling}`).toContain(localizedPath(`${prefix}/${sibling}`, ''));
      }

      // Visible means painted, not merely present in the DOM.
      for (const anchor of await nav.locator('a').all()) {
        await expect(anchor).toBeVisible();
        expect((await anchor.innerText()).trim(), `${urlPath} ships an empty anchor`).not.toBe('');
      }
    });
  }

  // Split per family on purpose: one walk over all 34 targets blows the 30s test timeout.
  for (const [prefix, family] of families) {
    const targets = [family.parent, ...family.children.map(child => `${prefix}/${child}`)];

    test(`every target linked from the ${prefix} family is a delivered page that still renders`, async ({ page }) => {
      for (const target of targets) {
        const urlPath = localizedPath(target, '');
        // A scenario page has to be prerendered, otherwise the crawler never reaches it either.
        const delivered = path.join(repoRoot, 'dist', urlPath.slice(1), 'index.html');
        expect(fs.existsSync(delivered), `${urlPath} was never delivered`).toBe(true);

        await page.goto(urlPath);
        // Only the tool layout renders this wrapper, so its absence means the NotFound view took over.
        await expect(page.locator('.tool-layout'), `${urlPath} renders no tool page`).toHaveCount(1);
      }
    });
  }

  test('the localized pages publish the same cluster', async ({ page }) => {
    const cases: Array<[string, string, string]> = [
      ['zh', 'compress-pdf/100kb', '相关开发者工具'],
      ['ar', 'pdf-split/extract-pages', 'أدوات مطورين ذات صلة'],
      ['de', 'color-converter/hex-to-rgb', 'Verwandte Entwickler-Tools'],
    ];

    for (const [lang, slug, heading] of cases) {
      const urlPath = localizedPath(slug, lang);
      await openScenarioPage(page, urlPath);

      const nav = page.getByTestId('scenario-links');
      await expect(nav, `${urlPath} has no scenario nav`).toBeVisible();
      await expect(nav).toContainText(heading);

      const [prefix, child] = [slug.split('/')[0], slug.split('/').slice(1).join('/')];
      const hrefs = await nav.locator('a').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')));
      expect(hrefs.every(href => href?.startsWith(`/${lang}/`)), `${urlPath} links drop the language prefix`).toBe(true);
      expect(hrefs, `${urlPath} lost its parent link`).toContain(localizedPath(SCENARIO_FAMILIES[prefix].parent, lang));
      for (const sibling of SCENARIO_FAMILIES[prefix].children) {
        if (sibling === child) {
          continue;
        }
        expect(hrefs, `${urlPath} lost ${sibling}`).toContain(localizedPath(`${prefix}/${sibling}`, lang));
      }
    }
  });

  test('a parent tool page does not grow a scenario nav', async ({ page }) => {
    await openScenarioPage(page, '/color-converter');
    await expect(page.getByTestId('scenario-links')).toHaveCount(0);
  });

  test('a comparison page keeps the base layout and grows no scenario nav', async ({ page }) => {
    await openScenarioPage(page, '/vs/ilovepdf');
    await expect(page.getByTestId('scenario-links')).toHaveCount(0);
  });
});
