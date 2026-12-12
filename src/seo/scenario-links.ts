// Client-side map of the 26 scenario sub-pages and the tool page that owns each
// family. The build-time twin lives in scripts/subtool-scenario-content.js, which
// also carries the how-to prose; this module holds only what the nav needs so the
// app bundle does not pay for the article copy.
//
// A scenario page is rendered by its parent tool's component through a parameterised
// route (see src/router.ts), and three families are reachable under a second, alias
// prefix. Both spellings have to resolve to the same canonical path, otherwise the
// nav points at URLs that were never prerendered.

export const SCENARIO_LANG_PREFIXES = ['ar', 'de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'] as const;

export interface ScenarioFamily {
  /** Registry slug of the parent tool page, which is not always the URL prefix. */
  parent: string
  /** Child segments, in the order the delivered HTML publishes them. */
  children: string[]
}

export const SCENARIO_FAMILIES: Record<string, ScenarioFamily> = {
  'color-converter': { parent: 'color-converter', children: ['hex-to-rgb', 'hex-to-hsl', 'rgb-to-hex', 'rgb-to-hsl'] },
  'compress-pdf': { parent: 'pdf-compress', children: ['100kb', '200kb', '500kb', '1mb'] },
  'date-converter': { parent: 'date-converter', children: ['iso-to-unix-timestamp', 'unix-timestamp-to-iso', 'unix-timestamp-to-utc'] },
  'docker-run-to-compose': {
    parent: 'docker-run-to-docker-compose-converter',
    children: ['nginx', 'postgres', 'redis', 'mysql', 'mongodb', 'rabbitmq', 'wordpress'],
  },
  'images-to-pdf': { parent: 'images-to-pdf', children: ['jpg-to-pdf', 'png-to-pdf'] },
  'merge-pdf': { parent: 'pdf-merge', children: ['combine-two-pdfs', 'merge-scanned-documents'] },
  'pdf-split': { parent: 'pdf-split', children: ['extract-pages', 'split-by-range'] },
  'pdf-to-image': { parent: 'pdf-to-image', children: ['pdf-to-jpg', 'pdf-to-png'] },
};

/** Alias URL prefix -> canonical prefix registered in SCENARIO_FAMILIES. */
export const SCENARIO_PREFIX_ALIASES: Record<string, string> = {
  'pdf-compress': 'compress-pdf',
  'pdf-merge': 'merge-pdf',
  'docker-run-to-docker-compose-converter': 'docker-run-to-compose',
};

export const SCENARIO_PATHS: string[] = Object.entries(SCENARIO_FAMILIES)
  .flatMap(([prefix, family]) => family.children.map(child => `${prefix}/${child}`));

export const SCENARIO_LABELS: Record<string, string> = {
  'color-converter/hex-to-rgb': 'HEX to RGB',
  'color-converter/hex-to-hsl': 'HEX to HSL',
  'color-converter/rgb-to-hex': 'RGB to HEX',
  'color-converter/rgb-to-hsl': 'RGB to HSL',
  'compress-pdf/100kb': 'Compress to 100 KB',
  'compress-pdf/200kb': 'Compress to 200 KB',
  'compress-pdf/500kb': 'Compress to 500 KB',
  'compress-pdf/1mb': 'Compress to 1 MB',
  'date-converter/iso-to-unix-timestamp': 'ISO to Unix',
  'date-converter/unix-timestamp-to-iso': 'Unix to ISO',
  'date-converter/unix-timestamp-to-utc': 'Unix to UTC',
  'docker-run-to-compose/nginx': 'Nginx',
  'docker-run-to-compose/postgres': 'PostgreSQL',
  'docker-run-to-compose/redis': 'Redis',
  'docker-run-to-compose/mysql': 'MySQL',
  'docker-run-to-compose/mongodb': 'MongoDB',
  'docker-run-to-compose/rabbitmq': 'RabbitMQ',
  'docker-run-to-compose/wordpress': 'WordPress',
  'images-to-pdf/jpg-to-pdf': 'JPG to PDF',
  'images-to-pdf/png-to-pdf': 'PNG to PDF',
  'merge-pdf/combine-two-pdfs': 'Combine two PDFs',
  'merge-pdf/merge-scanned-documents': 'Merge scans',
  'pdf-split/extract-pages': 'Extract pages',
  'pdf-split/split-by-range': 'Split by range',
  'pdf-to-image/pdf-to-jpg': 'PDF to JPG',
  'pdf-to-image/pdf-to-png': 'PDF to PNG',
};

