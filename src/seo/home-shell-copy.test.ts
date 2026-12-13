import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { describe, expect, it } from 'vitest';
import { shallowMount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import { nextTick } from 'vue';
import { createPinia } from 'pinia';
import { getHomePrerenderContent } from '../../scripts/seo-content-templates';
import {
  homeShellCopyFor,
  homeShellCopyLocales,
  homeShellHref,
  homeShellLocalizedCopy,
  interpolateHome,
} from '../data/home-shell-copy-locales.js';
import HomeEditorialGuide from '../components/HomeEditorialGuide.vue';
import AdSenseUnit from '../components/AdSenseUnit.vue';

// The eight localized home pages published a localized H1 over an English body:
// the tool-directory headings, the architectural manual, the comparison block,
// the footer labels and the editorial guide only had an English and an Arabic
// arm. This spec pins the catalog that closes that gap for both consumers — the
// prerender and the hydrated DOM — and it deliberately carries no `dist` gate so
// it really runs inside CI's `pnpm test`.
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const localesDir = path.join(repoRoot, 'locales');
const templateScript = path.join(repoRoot, 'scripts', 'seo-content-templates.js');
const prerenderScript = path.join(repoRoot, 'scripts', 'prerender-seo-pages.js');
const homePage = path.join(repoRoot, 'src', 'pages', 'Home.page.vue');
const guideComponent = path.join(repoRoot, 'src', 'components', 'HomeEditorialGuide.vue');
const adComponent = path.join(repoRoot, 'src', 'components', 'AdSenseUnit.vue');

const localizedLangs = ['de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// Distinctive English literals of the home shell. Product, technology and standard
// names (DevTol, PDF, JWT, WebAssembly, RFC 7519, PWA) are the stated exception and
// are deliberately not listed here.
const englishShellTexts = [
  'Developer Engineering Guides',
  'About & Privacy Architecture',
  'Comprehensive Developer Tools Directory',
  'Open Tool →',
  'Compare DevTol to the Alternatives',
  'See how DevTol stacks up against the most popular cloud tools',
  'Read the comparison →',
  'Free PDF Tools',
  'Compress, merge, split and convert PDFs locally',
  'Private PDF alternative',
  'Ad-free JSON formatter',
  'Private Base64 encoder',
  'DevTol Architectural & Engineering Manual',
  'Architectural Pillars: Zero-Server Computing Mechanics',
  'Browser Sandboxing',
  'Isolated Web Workers',
  'Security & Privacy Comparison Matrix',
  'Engineering Metric',
  'Traditional Cloud Converters',
  'Data Transmission',
  'Full payload uploaded over HTTP',
  'Server Logging & Telemetry',
  'Execution Latency',
  'Engineering Standards & RFC Specifications',
  'Frequently Asked Questions',
  'Does DevTol send my data or code to any server',
  'Are the tools free to use, and why is no account required',
  'How do I run DevTol completely offline',
  'Developer Guides',
  'About Us',
  'Privacy Policy',
  'Terms of Service',
  'Disclaimer',
  'Developer Deals',
  '100% Client-Side Open-Source Developer Suite',
  // The ad unit renders these client-side only, so they never reach the prerendered
  // HTML, but they were the last English block in the localized home body.
  'Developer Resources',
  'Enterprise Architecture',
  '100% Client-Side Computing & Zero-Knowledge Privacy',
  'All string transformations, cryptographic hashing',
  'Privacy Verified',
  'Developer Standards',
  'RFC-Compliant Specifications & Cryptographic Security',
  'No data collection by DevTol tools',
  'Standards Compliant',
  'Cloud-Native Tooling',
  'Instant Progressive Web App: Offline Capable & Fast',
  'Engineered as an offline-first PWA with zero latency',
  'Zero Latency',
  'Architecture & Standards',
  'Air-gapped Workstations',
];

// Same argument as the hero spec: a locale is proved to be written in its own
// language by one of its native function words, or by script for uk/zh.
const MARKERS: Record<string, RegExp> = {
  de: /\b(und|die|deine|für|nicht|ohne|deines|Werkzeuge)\b/i,
  es: /\b(y|de|tus|sin|para|con|que|una|herramientas)\b/i,
  fr: /\b(et|les|vos|sans|pour|dans|aucun|une|outils)\b/i,
  no: /\b(og|dine|ingen|for|uten|eller|verktøy)\b/i,
  pt: /\b(e|dos|seus|sem|para|suas|nenhum|totalmente|ferramentas)\b/i,
  vi: /\b(và|của|không|trong|bạn|khi|được|công cụ)\b/i,
};

function leafStrings(node: any, out: string[] = []) {
  if (typeof node === 'string') {
    out.push(node);
  }
  else if (Array.isArray(node)) {
    node.forEach(item => leafStrings(item, out));
  }
  else if (node && typeof node === 'object') {
    Object.values(node).forEach(value => leafStrings(value, out));
  }
  return out;
}

function leafPaths(node: any, prefix = ''): string[] {
  if (Array.isArray(node)) {
    return node.flatMap((item, i) => leafPaths(item, `${prefix}[${i}]`));
  }
  if (node && typeof node === 'object') {
    return Object.keys(node).flatMap(key => leafPaths(node[key], prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

// Slugs that carry a title+description entry in every locale tools catalog, so the
// directory-card assertions below can be proved against the real fixture.
const toolsFixture = [
  { slug: 'json-prettify', title: 'JSON Prettify', description: 'Free online JSON Prettify utility. Fast, client-side, and private.' },
  { slug: 'xml-formatter', title: 'XML Formatter', description: 'Free online XML Formatter utility. Fast, client-side, and private.' },
];

const englishShell = homeShellLocalizedCopy.de; // shape reference only

describe('home shell catalog', () => {
  it('covers exactly the eight localized home languages', () => {
    expect([...homeShellCopyLocales].sort()).toEqual([...localizedLangs].sort());
    expect(homeShellCopyFor('en')).toBeNull();
    expect(homeShellCopyFor('ar')).toBeNull();
  });

  it.each(localizedLangs)('%s publishes every field of the shell', (lang) => {
    const mine = leafPaths(homeShellLocalizedCopy[lang]).sort();
    const reference = leafPaths(englishShell).sort();
    expect(mine).toEqual(reference);
    for (const value of leafStrings(homeShellLocalizedCopy[lang])) {
      expect(typeof value).toBe('string');
      expect(value.trim().length).toBeGreaterThan(1);
    }
  });

  it.each(localizedLangs)('%s is not a copy of the English arm', (lang) => {
    const englishArms = leafStrings({ en: fs.readFileSync(templateScript, 'utf8') });
    const ignored = new Set(['{query}', '{count}', '{year}']);
    for (const value of leafStrings(homeShellLocalizedCopy[lang])) {
      expect(ignored.has(value.trim()), `empty template leaf in ${lang}: ${value}`).toBe(false);
      // No prose leaf may be lifted verbatim out of the English template it replaces.
      // A leaf made only of capitalised tokens is a standard or product name
      // ("W3C Web Crypto API"), which the task exempts, so it is not tested against.
      const sentenceCase = /\b[a-z]{3,}\b/.test(value);
      expect(englishArms.some(chunk => chunk.includes(value) && value.length > 12 && sentenceCase),
        `verbatim English leaf in ${lang}: ${value}`).toBe(false);
    }
  });

  it.each(localizedLangs)('%s carries no English shell literal and reads as its own language', (lang) => {
    const prose = leafStrings(homeShellLocalizedCopy[lang]).join(' ');
    for (const phrase of englishShellTexts) {
      expect(prose, `${lang} still holds the English literal "${phrase}"`).not.toContain(phrase);
    }
    if (MARKERS[lang]) {
      expect(prose).toMatch(MARKERS[lang]);
    }
    else {
      const native = prose.match(/[Ѐ-ӿ㐀-鿿぀-ヿ]/g)?.length ?? 0;
      expect(native / prose.length).toBeGreaterThan(0.3);
    }
  });

  it('keeps a comparison card entry for every slug the shell links out to', () => {
    const slugs = [
      'pdf-tools', 'vs/ilovepdf', 'vs/smallpdf', 'vs/cyberchef', 'vs/devutils',
      'vs/jwt-io', 'vs/jsonlint', 'vs/regex101', 'vs/base64decode',
    ];
    for (const lang of localizedLangs) {
      const links = homeShellCopyFor(lang)?.compare.links;
      for (const slug of slugs) {
        expect(links?.[slug]?.desc, `${lang} is missing the ${slug} blurb`).toBeTruthy();
      }
    }
  });
});

describe('prerendered home body for the localized languages', () => {
  function localeNodes(lang: string) {
    const parsed = YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8'));
    return { home: parsed.home, toolCatalog: parsed.tools };
  }

  it.each(localizedLangs)('/%s/ publishes the localized shell', (lang) => {
    const copy = homeShellCopyFor(lang);
    const { home, toolCatalog } = localeNodes(lang);
    const tool = toolCatalog['json-prettify'];
    const body = getHomePrerenderContent(lang, toolsFixture, home, toolCatalog);

    expect(tool?.title, `${lang} has no localized json-prettify title`).toBeTruthy();
    expect(body).toContain(copy.architecture.heading);
    expect(body).toContain(copy.architecture.faqs[0].question);
    expect(body).toContain(copy.compare.heading);
    expect(body).toContain(copy.footer.guides);
    expect(body).toContain(home.hero.title);
    expect(body).toContain(tool.title);
    expect(body).toContain(tool.description);
    expect(body).toContain(interpolateHome(copy.footer.copyright, { year: '2026' }));

    for (const phrase of englishShellTexts) {
      expect(body, `/${lang}/ still prerenders "${phrase}"`).not.toContain(phrase);
    }
  });

  it.each(localizedLangs)('/%s/ keeps product and tool names as the only Latin exceptions', (lang) => {
    const { home, toolCatalog } = localeNodes(lang);
    const body = getHomePrerenderContent(lang, toolsFixture, home, toolCatalog);
    // DevTol, the compared services and the format names are names, not prose.
    for (const name of ['DevTol', 'iLovePDF', 'Smallpdf', 'CyberChef', 'JWT.io', 'JSONLint', 'Regex101', 'WebAssembly', 'PWA', 'JWT']) {
      expect(body).toContain(name);
    }
  });

  it.each(localizedLangs)('/%s/ prerenders the condensed manual, not the full one', (lang) => {
    const copy = homeShellCopyFor(lang);
    const { home, toolCatalog } = localeNodes(lang);
    const body = getHomePrerenderContent(lang, toolsFixture, home, toolCatalog);

    for (const key of ['standardsHeading', 'standardsIntro', 'standards']) {
      expect(copy.architecture, `/${lang}/ still carries architecture.${key}`).not.toHaveProperty(key);
    }
    // The manual keeps three numbered subsections, renumbered by the renderer.
    expect([...body.matchAll(/<h3[^>]*>\s*(\d+)\./g)].map(m => m[1])).toEqual(['1', '2', '3']);
    expect(body).toContain(copy.architecture.matrixHeading.replace(/^\s*\d+[.)]\s*/, ''));
    expect(body).toContain(copy.architecture.faqHeading.replace(/^\s*\d+[.)]\s*/, ''));
  });

  it('falls back to the English tool text when no tool catalog is passed', () => {
    const body = getHomePrerenderContent('de', toolsFixture, null);
    expect(body).toContain('Free online JSON Prettify utility');
    expect(body).toContain(homeShellCopyFor('de').architecture.heading);
  });

  it('leaves the english and arabic prerender arms untouched', () => {
    const en = getHomePrerenderContent('en', toolsFixture);
    expect(en).toContain('Comprehensive Developer Tools Directory (122 Tools)');
    expect(en).toContain('4. Frequently Asked Questions (FAQ)');
    expect(en).toContain('© 2026 DevTol. 100% Client-Side Open-Source Developer Suite.');
    expect(en).toContain('Open Tool →');

    const ar = getHomePrerenderContent('ar', toolsFixture);
    expect(ar).toContain('فهرس الأدوات البرمجية الشامل (122 أداة)');
    expect(ar).toContain('الأسئلة الشائعة حول المنصة والخصوصية');
    // Arabic keeps the English copyright line it has always carried.
    expect(ar).toContain('© 2026 DevTol. 100% Client-Side Open-Source Developer Suite.');
    expect(ar).toContain('/ar/guides');
  });

  it('prefixes home links with /ar/ only for Arabic', () => {
    expect(homeShellHref('ar', 'guides')).toBe('/ar/guides');
    expect(homeShellHref('de', 'guides')).toBe('/guides');
    expect(homeShellHref('en', 'guides')).toBe('/guides');
  });
});

// The chrome around the home page (the navbar buttons and the site footer) is
// rendered by the layout, not by Home.page.vue, and it already read these keys with
// an inline English fallback. The eight locale catalogs had no `home.footer` map at
// all, so hydration painted English over the localized prerendered footer.
const CHROME_KEYS = [
  'home.support',
  'home.nav.pdfTools', 'home.nav.guides', 'home.nav.deals',
  'home.footer.pdfTools', 'home.footer.guides', 'home.footer.about', 'home.footer.privacy',
  'home.footer.terms', 'home.footer.contact', 'home.footer.disclaimer', 'home.footer.deals',
  'home.footer.securityBadge', 'home.footer.securitySubtext', 'home.footer.copyright',
];

const CHROME_FALLBACKS: Record<string, string> = {
  'home.nav.pdfTools': 'All-in-One PDF Tools',
  'home.nav.guides': 'Developer Guides',
  'home.nav.deals': 'Developer Deals & Perks',
  'home.footer.pdfTools': 'PDF Tools Suite',
  'home.footer.guides': 'Developer Guides',
  'home.footer.about': 'About Us',
  'home.footer.privacy': 'Privacy Policy',
  'home.footer.terms': 'Terms of Service',
  'home.footer.disclaimer': 'Disclaimer',
  'home.footer.securityBadge': '100% Client-Side Processing • No Server Storage • Private & Secure',
  'home.footer.securitySubtext': 'All data, keys, and tokens are evaluated solely in your local browser sandbox.',
  'home.support': 'Support DevTol development',
};

// Labels spelled the same in the locale and in English: their equality proves nothing,
// so the spec pins the expected spelling instead of demanding a difference.
const SHARED_SPELLINGS: Record<string, Record<string, string>> = {
  fr: { 'home.footer.contact': 'Contact' },
};

function localeDoc(lang: string) {
  return YAML.parse(fs.readFileSync(path.join(localesDir, `${lang}.yml`), 'utf8'));
}

function resolveKey(doc: any, key: string) {
  return key.split('.').reduce((node: any, part) => node?.[part], doc);
}

function sourceFiles(dir: string, found: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      sourceFiles(full, found);
    }
    else if (/\.(vue|ts)$/.test(entry.name)) {
      found.push(full);
    }
  }
  return found;
}

const englishDoc = localeDoc('en');
const englishHomeKeys = [...new Set(
  sourceFiles(path.join(repoRoot, 'src'))
    .flatMap(file => [...fs.readFileSync(file, 'utf8').matchAll(/["'](home\.[A-Za-z0-9_.]+)["']/g)]
      .map(match => match[1])),
)];

describe('hydrated site chrome on the localized homes', () => {
  it.each(localizedLangs)('%s resolves every chrome key in its own language', (lang) => {
    const doc = localeDoc(lang);
    for (const key of CHROME_KEYS) {
      const value = resolveKey(doc, key);
      const english = resolveKey(englishDoc, key);
      expect(typeof value, `${lang} is missing ${key}`).toBe('string');
      expect((value as string).trim().length).toBeGreaterThan(1);
      const shared = SHARED_SPELLINGS[lang]?.[key];
      if (shared) {
        expect(value, `${lang} changed the shared spelling of ${key}`).toBe(shared);
      }
      else {
        expect(value, `${lang} renders the English fallback for ${key}`).not.toBe(english);
        expect(value, `${lang} copies the inline fallback of ${key}`).not.toBe(CHROME_FALLBACKS[key]);
      }
    }
  });

  it.each(localizedLangs)('%s covers every literal home.* key the sources ask vue-i18n for', (lang) => {
    const doc = localeDoc(lang);
    const missing = englishHomeKeys
      .filter(key => resolveKey(englishDoc, key) !== undefined)
      .filter(key => typeof resolveKey(doc, key) !== 'string');
    expect(missing, `${lang} has no value for: ${missing.join(', ')}`).toEqual([]);
  });

  it('keeps the english and arabic chrome as it was', () => {
    expect(resolveKey(englishDoc, 'home.footer.securityBadge'))
      .toBe('100% Client-Side Processing • No Server Storage • Private & Secure');
    expect(resolveKey(englishDoc, 'home.footer.copyright'))
      .toBe('Free and open source under the GNU GPL-3.0 license.');
    const ar = localeDoc('ar');
    for (const key of CHROME_KEYS) {
      expect(typeof resolveKey(ar, key), `arabic is missing ${key}`).toBe('string');
    }
  });
});

describe('hydrated home reads the same catalog', () => {
  const i18n = createI18n({ legacy: false, locale: 'de', messages: {} });

  it.each(localizedLangs)('HomeEditorialGuide renders the %s guide block', (lang) => {
    i18n.global.locale.value = lang;
    const wrapper = shallowMount(HomeEditorialGuide, { global: { plugins: [i18n] } });
    const copy = homeShellCopyFor(lang).guide;
    const text = wrapper.text();

    expect(text).toContain(copy.heading);
    expect(text).toContain(copy.cards[0].title);
    expect(text).toContain(copy.tableHeaders[0]);
    expect(text).toContain(copy.faqs[0].question);

    for (const phrase of ['Comprehensive Developer Guide', '100% Client-Side Processing',
      'Strict RFC Specifications', 'Enterprise Compliance', 'Engineering Vector',
      'Frequently Asked Questions Regarding Architecture']) {
      expect(text, `${lang} guide rendered the English literal "${phrase}"`).not.toContain(phrase);
    }
  });

  it('keeps the english and arabic guide arms in the component', () => {
    i18n.global.locale.value = 'en';
    expect(shallowMount(HomeEditorialGuide, { global: { plugins: [i18n] } }).text())
      .toContain('Comprehensive Developer Guide: Client-Side Computing & Zero-Knowledge Architecture');
    i18n.global.locale.value = 'ar';
    expect(shallowMount(HomeEditorialGuide, { global: { plugins: [i18n] } }).text())
      .toContain('دليل المطورين الشامل');
  });

  it('wires both consumers of the catalog', () => {
    const templates = fs.readFileSync(templateScript, 'utf8');
    const prerender = fs.readFileSync(prerenderScript, 'utf8');
    const page = fs.readFileSync(homePage, 'utf8');
    const guide = fs.readFileSync(guideComponent, 'utf8');

    expect(templates).toMatch(/homeShellCopyFor\(lang\)/);
    expect(templates).toMatch(/buildLocalizedArchitectureSection\(shell\)/);
    expect(prerender).toMatch(/getHomePrerenderContent\(lang, toolsList, allLocales\[lang\]\?\.home, allLocales\[lang\]\?\.tools\)/);
    expect(page).toMatch(/homeShellCopyFor\(locale\.value\)/);
    expect(page).toMatch(/shell\.value\.compare\.links/);
    expect(guide).toMatch(/homeShellCopyFor\(locale\.value\)\?\.guide/);
    expect(guide).toMatch(/v-else-if="localizedGuide"/);
  });

  it('blanks the app div idempotently, whichever template layout it reads', () => {
    const prerender = fs.readFileSync(prerenderScript, 'utf8');
    const literal = prerender.match(/\.replace\((\/<div id="app">.*?\/i), '<div id="app"><\/div>'\)/);
    expect(literal, 'no app-div blanking replace found in the prerender script').toBeTruthy();

    const pattern = literal[1].slice(1, literal[1].lastIndexOf('/'));
    const blank = (html: string) => html.replace(new RegExp(pattern, 'i'), '<div id="app"></div>');

    // vite output: the app div is blank and a module script follows it.
    const fresh = '<body>\n    <div id="app"></div>\n    <script type="module" src="/assets/main.js"></script>\n  </body>';
    expect(blank(fresh)).toContain('<script type="module"');
    expect(blank(fresh).match(/<div id="app"/g)).toHaveLength(1);

    // this script's own output: the app div wraps the whole body and closes before </body>.
    const dirty = '<body>\n    <div id="app"><main><section><div>x</div>English home tail</main></div>\n  </body>';
    const once = blank(dirty);
    expect(once).not.toContain('English home tail');
    expect(blank(once)).toBe(once);
  });

  it('interpolates the localized search-results label', () => {
    expect(interpolateHome(homeShellCopyFor('de').shell.searchResults, { query: 'pdf', count: 4 }))
      .toBe('Suchergebnisse für „pdf" (4)');
    expect(interpolateHome('Plain {year} text', { year: '2026' })).toBe('Plain 2026 text');
  });
});

// The ad unit ships a card of its own while no ad fills the slot. It is rendered by
// `Home.page.vue` twice, only after mount, so the served HTML never carried it and the
// eight localized homes showed English platform copy under a localized body.
const englishAdCards = [
  { tag: 'Enterprise Architecture', title: '100% Client-Side Computing & Zero-Knowledge Privacy', badge: 'Privacy Verified' },
  { tag: 'Developer Standards', title: 'RFC-Compliant Specifications & Cryptographic Security', badge: 'Standards Compliant' },
  { tag: 'Cloud-Native Tooling', title: 'Instant Progressive Web App: Offline Capable & Fast', badge: 'Zero Latency' },
];

describe('hydrated ad-unit fallback card', () => {
  const i18n = createI18n({ legacy: false, locale: 'de', messages: {} });
  const pinia = createPinia();

  async function mountCard(lang: string) {
    i18n.global.locale.value = lang;
    const wrapper = shallowMount(AdSenseUnit, {
      global: {
        plugins: [i18n, pinia],
        stubs: { RouterLink: { template: '<a><slot /></a>' } },
      },
    });
    // The card is a post-mount fallback, so it needs one flush before it is in the DOM.
    await nextTick();
    return wrapper;
  }

  it.each(localizedLangs)('%s renders one of its own highlight cards', async (lang) => {
    const wrapper = await mountCard(lang);
    const text = wrapper.text();
    const copy = homeShellCopyFor(lang).adCard;

    // The card is picked at random, so prove membership instead of naming one.
    expect(copy.cards.some(card => text.includes(card.title)), `${lang} rendered no localized card title`).toBe(true);
    expect(copy.cards.some(card => text.includes(card.badge))).toBe(true);
    expect(copy.cards.some(card => text.includes(card.tag))).toBe(true);
    expect(text).toContain(copy.cta);
    expect(wrapper.attributes('aria-label')).toBe(copy.ariaLabel);

    for (const card of englishAdCards) {
      for (const value of Object.values(card)) {
        expect(text, `${lang} card still shows "${value}"`).not.toContain(value);
      }
    }
    expect(text).not.toContain('Engineered as an offline-first PWA');
    expect(text).not.toContain('No data collection by DevTol tools');
  });

  it.each(['en', 'ar'])('leaves the %s ad-unit card on its English literals', async (lang) => {
    const wrapper = await mountCard(lang);
    const text = wrapper.text();
    expect(englishAdCards.some(card => text.includes(card.title))).toBe(true);
    expect(text).toContain('Architecture & Standards →');
    expect(wrapper.attributes('aria-label')).toBe('Developer Resources');
  });

  it('wires the component to the catalog', () => {
    const component = fs.readFileSync(adComponent, 'utf8');
    expect(component).toMatch(/homeShellCopyFor\(locale\.value\)\?\.adCard/);
    expect(component).toMatch(/:aria-label="cardAriaLabel"/);
    expect(component).toMatch(/\{\{ cardCta \}\}/);
  });
});
