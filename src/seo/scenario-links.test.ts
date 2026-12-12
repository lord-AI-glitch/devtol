import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mount } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import YAML from 'yaml';
import { createI18n } from 'vue-i18n';
import { describe, expect, it } from 'vitest';
import ScenarioToolLinks from '@/components/ScenarioToolLinks.vue';
import {
  SCENARIO_FAMILIES,
  SCENARIO_LABELS,
  SCENARIO_LABELS_AR,
  SCENARIO_PATHS,
  SCENARIO_PREFIX_ALIASES,
  localizedPath,
  resolveScenarioNav,
} from '@/seo/scenario-links';

// The delivered HTML has always carried the parent + sibling links, and none of it survives
// `createApp().mount('#app')`, which clears the container. The links a crawler sees and the links
// a visitor sees therefore come from two code paths, and only the build one was guarded. This file
// guards the app-side path by rendering the component the tool layout mounts, so it fails when the
// anchors are missing from the rendered DOM rather than from a static file.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const routerSource = fs.readFileSync(path.join(repoRoot, 'src', 'router.ts'), 'utf8');
const registrySource = fs
  .readdirSync(path.join(repoRoot, 'src', 'tools'))
  .map(dir => path.join(repoRoot, 'src', 'tools', dir, 'index.ts'))
  .filter(file => fs.existsSync(file))
  .map(file => fs.readFileSync(file, 'utf8'))
  .join('\n');

const langs = ['en', 'ar', 'de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];
const prefixes = Object.keys(SCENARIO_FAMILIES);

function localeMessages(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(repoRoot, 'locales', `${lang}.yml`), 'utf8')) as {
    pages?: Record<string, { title?: string }>
    tools?: Record<string, { title?: string }>
  };
}

const catalog = (lang: string) => localeMessages(lang);

async function renderScenarioPage(urlPath: string, lang: string) {
  const i18n = createI18n({
    legacy: false,
    locale: lang,
    fallbackLocale: 'en',
    messages: Object.fromEntries(langs.map(l => [l, localeMessages(l)])),
  });
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  });

  await router.push(urlPath);
  const wrapper = mount(ScenarioToolLinks, { global: { plugins: [i18n, router] } });
  await wrapper.vm.$nextTick();

  return {
    wrapper,
    hrefs: () => wrapper.findAll('a').map(anchor => anchor.attributes('href')),
  };
}

describe('scenario link map', () => {
  it('covers the 26 scenario pages across the eight families', () => {
    expect(prefixes).toHaveLength(8);
    expect(SCENARIO_PATHS).toHaveLength(26);
    expect(new Set(SCENARIO_PATHS).size).toBe(26);
  });

  it('labels every scenario in English and Arabic', () => {
    for (const slug of SCENARIO_PATHS) {
      expect(SCENARIO_LABELS[slug], `${slug} has no English label`).toBeTruthy();
      expect(SCENARIO_LABELS_AR[slug], `${slug} has no Arabic label`).toBeTruthy();
    }
  });

  it('points each family at a parent tool that registers that route', () => {
    for (const [prefix, family] of Object.entries(SCENARIO_FAMILIES)) {
      expect(
        registrySource,
        `no tool registers /${family.parent} for the ${prefix} family`,
      ).toMatch(new RegExp(`path:\\s*'/${family.parent}'`));
    }
  });

  it('is mounted by the tool layout that serves every scenario route', () => {
    // The component existing is not enough: the layout is what puts it on the 26 pages, and the
    // prerendered twin inside #app hides the omission from any static-HTML check.
    const layoutSource = fs.readFileSync(path.join(repoRoot, 'src', 'layouts', 'tool.layout.vue'), 'utf8');
    expect(layoutSource).toMatch(/ScenarioToolLinks from '@\/components\/ScenarioToolLinks\.vue'/);
    expect(layoutSource).toMatch(/<ScenarioToolLinks\s*\/>/);
  });

  it('uses only prefixes the router registers, plain and localized', () => {
    for (const prefix of [...prefixes, ...Object.keys(SCENARIO_PREFIX_ALIASES)]) {
      expect(routerSource, `src/router.ts has no /${prefix}/:param route`).toMatch(new RegExp(`/${prefix}/:(?:preset|pair)`));
    }
  });
});