export const SCENARIO_LABELS_AR: Record<string, string> = {
  'color-converter/hex-to-rgb': 'تحويل HEX إلى RGB',
  'color-converter/hex-to-hsl': 'تحويل HEX إلى HSL',
  'color-converter/rgb-to-hex': 'تحويل RGB إلى HEX',
  'color-converter/rgb-to-hsl': 'تحويل RGB إلى HSL',
  'compress-pdf/100kb': 'ضغط PDF إلى 100 كيلوبايت',
  'compress-pdf/200kb': 'ضغط PDF إلى 200 كيلوبايت',
  'compress-pdf/500kb': 'ضغط PDF إلى 500 كيلوبايت',
  'compress-pdf/1mb': 'ضغط PDF إلى 1 ميجابايت',
  'date-converter/iso-to-unix-timestamp': 'تحويل ISO إلى Unix',
  'date-converter/unix-timestamp-to-iso': 'تحويل Unix إلى ISO',
  'date-converter/unix-timestamp-to-utc': 'تحويل Unix إلى UTC',
  'docker-run-to-compose/nginx': 'Nginx',
  'docker-run-to-compose/postgres': 'PostgreSQL',
  'docker-run-to-compose/redis': 'Redis',
  'docker-run-to-compose/mysql': 'MySQL',
  'docker-run-to-compose/mongodb': 'MongoDB',
  'docker-run-to-compose/rabbitmq': 'RabbitMQ',
  'docker-run-to-compose/wordpress': 'WordPress',
  'images-to-pdf/jpg-to-pdf': 'تحويل JPG إلى PDF',
  'images-to-pdf/png-to-pdf': 'تحويل PNG إلى PDF',
  'merge-pdf/combine-two-pdfs': 'دمج ملفي PDF',
  'merge-pdf/merge-scanned-documents': 'دمج المستندات الممسوحة',
  'pdf-split/extract-pages': 'استخراج الصفحات',
  'pdf-split/split-by-range': 'تقسيم حسب النطاق',
  'pdf-to-image/pdf-to-jpg': 'تحويل PDF إلى JPG',
  'pdf-to-image/pdf-to-png': 'تحويل PDF إلى PNG',
};

/** Heading of the nav block, one per locale the router serves. */
export const SCENARIO_HEADING: Record<string, string> = {
  en: 'Related developer tools',
  ar: 'أدوات مطورين ذات صلة',
  de: 'Verwandte Entwickler-Tools',
  es: 'Herramientas de desarrollo relacionadas',
  fr: 'Outils de développement associés',
  no: 'Relaterte utviklerverktøy',
  pt: 'Ferramentas de desenvolvimento relacionadas',
  uk: 'Пов’язані інструменти розробника',
  vi: 'Công cụ lập trình liên quan',
  zh: '相关开发者工具',
};

const LANG_SEGMENT = new RegExp(`^(?:${SCENARIO_LANG_PREFIXES.join('|')})(?=/|$)`);

export interface ScenarioNav {
  /** Language prefix of the current URL, empty for English. */
  lang: string
  /** Canonical path of the page being viewed, e.g. "compress-pdf/100kb". */
  self: string
  /** Registry slug of the parent tool page, e.g. "pdf-compress". */
  parent: string
  /** Canonical paths of the same family, excluding the page being viewed. */
  siblings: string[]
}

/**
 * Resolves a location.pathname to the scenario nav it should publish.
 * Returns null for the parent tool page, an unknown child, or a non-scenario route.
 */
export function resolveScenarioNav(pathname: string): ScenarioNav | null {
  const withoutSlash = pathname.replace(/^\/+/, '');
  const langMatch = LANG_SEGMENT.exec(withoutSlash);
  const lang = langMatch ? langMatch[0] : '';
  const rest = withoutSlash.slice(lang.length + (lang ? 1 : 0));
  const segments = rest.split('/');

  if (segments.length !== 2 || !segments[0] || !segments[1]) {
    return null;
  }

  const prefix = SCENARIO_PREFIX_ALIASES[segments[0]] ?? segments[0];
  const family = SCENARIO_FAMILIES[prefix];
  if (!family || !family.children.includes(segments[1])) {
    return null;
  }

  const self = `${prefix}/${segments[1]}`;

  return {
    lang,
    self,
    parent: family.parent,
    siblings: family.children.filter(child => child !== segments[1]).map(child => `${prefix}/${child}`),
  };
}

/** Prefixes a canonical slug with the language segment, matching the prerender output. */
export function localizedPath(path: string, lang: string): string {
  return lang ? `/${lang}/${path}` : `/${path}`;
}