describe('resolveScenarioNav', () => {
  it('resolves an English scenario to its parent and siblings', () => {
    const nav = resolveScenarioNav('/color-converter/hex-to-rgb');
    expect(nav).not.toBeNull();
    expect(nav?.lang).toBe('');
    expect(nav?.self).toBe('color-converter/hex-to-rgb');
    expect(nav?.parent).toBe('color-converter');
    expect(nav?.siblings).toEqual(['color-converter/hex-to-hsl', 'color-converter/rgb-to-hex', 'color-converter/rgb-to-hsl']);
  });

  it('strips the language prefix and keeps it for the hrefs', () => {
    const nav = resolveScenarioNav('/zh/compress-pdf/500kb');
    expect(nav?.lang).toBe('zh');
    expect(nav?.self).toBe('compress-pdf/500kb');
    expect(nav?.parent).toBe('pdf-compress');
    expect(nav?.siblings).toEqual(['compress-pdf/100kb', 'compress-pdf/200kb', 'compress-pdf/1mb']);
  });

  it('collapses the alias prefixes onto the canonical scenario path', () => {
    expect(resolveScenarioNav('/pdf-compress/1mb')?.self).toBe('compress-pdf/1mb');
    expect(resolveScenarioNav('/docker-run-to-docker-compose-converter/nginx')?.self).toBe('docker-run-to-compose/nginx');
    expect(resolveScenarioNav('/docker-run-to-compose/nginx')?.siblings).toContain('docker-run-to-compose/redis');
    expect(resolveScenarioNav('/docker-run-to-docker-compose-converter/nginx')?.siblings).toContain('docker-run-to-compose/redis');
    expect(resolveScenarioNav('/de/pdf-merge/merge-scanned-documents')?.parent).toBe('pdf-merge');
  });

  it('stays silent on pages that are not scenarios', () => {
    expect(resolveScenarioNav('/color-converter')).toBeNull();
    expect(resolveScenarioNav('/')).toBeNull();
    expect(resolveScenarioNav('/color-converter/not-a-pair')).toBeNull();
    expect(resolveScenarioNav('/pdf-compress/not-a-size')).toBeNull();
    expect(resolveScenarioNav('/ar/date-converter')).toBeNull();
    expect(resolveScenarioNav('/vs/ilovepdf')).toBeNull();
    expect(resolveScenarioNav('/color-converter/hex-to-rgb/extra')).toBeNull();
  });

  it('never lists the page as its own sibling', () => {
    for (const slug of SCENARIO_PATHS) {
      const nav = resolveScenarioNav(`/${slug}`);
      expect(nav, `/${slug} does not resolve`).not.toBeNull();
      expect(nav?.siblings).not.toContain(slug);
      expect(nav?.siblings).toHaveLength(SCENARIO_FAMILIES[slug.split('/')[0]].children.length - 1);
    }
  });
});

describe('localizedPath', () => {
  it('mirrors the href shape the prerender publishes', () => {
    expect(localizedPath('color-converter', '')).toBe('/color-converter');
    expect(localizedPath('color-converter/hex-to-rgb', 'fr')).toBe('/fr/color-converter/hex-to-rgb');
  });
});

describe('ScenarioToolLinks once the app has rendered', () => {
  it('renders the parent and every sibling for each of the eight families', async () => {
    for (const [prefix, family] of Object.entries(SCENARIO_FAMILIES)) {
      const child = family.children[0];
      const slug = `${prefix}/${child}`;
      const { wrapper, hrefs } = await renderScenarioPage(`/${slug}`, 'en');

      expect(wrapper.find('nav.related-tools').exists(), `/${slug} publishes no nav`).toBe(true);
      expect(hrefs(), `/${slug} lost its parent link`).toContain(`/${family.parent}`);
      for (const sibling of family.children) {
        if (sibling === child) {
          continue;
        }
        expect(hrefs(), `/${slug} lost sibling ${sibling}`).toContain(`/${prefix}/${sibling}`);
      }
      expect(hrefs()).toHaveLength(family.children.length);
      // An anchor with no text is invisible to a visitor even when the href survives.
      for (const anchor of wrapper.findAll('a')) {
        expect(anchor.text().trim(), `/${slug} ships an empty anchor`).not.toBe('');
      }
      expect(wrapper.text()).toContain('Related developer tools');
    }
  });

  it('publishes the language-prefixed hrefs in all ten languages', async () => {
    for (const lang of langs) {
      const prefix = lang === 'en' ? '' : `${lang}/`;
      const urlPath = `/${prefix}date-converter/unix-timestamp-to-utc`;
      const { hrefs } = await renderScenarioPage(urlPath, lang);

      expect(hrefs(), `${lang} lost the parent link`).toContain(`/${prefix}date-converter`);
      expect(hrefs(), `${lang} lost a sibling`).toContain(`/${prefix}date-converter/iso-to-unix-timestamp`);
      expect(hrefs(), `${lang} lost the other sibling`).toContain(`/${prefix}date-converter/unix-timestamp-to-iso`);
    }
  });

  it('uses the locale page title when the locale carries one', async () => {
    const { wrapper } = await renderScenarioPage('/de/color-converter/hex-to-rgb', 'de');
    const expected = catalog('de').pages?.['color-converter/rgb-to-hex']?.title;
    expect(expected, 'de.yml lost the rgb-to-hex page title').toBeTruthy();
    const anchor = wrapper.findAll('a').find(item => item.attributes('href') === '/de/color-converter/rgb-to-hex');
    expect(anchor?.text()).toBe(expected);
  });

  it('falls back to the Arabic labels, because ar.yml has no pages map', async () => {
    const { wrapper, hrefs } = await renderScenarioPage('/ar/images-to-pdf/png-to-pdf', 'ar');
    expect(hrefs()).toEqual(['/ar/images-to-pdf', '/ar/images-to-pdf/jpg-to-pdf']);
    expect(wrapper.text()).toContain(SCENARIO_LABELS_AR['images-to-pdf/jpg-to-pdf']);
    expect(wrapper.text()).toContain('أدوات مطورين ذات صلة');
  });

  it('renders nothing on a parent tool page, an unknown child, or a vs page', async () => {
    for (const urlPath of ['/color-converter', '/color-converter/nope', '/vs/ilovepdf']) {
      const { wrapper } = await renderScenarioPage(urlPath, 'en');
      expect(wrapper.find('nav').exists(), `${urlPath} should not publish a scenario nav`).toBe(false);
    }
  });
});
