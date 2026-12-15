import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import YAML from 'yaml';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { getHomePrerenderContent, getLegalPageArticleHtml } from './seo-content-templates.js';
import { vsComparisons } from '../src/data/vs-comparisons.js';
import { vsCompetitorCopyFor } from '../src/data/vs-competitor-copy.js';
import { interpolateVs, vsCopyFor, vsToolLabel as vsToolCopyLabel } from '../src/data/vs-copy-locales.js';
import { SUBTOOL_CARD_BLURB, SUBTOOL_PARENT_SLUG, SUBTOOL_SCENARIOS } from './subtool-scenario-content.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const BASE_URL = process.env.SITE_URL || 'https://devtol.online';

console.log('[SEO Prerender] Starting multi-language static HTML generation for all routes...');

if (!fs.existsSync(distDir)) {
  console.error('[SEO Prerender] Error: dist/ directory does not exist. Run vite build first.');
  process.exit(1);
}

const templateIndexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(templateIndexPath)) {
  console.error('[SEO Prerender] Error: dist/index.html not found.');
  process.exit(1);
}

let baseHtmlTemplate = fs.readFileSync(templateIndexPath, 'utf8');

// Keep the hashed stylesheet as an external, immutable, shared asset.
// Inlining it made every one of the ~1670 prerendered pages carry ~68 KB of
// duplicated CSS (112 MB in dist) with zero browser/CDN reuse across pages.
const cssMatch = baseHtmlTemplate.match(/<link rel="stylesheet" href="([^"]*\/assets\/index-[^"]+\.css)">/);
if (cssMatch) {
  console.log(`[SEO Prerender] Keeping shared stylesheet ${cssMatch[1]} (cached once, reused by all pages)`);
}

// KaTeX styles: the tool-guide renderer dynamically imports katex.min.css,
// so Vite emits it as a separate hashed asset (not part of the main bundle).
// Prerendered tool pages whose article contains rendered math need that
// stylesheet linked, or the formulas render unstyled. Scan the emitted CSS
// for the file that actually contains KaTeX rules.
let katexCssHref = null;
try {
  const assetsDir = path.join(distDir, 'assets');
  const mainCssHref = cssMatch ? cssMatch[1] : null;
  let katexInMainCss = false;
  for (const file of fs.readdirSync(assetsDir)) {
    if (!file.endsWith('.css')) continue;
    const href = `/assets/${file}`;
    const css = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    if (!css.includes('.katex')) continue;
    if (href === mainCssHref) { katexInMainCss = true; continue; }
    katexCssHref = href;
    console.log(`[SEO Prerender] Found KaTeX stylesheet ${href}`);
    break;
  }
  if (katexInMainCss && !katexCssHref) {
    console.log('[SEO Prerender] KaTeX styles are bundled in the main stylesheet; no extra link needed');
  } else if (!katexCssHref) {
    console.warn('[SEO Prerender] Warning: no emitted CSS file contains KaTeX rules — prerendered math will be unstyled until the SPA loads the KaTeX stylesheet at runtime.');
  }
} catch (err) {
  console.warn('[SEO Prerender] Warning: could not scan dist/assets for KaTeX CSS:', err.message);
}

// Clean baseHtmlTemplate so it is an unpolluted blank template for all prerendered pages.
// The app div is closed right before <script> (fresh vite output) or right before </body>
// (this script's own output), so the pattern must be anchored on that follower. A lazy
// `[\s\S]*?</div>` stops at the first inner </div> and leaves the previous run's body
// behind, which merges the English home into every localized page on a second pass.
baseHtmlTemplate = baseHtmlTemplate
  .replace(/\s*<!--\s*International Hreflang[\s\S]*?-->/gi, '')
  .replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '')
  .replace(/\s*<!--\s*Dynamic Tool Schema[\s\S]*?-->/gi, '')
  .replace(/\s*<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')
  .replace(/<div id="app">[\s\S]*?<\/div>(?=\s*(?:<script|<\/body>))/i, '<div id="app"></div>');

// Initialize markdown renderer
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

const supportedLangs = ['ar', 'de', 'es', 'fr', 'no', 'pt', 'uk', 'vi', 'zh'];

// Open Graph locale codes per language (social crawlers ignore generic en_US on localized pages)
const OG_LOCALES = {
  en: 'en_US',
  ar: 'ar_AR',
  de: 'de_DE',
  es: 'es_ES',
  fr: 'fr_FR',
  no: 'nb_NO',
  pt: 'pt_BR',
  uk: 'uk_UA',
  vi: 'vi_VN',
  zh: 'zh_CN',
};

// Hard budgets keep titles/descriptions inside SERP truncation limits
const TITLE_MAX = 62;
const DESC_MAX = 158;

function clampText(value, max) {
  if (value.length <= max) return value;
  const slice = value.slice(0, max - 1);
  const cut = slice.lastIndexOf(' ');
  return `${(cut > max * 0.6 ? slice.slice(0, cut) : slice).trimEnd()}…`;
}

const LOCAL_TITLE_SUFFIX = {
  ar: ' أونلاين مجاناً - DevTol',
  de: ' Online Kostenlos - DevTol',
  es: ' Online Gratis - DevTol',
  fr: ' en Ligne Gratuit - DevTol',
  no: ' Online Gratis - DevTol',
  pt: ' Online Grátis - DevTol',
  uk: ' Онлайн безкоштовно - DevTol',
  vi: ' Trực tuyến miễn phí - DevTol',
  zh: ' 在线免费 - DevTol',
  en: ' Online - DevTol',
};

// Titles: prefer a clean cut at a natural separator over a mid-sentence "…".
// Google rewrites/truncates by pixel width anyway, so a few chars over the
// soft budget beats an ellipsis in the middle of a phrase.
const TITLE_SOFT_MAX = 70;
function fitTitle(value, max = TITLE_MAX) {
  if (value.length <= max) return value;
  let best = '';
  for (const sep of [' — ', ' – ', ' - ', ' | ', ': ', ' (', '، ', ', ']) {
    let idx = value.lastIndexOf(sep, max);
    while (idx > 0) {
      const head = value.slice(0, idx).trimEnd();
      if (head.length >= 25 && head.length <= max && head.length > best.length) best = head;
      idx = value.lastIndexOf(sep, idx - 1);
    }
  }
  if (best) return best;
  if (value.length <= TITLE_SOFT_MAX) return value;
  return clampText(value, max);
}

function buildTitle(title, lang) {
  const suffixes = [LOCAL_TITLE_SUFFIX[lang] || LOCAL_TITLE_SUFFIX.en, ' | DevTol'];
  for (const suffix of suffixes) {
    if (title.length + suffix.length <= TITLE_MAX) return `${title}${suffix}`;
  }
  return fitTitle(title, TITLE_MAX);
}

// Math rendering for guide articles — DUPLICATED from
// src/composables/use-tool-guide.ts (isMathSpan + renderMath).
// Keep both copies in sync: same classification rule, same KaTeX options.
// A $...$ span counts as math if it contains a LaTeX command (\), a math
// symbol, an equation (=), a single token (variable, function, number,
// ratio), or only short tokens. Everything else — e.g. dollar prices in
// prose like "$400 when the agreed rate is $450" — is left untouched.
const MATH_CHARS = '^_{}≈×÷±≤≥≠→⇒∑∏∫√∞';

function isMathSpan(content) {
  const s = content.trim();
  if (!s) return false;
  if (s.includes('\\')) return true;
  for (const ch of MATH_CHARS) {
    if (s.includes(ch)) return true;
  }
  if (s.includes('=')) return true;
  if (!/\s/.test(s) && /^[A-Za-z0-9_(),:;.\-+*/<>']+$/.test(s)) return true;
  const tokens = s.split(/\s+/).map(t => t.replace(/^[(),:;]+|[(),:;]+$/g, ''));
  return tokens.length > 0 && tokens.every(t => t.length <= 2 || /^\d+$/.test(t));
}

function renderMathWithKatex(raw) {
  // Protect fenced code blocks and inline code: math inside them is literal.
  const parts = raw.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
  return parts
    .map((part, i) => {
      if (i % 2 === 1) return part;
      return part
        .replace(/\$\$([^$\n]{1,200}?)\$\$/g, (_m, tex) => {
          try {
            return katex.renderToString(tex, { displayMode: true, throwOnError: false });
          } catch {
            return `$$${tex}$$`;
          }
        })
        .replace(/\$([^$\n]{1,120}?)\$/g, (m, tex) => {
          if (!isMathSpan(tex)) return m;
          try {
            return katex.renderToString(tex, { displayMode: false, throwOnError: false });
          } catch {
            return m;
          }
        });
    })
    .join('');
}

// Guides often start with a Markdown H1 that duplicates the page H1; demote in-article headings.
function renderArticle(rawMd) {
  return md.render(renderMathWithKatex(rawMd.replace(/^\uFEFF/, '')))
    .replace(/<h1(\s[^>]*)?>/gi, '<h2$1>')
    .replace(/<\/h1>/gi, '</h2>');
}

function buildDescription(description, lang) {
  const tails = {
    ar: '. أداة مطورين مجانية تعمل محلياً داخل المتصفح.',
    de: '. Kostenloses Entwicklertool, 100% im Browser.',
    es: '. Herramienta de desarrollador gratis, 100% en el navegador.',
    fr: '. Outil développeur gratuit, 100% côté client.',
    en: '. 100% free, private, client-side developer tool.',
  };
  const tail = tails[lang] || tails.en;
  const clean = description.replace(/\s*[.。!]+$/, '').trimEnd();
  const full = `${clean}${tail}`;
  if (full.length <= DESC_MAX) return full;
  return clean.length <= DESC_MAX ? clean : clampText(clean, DESC_MAX);
}

// Load all locales for titles and descriptions
const allLocales = {};
const allLangCodes = ['en', ...supportedLangs];

for (const lang of allLangCodes) {
  const locPath = path.join(rootDir, 'locales', `${lang}.yml`);
  allLocales[lang] = { tools: {}, home: {} };
  if (fs.existsSync(locPath)) {
    try {
      allLocales[lang] = YAML.parse(fs.readFileSync(locPath, 'utf8')) || { tools: {}, home: {} };
    } catch (err) {
      console.warn(`[SEO Prerender] Warning: Could not parse locales/${lang}.yml:`, err.message);
    }
  }
}

const enLocale = allLocales.en;

// PR2a: titles and meta descriptions for the fixed and /vs/ pages live in
// locales/<lang>.yml under `pages:`, keyed by path slug, so the localized
// variants stop publishing the English literal. English and Arabic keep using
// the literals in the page tables below; a page with no entry falls back to them.
function localizedPageSeo(page, lang) {
  if (lang === 'en' || lang === 'ar') {
    return null;
  }
  const entry = allLocales[lang]?.pages?.[page.pathSlug || page.slug];
  if (!entry?.title || !entry?.description) {
    return null;
  }
  return entry;
}

// Scenario sub-pages: the URL prefix is not always the parent tool's registry
// path, and only registry paths get their own prerendered page, so link
// targets come from SUBTOOL_PARENT_SLUG rather than from the prefix.
const scenarioChildrenByParent = new Map();
for (const scenarioPath of Object.keys(SUBTOOL_SCENARIOS)) {
  const parent = SUBTOOL_PARENT_SLUG[scenarioPath.split('/')[0]];
  if (!parent) continue;
  if (!scenarioChildrenByParent.has(parent)) scenarioChildrenByParent.set(parent, []);
  scenarioChildrenByParent.get(parent).push(scenarioPath);
}

// English how-to + FAQ block, so a scenario page stops shipping 24-37 words.
// Localised variants keep the PR2b titles and descriptions and gain the
// related-scenario links below rather than untranslated prose.
function buildSubtoolScenarioHtml(scenarioPath) {
  const copy = SUBTOOL_SCENARIOS[scenarioPath];
  if (!copy) return '';
  const faqHeading = 'Frequently asked questions';
  return `
    <section class="scenario-howto">
      <h2>${escapeHtml(copy.h2)}</h2>
      <p>${escapeHtml(copy.intro)}</p>
      <ol>
        ${copy.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('\n        ')}
      </ol>
    </section>
    <section class="scenario-faq">
      <h2>${escapeHtml(faqHeading)}</h2>
      ${copy.faqs.map(f => `<h3>${escapeHtml(f.q)}</h3>\n      <p>${escapeHtml(f.a)}</p>`).join('      ')}
    </section>
  `;
}

// Parse tools from src/tools/index.ts
const toolsIndexPath = path.join(rootDir, 'src', 'tools', 'index.ts');
const toolsIndexContent = fs.readFileSync(toolsIndexPath, 'utf8');

const importRegex = /import\s+\{\s*tool\s+as\s+(\w+)\s*\}\s+from\s+['"](\.\/[^'"]+)['"]/g;
const importedModules = new Map();
let importMatch;
while ((importMatch = importRegex.exec(toolsIndexContent)) !== null) {
  importedModules.set(importMatch[1], importMatch[2]);
}

const categorySection = toolsIndexContent.substring(toolsIndexContent.indexOf('export const toolsByCategory'));
const toolTokenRegex = /\b([a-zA-Z0-9_]+)\b/g;
const registeredToolVars = new Set();
let tokenMatch;
while ((tokenMatch = toolTokenRegex.exec(categorySection)) !== null) {
  if (importedModules.has(tokenMatch[1])) {
    registeredToolVars.add(tokenMatch[1]);
  }
}

// Category map: each registered tool variable -> its first category in
// toolsByCategory (a tool listed in two categories keeps the first one,
// e.g. the PDF signature checker stays a PDF tool). Used to pick
// same-category related tools instead of arbitrary registry neighbours.
const toolCategoryByVar = new Map();
const categoryBlockRegex = /\{\s*name:\s*'([^']+)',\s*components:\s*\[([\s\S]*?)\]\s*,?\s*\}/g;
let categoryBlockMatch;
while ((categoryBlockMatch = categoryBlockRegex.exec(categorySection)) !== null) {
  const categoryName = categoryBlockMatch[1];
  const componentTokens = categoryBlockMatch[2].match(/\b([a-zA-Z0-9_]+)\b/g) || [];
  for (const token of componentTokens) {
    if (importedModules.has(token) && !toolCategoryByVar.has(token)) {
      toolCategoryByVar.set(token, categoryName);
    }
  }
}

console.log(`[SEO Prerender] Found ${registeredToolVars.size} tools to prerender across 10 languages.`);

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractFaqsFromMarkdown(rawMd) {
  if (!rawMd) return [];
  const faqs = [];
  const regex = /###\s*(?:Q\d+:\s*)?([^\n\?]+\?)\s*\n([\s\S]*?)(?=(?:###|\n---|\n##|\Z))/g;
  let match;
  while ((match = regex.exec(rawMd)) !== null) {
    const q = match[1].trim();
    let a = match[2].trim();
    a = a.replace(/```[\s\S]*?```/g, '').replace(/<[^>]*>/g, '').replace(/[*_#`]/g, '').replace(/\s+/g, ' ').trim();
    if (q && a) {
      faqs.push({
        question: q,
        answer: a.slice(0, 450),
      });
    }
  }
  return faqs;
}

function getLocalizedToolArticleAndFaqs(toolSlug, locTitle, locDesc, lang = 'en') {
  if (lang === 'en') {
    const enMdPath = path.join(rootDir, 'src', 'content', 'tools', `${toolSlug}.md`);
    if (fs.existsSync(enMdPath)) {
      const rawMd = fs.readFileSync(enMdPath, 'utf8');
      return {
        articleHtml: renderArticle(rawMd),
        faqs: extractFaqsFromMarkdown(rawMd),
      };
    }
  }

  const langMdPath = path.join(rootDir, 'src', 'content', 'tools', lang, `${toolSlug}.md`);
  if (fs.existsSync(langMdPath)) {
    const rawMd = fs.readFileSync(langMdPath, 'utf8');
    return {
      articleHtml: renderArticle(rawMd),
      faqs: extractFaqsFromMarkdown(rawMd),
    };
  }

  const cleanTitle = escapeHtml(locTitle || toolSlug);
  const cleanDesc = escapeHtml(locDesc || 'Client-side online developer tool');

  const configs = {
    ar: {
      dir: 'rtl',
      h2: `دليل استخدام ومميزات ${cleanTitle}`,
      s1Title: '1. نبذة عن الأداة والغرض الهندسي',
      s1Text: `تم تطوير أداة <strong>${cleanTitle}</strong> ضمن منصة DevTol لتوفير حل هندسي سريع، دقيق، ومستقل للمطورين والمصممين ومسؤولي الأنظمة. تساعدك الأداة على إنجاز مهامك البرمجية والتحويلية دون الحاجة إلى تثبيت برمجيات إضافية أو استخدام خوادم خارجية قد تعرض بياناتك ومفاتيحك البرمجية لمخاطر الاعتراض والتسريب.`,
      s2Title: '2. معمارية الأمان والمعالجة المحلية بنسبة 100% (Zero-Server Architecture)',
      s2Text: `الفارق الجوهري بين DevTol والمنصات السحابية التقليدية هو مبدأ الأمان بالتعريف (Security by Design):`,
      s2Points: [
        '<strong>معالجة داخل المتصفح:</strong> تنفذ جميع العمليات الرياضية والتنسيقية داخل محرك الجافاسكريبت الخاص بجهازك مباشرة.',
        '<strong>انعدام التخزين السحابي:</strong> لا يتم حفظ نصوصك، ملفاتك، أو رموزك على أي قاعدة بيانات أو خادم وسيط.',
        '<strong>توافق صارم مع معايير الويب:</strong> تعتمد الأدوات على مواصفات قياسية معتمدة من W3C و IETF لضمان دقة النتائج بنسبة 100%.',
      ],
      s3Title: '3. خطوات الاستخدام السريع',
      s3Steps: [
        'ضع البيانات أو الملفات المطلوبة في صندوق الإدخال بالأعلى.',
        'حدد الخيارات أو المعاملات المناسبة لاحتياجات مشروعك البرمجي.',
        'تظهر النتيجة فورياً مع إمكانية نسخها للحافظة أو تنزيلها بضغطة زر واحدة.',
      ],
      faqTitle: `4. الأسئلة الشائعة حول ${cleanTitle}`,
      faqs: [
        {
          q: `هل استخدام أداة ${cleanTitle} آمن ومجاني على منصة DevTol؟`,
          a: `نعم، أداة ${cleanTitle} مجانية تماماً بنسبة 100% ولا تتطلب أي تسجيل أو اشتراك. تتم معالجة جميع البيانات محلياً داخل متصفحك دون رفع أي بيانات لخوادم خارجية.`,
        },
        {
          q: `كيف تضمن أداة ${cleanTitle} حماية خصوصية بياناتي وملفاتي؟`,
          a: `تعتمد المنصة معمارية المعالجة المحلية الصفرية (Zero-Server Architecture)، حيث تنفذ خوارزميات الأداة عبر تقنيات WebAssembly و Web Workers مباشرة داخل ذاكرة جهازك.`,
        },
        {
          q: `هل يمكنني استخدام أداة ${cleanTitle} بدون اتصال بالإنترنت؟`,
          a: `نعم، تدعم منصة DevTol تقنية تطبيقات الويب التقدمية (PWA)، وبمجرد فتح الأداة لأول مرة يمكنك تشغيلها بدون اتصال بالإنترنت في أي وقت.`,
        },
      ],
    },
    de: {
      dir: 'ltr',
      h2: `Anleitung und technische Spezifikationen für ${cleanTitle}`,
      s1Title: '1. Funktionsübersicht und technischer Zweck',
      s1Text: `Das Tool <strong>${cleanTitle}</strong> auf der DevTol-Plattform wurde entwickelt, um Softwareentwicklern, Designern und Systemadministratoren eine schnelle, hochpräzise und private Lösung zu bieten. Führen Sie Ihre Berechnungen und Transformationen direkt aus, ohne zusätzliche Software installieren oder vertrauliche Produktionsdaten an externe Server übertragen zu müssen.`,
      s2Title: '2. 100% Client-Side Architektur & Zero-Server Datenschutz',
      s2Text: `Der wesentliche Unterschied zwischen DevTol und herkömmlichen Cloud-Tools liegt im Prinzip "Security by Design":`,
      s2Points: [
        '<strong>Ausführung in der Browser-Sandbox:</strong> Alle Algorithmen laufen lokal über WebAssembly und die V8-Engine Ihres Geräts.',
        '<strong>Keine Cloud-Speicherung:</strong> Weder Tokens noch Passwörter oder Dateien werden auf externen Datenbanken gespeichert.',
        '<strong>Strikte Konformität:</strong> Entwickelt nach anerkannten IETF-, RFC- und W3C-Webstandards.',
      ],
      s3Title: '3. Schnellanleitung zur Verwendung',
      s3Steps: [
        'Geben Sie die Eingabedaten oder Dateien in das obige Formular ein.',
        'Passen Sie die Konfigurationsoptionen an Ihre Projektanforderungen an.',
        'Das Ergebnis wird sofort berechnet und steht zum Kopieren oder Download bereit.',
      ],
      faqTitle: `4. Häufig gestellte Fragen zu ${cleanTitle}`,
      faqs: [
        {
          q: `Ist die Nutzung von ${cleanTitle} auf DevTol sicher und kostenlos?`,
          a: `Ja, ${cleanTitle} ist zu 100% kostenlos und erfordert weder Registrierung noch Abonnement. Alle Daten werden rein lokal im Browser verarbeitet.`,
        },
        {
          q: `Wie schützt ${cleanTitle} die Vertraulichkeit meiner Daten?`,
          a: `Dank der Zero-Server-Architektur verlassen keine Daten Ihren lokalen Arbeitsspeicher; es gibt keinerlei Netzwerkübertragungen an Backend-Server.`,
        },
        {
          q: `Kann ${cleanTitle} auch offline verwendet werden?`,
          a: `Ja, DevTol ist eine Progressive Web App (PWA) und nach dem ersten Laden vollständig ohne aktive Internetverbindung nutzbar.`,
        },
      ],
    },
    es: {
      dir: 'ltr',
      h2: `Guía técnica y especificaciones de ${cleanTitle}`,
      s1Title: '1. Descripción general y propósito técnico',
      s1Text: `La herramienta <strong>${cleanTitle}</strong> en la plataforma DevTol fue desarrollada para ofrecer a desarrolladores, diseñadores y administradores de sistemas una solución rápida, precisa y confidencial. Realice conversiones y cálculos directamente en su navegador sin necesidad de instalar programas adicionales ni exponer datos en servidores externos.`,
      s2Title: '2. Arquitectura 100% del lado del cliente y privacidad Zero-Server',
      s2Text: `A diferencia de los servicios convencionales en la nube, DevTol opera bajo el estándar de seguridad por diseño (Security by Design):`,
      s2Points: [
        '<strong>Ejecución en sandbox local:</strong> Todas las operaciones se ejecutan en la memoria de su navegador mediante WebAssembly y JavaScript.',
        '<strong>Cero almacenamiento remoto:</strong> Sus contraseñas, tokens y archivos nunca se envían a bases de datos en la nube.',
        '<strong>Estándares oficiales:</strong> Cumplimiento estricto de las especificaciones RFC y W3C.',
      ],
      s3Title: '3. Pasos de uso rápido',
      s3Steps: [
        'Pegue los datos o cargue los archivos en el panel superior.',
        'Ajuste los parámetros según las especificaciones de su flujo de trabajo.',
        'El resultado se genera de forma instantánea para copiarlo al portapapeles o descargarlo.',
      ],
      faqTitle: `4. Preguntas frecuentes sobre ${cleanTitle}`,
      faqs: [
        {
          q: `¿Es seguro y gratuito usar ${cleanTitle} en DevTol?`,
          a: `Sí, ${cleanTitle} es 100% gratuito y no requiere registro ni suscripciones. Todo el procesamiento se realiza localmente en su dispositivo.`,
        },
        {
          q: `¿Cómo protege ${cleanTitle} la privacidad de mis archivos y datos?`,
          a: `Gracias a la arquitectura Zero-Server, ningún byte de información se transmite por internet ni se registra en servidores de terceros.`,
        },
        {
          q: `¿Puedo utilizar ${cleanTitle} sin conexión a internet?`,
          a: `Sí, DevTol funciona como una Progressive Web App (PWA) con soporte fuera de línea completo tras la carga inicial.`,
        },
      ],
    },
    fr: {
      dir: 'ltr',
      h2: `Guide d'utilisation et spécifications techniques de ${cleanTitle}`,
      s1Title: `1. Présentation et objectif technique`,
      s1Text: `L'outil <strong>${cleanTitle}</strong> sur la plateforme DevTol est conçu pour fournir aux développeurs, concepteurs et équipes d'ingénierie une solution rapide, précise et totalement confidentielle. Exécutez vos opérations techniques sans installer d'applications tierces ni transmettre vos données à des serveurs distants.`,
      s2Title: `2. Architecture 100% côté client et confidentialité Zero-Server`,
      s2Text: `Contrairement aux outils cloud classiques, DevTol applique le principe de sécurité dès la conception (Security by Design) :`,
      s2Points: [
        `<strong>Traitement local isolé :</strong> Tous les calculs s'effectuent directement dans le navigateur via WebAssembly et Web Workers.`,
        `<strong>Aucun stockage cloud :</strong> Vos jetons, clés secrètes et fichiers ne sont jamais enregistrés sur des serveurs distants.`,
        `<strong>Conformité stricte :</strong> Respect rigoureux des standards de l'IETF, du W3C et des spécifications RFC.`,
      ],
      s3Title: `3. Instructions d'utilisation rapide`,
      s3Steps: [
        `Insérez vos données ou fichiers dans le formulaire ci-dessus.`,
        `Sélectionnez les options adaptées aux exigences de votre projet.`,
        `Le résultat est généré instantanément, prêt à être copié ou téléchargé d'un simple clic.`,
      ],
      faqTitle: `4. Foire aux questions (FAQ) sur ${cleanTitle}`,
      faqs: [
        {
          q: `L'outil ${cleanTitle} est-il gratuit et sécurisé sur DevTol ?`,
          a: `Oui, ${cleanTitle} est 100% gratuit, sans inscription ni abonnement. Tous les traitements s'effectuent exclusivement en local dans votre navigateur.`,
        },
        {
          q: `Comment ${cleanTitle} protège-t-il mes données sensibles ?`,
          a: `Grâce à notre architecture Zero-Server, aucune donnée n'est envoyée sur le réseau ni consignée dans des bases de données distantes.`,
        },
        {
          q: `Est-il possible d'utiliser ${cleanTitle} hors ligne ?`,
          a: `Oui, DevTol est une Progressive Web App (PWA) parfaitement fonctionnelle sans connexion Internet après le premier chargement.`,
        },
      ],
    },
    pt: {
      dir: 'ltr',
      h2: `Guia de utilização e especificações técnicas de ${cleanTitle}`,
      s1Title: '1. Visão geral e objetivo técnico',
      s1Text: `A ferramenta <strong>${cleanTitle}</strong> na plataforma DevTol foi criada para oferecer aos desenvolvedores, designers e engenheiros de software uma solução rápida, exata e segura. Processe conversões e análises diretamente no navegador sem enviar credenciais para a nuvem.`,
      s2Title: '2. Arquitetura 100% do lado do cliente e privacidade Zero-Server',
      s2Text: `Diferente de serviços convencionais na nuvem, o DevTol baseia-se no princípio de segurança por design (Security by Design):`,
      s2Points: [
        '<strong>Execução local no navegador :</strong> Todas as operações ocorrem na memória do dispositivo via WebAssembly e Web Workers.',
        '<strong>Zero armazenamento remoto :</strong> Suas chaves, tokens e documentos nunca são salvos em servidores externos.',
        '<strong>Padrões de engenharia :</strong> Conformidade estrita com as especificações oficiais IETF e W3C.',
      ],
      s3Title: '3. Passo a passo para utilização',
      s3Steps: [
        'Insira os dados ou arquivos no campo acima.',
        'Ajuste as opções conforme a necessidade do seu projeto.',
        'Obtenha o resultado instantaneamente para copiar ou baixar com um clique.',
      ],
      faqTitle: `4. Perguntas frequentes sobre ${cleanTitle}`,
      faqs: [
        {
          q: `O uso de ${cleanTitle} é gratuito e seguro no DevTol?`,
          a: `Sim, ${cleanTitle} é 100% gratuito e não exige cadastro. Todo o processamento ocorre localmente no seu navegador.`,
        },
        {
          q: `Como o ${cleanTitle} garante a segurança dos meus dados?`,
          a: `Com a arquitetura Zero-Server, nenhum dado é transmitido pela rede ou gravado em servidores externos.`,
        },
        {
          q: `Posso usar o ${cleanTitle} sem conexão à internet?`,
          a: `Sim, o DevTol funciona como uma PWA e opera normalmente offline após o carregamento inicial.`,
        },
      ],
    },
    no: {
      dir: 'ltr',
      h2: `Brukerveiledning og tekniske spesifikasjoner for ${cleanTitle}`,
      s1Title: '1. Oversikt og teknisk formål',
      s1Text: `Verktøyet <strong>${cleanTitle}</strong> på DevTol-plattformen er utviklet for å gi programvareutviklere og designere en rask, presis og sikker løsning. Utfør beregninger og konverteringer direkte uten å laste opp sensitive produksjonsdata til eksterne skyservere.`,
      s2Title: '2. 100% klientsidearkitektur og Zero-Server personvern',
      s2Text: `Forskjellen mellom DevTol og tradisjonelle skytjenester er sikkerhet ved design (Security by Design):`,
      s2Points: [
        '<strong>Kjøring i nettleser-sandkasse :</strong> Alt utføres lokalt på enheten via WebAssembly og Web Workers.',
        '<strong>Ingen skylagring :</strong> Passord, tokens og filer lagres aldri på eksterne databaser.',
        '<strong>Bransjestandarder :</strong> Streng overholdelse av IETF- og W3C-spesifikasjoner.',
      ],
      s3Title: '3. Hurtigveiledning for bruk',
      s3Steps: [
        'Lim inn inndata eller last opp fil i feltet over.',
        'Tilpass innstillingene etter dine prosjektbehov.',
        'Resultatet genereres umiddelbart og kan kopieres eller lastes ned med ett klikk.',
      ],
      faqTitle: `4. Ofte stilte spørsmål om ${cleanTitle}`,
      faqs: [
        {
          q: `Er det trygt og gratis å bruke ${cleanTitle} på DevTol?`,
          a: `Ja, ${cleanTitle} er 100% gratis og krever ingen registrering. All databehandling skjer lokalt i nettleseren.`,
        },
        {
          q: `Hvordan beskytter ${cleanTitle} personvernet mitt?`,
          a: `Med Zero-Server-arkitekturen blir ingen data overført over nettverket eller lagret på eksterne servere.`,
        },
        {
          q: `Kan jeg bruke ${cleanTitle} uten internettforbindelse?`,
          a: `Ja, DevTol støtter PWA og fungerer i frakoblet modus etter første innlasting.`,
        },
      ],
    },
    uk: {
      dir: 'ltr',
      h2: `Посібник користувача та технічні характеристики ${cleanTitle}`,
      s1Title: '1. Огляд інструмента та технічне призначення',
      s1Text: `Інструмент <strong>${cleanTitle}</strong> на платформі DevTol розроблено для швидкого, точного та конфіденційного виконання завдань розробників і системних адміністраторів без потреби встановлювати сторонні програми або передавати конфіденційні дані на зовнішні сервери.`,
      s2Title: '2. Архітектура 100% на стороні клієнта та безпека Zero-Server',
      s2Text: `Головна відмінність між DevTol і звичайними хмарними сервісами — це безпека на рівні архітектури (Security by Design):`,
      s2Points: [
        '<strong>Виконання в пісочниці браузера :</strong> Усі операції виконуються локально на пристрої через WebAssembly.',
        '<strong>Відсутність хмарного сховища :</strong> Паролі, токени та файли ніколи не зберігаються на сторонніх серверах.',
        '<strong>Відповідність стандартам :</strong> Суворе дотримання офіційних специфікацій RFC та W3C.',
      ],
      s3Title: '3. Швидкі інструкції з використання',
      s3Steps: [
        'Введіть дані або завантажте файл у поле вище.',
        'Виберіть необхідні параметри для вашого проекту.',
        'Результат обчислюється миттєво і готовий до копіювання чи завантаження в один клік.',
      ],
      faqTitle: `4. Поширені запитання про ${cleanTitle}`,
      faqs: [
        {
          q: `Чи безпечно і безкоштовно використовувати ${cleanTitle} на DevTol?`,
          a: `Так, ${cleanTitle} на 100% безкоштовний і не вимагає реєстрації. Усі обчислення виконуються локально у вашому браузері.`,
        },
        {
          q: `Як ${cleanTitle} захищає конфіденційність моїх даних?`,
          a: `Завдяки архітектурі Zero-Server жоден байт даних не передається через інтернет і не зберігається на сторонніх серверах.`,
        },
        {
          q: `Чи працює ${cleanTitle} без підключення до інтернету?`,
          a: `Так, DevTol підтримує PWA і може працювати в автономному режимі після першого завантаження.`,
        },
      ],
    },
    vi: {
      dir: 'ltr',
      h2: `Hướng dẫn sử dụng và thông số kỹ thuật của ${cleanTitle}`,
      s1Title: '1. Tổng quan và mục đích kỹ thuật',
      s1Text: `Công cụ <strong>${cleanTitle}</strong> trên nền tảng DevTol được phát triển nhằm cung cấp cho các lập trình viên và kỹ sư giải pháp xử lý dữ liệu nhanh chóng, chính xác và bảo mật tối đa. Hoàn thành các tác vụ chuyển đổi mà không cần tải lên bất kỳ máy chủ nào.`,
      s2Title: '2. Kiến trúc 100% phía máy khách & Bảo mật Zero-Server',
      s2Text: `Sự khác biệt cốt lõi giữa DevTol và các dịch vụ đám mây là tiêu chuẩn an toàn ngay từ thiết kế (Security by Design):`,
      s2Points: [
        '<strong>Thực thi trong hộp cát cục bộ :</strong> Mọi tác vụ chạy trực tiếp trong trình duyệt bằng WebAssembly và Web Workers.',
        '<strong>Không lưu trữ đám mây :</strong> Khóa bí mật, token và tài liệu của bạn không bao giờ lưu trên máy chủ bên ngoài.',
        '<strong>Tiêu chuẩn quốc tế :</strong> Tuân thủ nghiêm ngặt các tiêu chuẩn IETF, RFC và W3C.',
      ],
      s3Title: '3. Hướng dẫn sử dụng nhanh',
      s3Steps: [
        'Dán dữ liệu hoặc tải tệp lên khung nhập liệu phía trên.',
        'Tùy chỉnh các tham số theo yêu cầu dự án.',
        'Kết quả được tạo tức thì, sẵn sàng sao chép hoặc tải về một chạm.',
      ],
      faqTitle: `4. Câu hỏi thường gặp về ${cleanTitle}`,
      faqs: [
        {
          q: `Sử dụng ${cleanTitle} trên DevTol có miễn phí và an toàn không?`,
          a: `Có, ${cleanTitle} hoàn toàn miễn phí 100% và không yêu cầu đăng ký. Mọi tác vụ được xử lý hoàn toàn cục bộ trên máy bạn.`,
        },
        {
          q: `Công cụ ${cleanTitle} bảo vệ quyền riêng tư dữ liệu như thế nào?`,
          a: `Nhờ kiến trúc Zero-Server, không có dữ liệu nào được truyền qua mạng hay lưu trữ trên máy chủ bên ngoài.`,
        },
        {
          q: `Tôi có thể sử dụng ${cleanTitle} khi không có mạng không?`,
          a: `Có, DevTol hỗ trợ PWA và hoạt động ngoại tuyến mượt mà sau lần truy cập đầu tiên.`,
        },
      ],
    },
    zh: {
      dir: 'ltr',
      h2: `${cleanTitle} 使用指南与技术规范`,
      s1Title: '1. 工具概述与工程目标',
      s1Text: `DevTol 平台上的 <strong>${cleanTitle}</strong> 工具专为开发者、设计师和系统工程师量身打造，提供快速、精准且极具隐私保护的技术解决方案。无需安装额外软件或将敏感代码与秘钥上传至外部云服务器即可直接完成操作。`,
      s2Title: '2. 100% 客户端本地计算与 Zero-Server 架构',
      s2Text: `DevTol 与传统云端工具的核心差异在于“原生安全设计”（Security by Design）：`,
      s2Points: [
        '<strong>本地沙箱独立运行 :</strong> 所有计算完全依托本地设备的 WebAssembly 和 V8 引擎执行。',
        '<strong>零云端数据留存 :</strong> 任何凭证、密钥与文件绝不保存到外部数据库或服务器。',
        '<strong>行业技术标准 :</strong> 严格遵循 IETF、W3C 和 RFC 官方规范。',
      ],
      s3Title: '3. 快速上手操作流程',
      s3Steps: [
        '在上方的输入框中粘贴待处理数据或上传源文件。',
        '根据项目规范调整参数与格式选项。',
        '处理结果实时生成，支持一键快速复制或下载保存。',
      ],
      faqTitle: `4. 常见问题解答 (${cleanTitle})`,
      faqs: [
        {
          q: `在 DevTol 上使用 ${cleanTitle} 是否完全免费且安全？`,
          a: `是的，${cleanTitle} 100% 永久免费，无需注册或付费订阅。所有数据转换与计算全部在本地浏览器内存中完成。`,
        },
        {
          q: `${cleanTitle} 如何保障我的数据与代码隐私？`,
          a: `得益于 Zero-Server 零服务器架构，任何文件与字符都不会通过网络向外发送，也不存在第三方数据记录风险。`,
        },
        {
          q: `是否可以在无网络（离线）状态下使用 ${cleanTitle}？`,
          a: `完全可以。DevTol 支持渐进式 Web 应用 (PWA) 技术，首次加载后即可在离线环境下正常运行。`,
        },
      ],
    },
  };

  const c = configs[lang] || configs.de;
  const isRtl = c.dir === 'rtl';

  const schemaFaqs = c.faqs.map(item => ({
    question: item.q,
    answer: item.a,
  }));

  const articleHtml = `
    <article class="localized-tool-guide" style="line-height: 1.85; color: #334155; text-align: ${isRtl ? 'right' : 'left'}; direction: ${c.dir};">
      <header style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0;">
        <h2 style="font-size: 1.6rem; font-weight: 800; color: #0f172a; margin-bottom: 8px;">${c.h2}</h2>
        <p style="color: #64748b; font-size: 1rem;">${cleanDesc}</p>
      </header>

      <section style="margin-bottom: 28px;">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 10px;">${c.s1Title}</h3>
        <p>${c.s1Text}</p>
      </section>

      <section style="margin-bottom: 28px;">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 10px;">${c.s2Title}</h3>
        <p>${c.s2Text}</p>
        <ul style="${isRtl ? 'padding-right: 20px;' : 'padding-left: 20px;'} margin-top: 8px;">
          ${c.s2Points.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </section>

      <section style="margin-bottom: 28px;">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 10px;">${c.s3Title}</h3>
        <ol style="${isRtl ? 'padding-right: 20px;' : 'padding-left: 20px;'} margin-top: 8px;">
          ${c.s3Steps.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </section>

      <section style="margin-bottom: 24px;">
        <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin-bottom: 12px;">${c.faqTitle}</h3>
        ${c.faqs.map(f => `
          <div style="margin-bottom: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 18px;">
            <strong style="display: block; font-size: 1.05rem; color: #0f172a; margin-bottom: 6px;">${escapeHtml(f.q)}</strong>
            <p style="margin: 0; font-size: 0.95rem; color: #475569;">${escapeHtml(f.a)}</p>
          </div>
        `).join('')}
      </section>
    </article>
  `;

  return { articleHtml, faqs: schemaFaqs };
}

function generatePrerenderedHtml({
  pathSlug,
  title,
  description,
  keywords,
  articleHtml,
  category,
  faqs = [],
  relatedTools = [],
  descriptionIsFinal = false,
  lang = 'en',
}) {
  const securityUnavailable = ['pdf-protect', 'pdf-redact'].includes(pathSlug);
  if (securityUnavailable) {
    title = lang === 'ar' ? 'أداة PDF غير متاحة' : 'PDF security tool unavailable';
    description = lang === 'ar'
      ? 'الأداة متوقفة. الملفات السابقة لم تكن مشفرة أو منقحة. رفع الملفات وتنزيلها معطلان لحماية بياناتك.'
      : 'Unavailable. Previously generated files were not encrypted or redacted. Uploads and downloads are disabled.';
    articleHtml = '';
    faqs = [];
    relatedTools = [];
    category = 'InformationPage';
  }
  if (pathSlug === 'pdf-editor') {
    // Honest description: the editor does visual overlays only — the registry
    // description claims secure redaction, which the tool cannot do. Keep the
    // guide and FAQs rendering; only the description is overridden.
    description = lang === 'ar'
      ? 'محرر بتغطية مرئية فقط. النص الأصلي يظل قابلًا للبحث والنسخ والاستخراج. لا يصلح لحذف المعلومات الحساسة أو تنقيحها بأمان.'
      : 'Visual PDF editor. Original text remains searchable, copyable and extractable. Not for secure redaction or permanent text removal.';
  }
  const isEn = lang === 'en';
  const canonicalUrl = isEn ? `${BASE_URL}/${pathSlug}` : `${BASE_URL}/${lang}/${pathSlug}`;

  // Localized title & description formatting, clamped to SERP limits
  const fullTitle = buildTitle(title, isEn ? 'en' : lang);
  const fullDesc = descriptionIsFinal
    ? clampText(description, DESC_MAX)
    : buildDescription(description, isEn ? 'en' : lang);

  // Generate complete bidirectional hreflang tags
  const hreflangTags = [
    `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/${pathSlug}" />`,
    `<link rel="alternate" hreflang="en" href="${BASE_URL}/${pathSlug}" />`,
    ...supportedLangs.map(l => `<link rel="alternate" hreflang="${l}" href="${BASE_URL}/${l}/${pathSlug}" />`),
  ].join('\n    ');

  const isLegalOrEditorial = category === 'InformationPage' || ['about', 'privacy-policy', 'terms-of-service', 'contact', 'disclaimer', 'guides', 'deals', 'pdf-tools'].includes(pathSlug);

  const mainEntityNode = isLegalOrEditorial
    ? {
        '@type': pathSlug === 'about' ? 'AboutPage' : pathSlug === 'contact' ? 'ContactPage' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        'url': canonicalUrl,
        'name': `${title} — DevTol`,
        'description': fullDesc,
        'inLanguage': lang,
        'isPartOf': {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          'name': 'DevTol',
          'url': `${BASE_URL}/`,
        },
      }
    : {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#webapp`,
        'url': canonicalUrl,
        'name': `${title} Online`,
        'applicationCategory': 'DeveloperApplication',
        'operatingSystem': 'All',
        'browserRequirements': 'Requires JavaScript. Requires HTML5.',
        'isAccessibleForFree': true,
        'featureList': [
          '100% Client-Side Local Browser Execution',
          'Zero Server Data Transmission or Logging',
          'Offline-Capable Progressive Web App (PWA)',
        ],
        'description': fullDesc,
        'inLanguage': lang,
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
        },
      };

  const graphNodes = [
    mainEntityNode,
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': isEn ? 'Home' : (allLocales[lang]?.home?.home || 'Home'),
          'item': isEn ? BASE_URL : `${BASE_URL}/${lang}`,
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': title,
          'item': canonicalUrl,
        },
      ],
    },
  ];

  if (faqs && faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      'mainEntity': faqs.map(item => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer,
        },
      })),
    });
  }

  const schemaJson = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  });

  let html = baseHtmlTemplate;
  if (securityUnavailable) {
    html = html.replace(/<meta\b[^>]*name=["'](?:robots|googlebot)["'][^>]*>/gi, '');
    html = html.replace('</head>', '<meta name="robots" content="noindex, nofollow" /></head>');
  }

  // Replace <html lang="...">
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ' dir="ltr"'}`);

  // Replace <title>
  html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);

  // Replace meta name="description"
  html = html.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeHtml(fullDesc)}" />`);
  html = html.replace(/<meta\s+itemprop="description"\s+content=".*?"\s*\/?>/i, `<meta itemprop="description" content="${escapeHtml(fullDesc)}" />`);
  html = html.replace(/<meta\s+itemprop="name"\s+content=".*?"\s*\/?>/i, `<meta itemprop="name" content="${escapeHtml(fullTitle)}" />`);

  // Replace Canonical
  html = html.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);

  // Replace OpenGraph
  html = html.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(fullDesc)}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(
    /<meta\s+property="og:locale"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:locale" content="${OG_LOCALES[isEn ? 'en' : lang] || 'en_US'}" />`,
  );

  // Replace Twitter
  html = html.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(fullDesc)}" />`);

  // Inject hreflangs & dynamic tool JSON-LD schema into head
  // Prerendered math needs the KaTeX stylesheet: the SPA loads it lazily at
  // runtime, but the static HTML is served before any JS runs.
  const katexLink = (katexCssHref && articleHtml && articleHtml.includes('katex'))
    ? `\n    <!-- KaTeX stylesheet (article contains rendered math) -->\n    <link rel="stylesheet" href="${katexCssHref}" />`
    : '';
  const headInjection = `\n    <!-- International Hreflang Network -->\n    ${hreflangTags}${katexLink}\n    <!-- Dynamic Tool Schema.org Structured Data -->\n    <script type="application/ld+json">\n    ${schemaJson.replace(/<\/script/gi, '<\\/script')}\n    </script>\n  </head>`;
  html = html.replace('</head>', headInjection);

  // Related tools navigation for internal link graph & topic clusters
  const relatedHeading = lang === 'ar' ? 'أدوات مطورين ومصممين ذات صلة' : 'Related Online Developer Tools';
  const relatedHtml = (relatedTools && relatedTools.length > 0) ? `
    <nav class="related-tools" style="margin-top: 48px; padding-top: 32px; border-top: 2px solid #e2e8f0;">
      <h3 style="font-size: 1.25rem; font-weight: 700; color: #0f172a; margin: 0 0 16px 0;">${escapeHtml(relatedHeading)}</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px;">
        ${relatedTools.map(rt => `
          <a href="/${rt.slug}" style="display: block; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; text-decoration: none; color: #0f172a;">
            <strong style="display: block; font-size: 0.875rem; color: #059669;">${escapeHtml(rt.title)}</strong>
            <span style="display: block; font-size: 0.75rem; color: #64748b; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(rt.description)}</span>
          </a>
        `).join('')}
      </div>
    </nav>
  ` : '';

  // Inject rich semantic content inside <div id="app"></div>
  const preRenderedContent = `
    <div id="app">
      <main class="seo-prerender-container" style="max-width: 900px; margin: 0 auto; padding: 40px 20px; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
        <header style="margin-bottom: 24px; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px;">
          <h1 style="font-size: 2.25rem; font-weight: 800; color: #0f172a; margin: 0 0 8px 0;">${escapeHtml(title)}</h1>
          <p style="font-size: 1.125rem; color: #475569; margin: 0; line-height: 1.5;">${escapeHtml(description)}</p>
        </header>
        ${articleHtml ? `<section class="tool-guide" style="margin-top: 24px; line-height: 1.7;">${articleHtml}</section>` : ''}
        ${relatedHtml}
      </main>
    </div>`;

  html = html.replace(/<div id="app">[\s\S]*?<\/div>/i, preRenderedContent.trim());

  return html;
}

const toolsList = [];

for (const varName of registeredToolVars) {
  const relImport = importedModules.get(varName);
  let toolFilePath = path.join(rootDir, 'src', 'tools', relImport.replace('./', ''), 'index.ts');
  if (!fs.existsSync(toolFilePath)) {
    toolFilePath = path.join(rootDir, 'src', 'tools', `${relImport.replace('./', '')}.ts`);
  }

  if (fs.existsSync(toolFilePath)) {
    const fileContent = fs.readFileSync(toolFilePath, 'utf8');
    const pathMatch = fileContent.match(/path:\s*['"]([^'"]+)['"]/);
    if (!pathMatch) continue;

    const rawPath = pathMatch[1].replace(/^\//, '');
    const toolSlug = rawPath;

    const localeEntry = (enLocale.tools && enLocale.tools[toolSlug]) || {};
    let title = localeEntry.title;
    let description = localeEntry.description;

    const literalNameMatch = fileContent.match(/name:\s*['"]([^'"]+)['"]/);
    if (!title && literalNameMatch) {
      title = literalNameMatch[1];
    }

    const literalDescMatch = fileContent.match(/description:\s*['"]([^'"]+)['"]/);
    if (!description && literalDescMatch) {
      description = literalDescMatch[1];
    }

    if (!title) {
      title = toolSlug
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    }
    if (!description) {
      description = `Free online ${title} utility. Fast, client-side, and private.`;
    }

    const keywordsMatch = fileContent.match(/keywords:\s*\[([\s\S]*?)\]/);
    let keywords = [];
    if (keywordsMatch) {
      keywords = keywordsMatch[1]
        .split(',')
        .map(k => k.replace(/['"\s]/g, ''))
        .filter(Boolean);
    }

    const articlePath = path.join(rootDir, 'src', 'content', 'tools', `${toolSlug}.md`);
    let articleHtml = '';
    let faqs = [];
    if (fs.existsSync(articlePath)) {
      const rawMd = fs.readFileSync(articlePath, 'utf8');
      articleHtml = renderArticle(rawMd);
      faqs = extractFaqsFromMarkdown(rawMd);
    }

    toolsList.push({
      slug: toolSlug,
      title,
      description,
      keywords,
      articleHtml,
      faqs,
      category: toolCategoryByVar.get(varName) || '',
    });
  }
}

let generatedCount = 0;
const totalTools = toolsList.length;

// Same-category index (registry order) and slug lookup, for related tools.
const toolBySlug = new Map(toolsList.map(t => [t.slug, t]));
const slugsByCategory = new Map();
for (const tool of toolsList) {
  if (!tool.category) continue;
  if (!slugsByCategory.has(tool.category)) slugsByCategory.set(tool.category, []);
  slugsByCategory.get(tool.category).push(tool.slug);
}

// 1. Prerender all tools across all 10 languages
for (let i = 0; i < totalTools; i++) {
  const tool = toolsList[i];
  // Same-category related tools (up to 4, registry order, excluding self).
  // Small categories (Data, AI Tools, Math, Measurement, Finance) have only
  // 1-2 same-category neighbours, so those pages show fewer related links
  // rather than unrelated ones. PDF tools also link the /pdf-tools hub.
  const sameCategorySlugs = (slugsByCategory.get(tool.category) || [])
    .filter(slug => slug !== tool.slug)
    .slice(0, 4);
  const relatedTools = sameCategorySlugs
    .map(slug => toolBySlug.get(slug))
    .filter(Boolean)
    .map(t => ({ slug: t.slug, title: t.title, description: t.description }));
  if (tool.category === 'PDF Tools') {
    relatedTools.push({
      slug: 'pdf-tools',
      title: 'Free PDF Tools Online',
      description: 'Compress, merge, split, convert, and edit PDF documents locally in your browser. Zero file uploads, unlimited tasks, total privacy.',
    });
  }
  // Task-sized scenario pages (compress to 100 KB, split by range, ...) used to
  // be reachable only by URL, which is why ordinary crawling never found them.
  for (const childPath of scenarioChildrenByParent.get(tool.slug) || []) {
    relatedTools.push({
      slug: childPath,
      title: SUBTOOL_SCENARIOS[childPath].label,
      description: SUBTOOL_CARD_BLURB[childPath],
    });
  }

  // 1A. English (Default)
  const enHtml = generatePrerenderedHtml({
    pathSlug: tool.slug,
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    articleHtml: tool.articleHtml,
    category: 'DeveloperApplication',
    faqs: tool.faqs,
    relatedTools,
    lang: 'en',
  });

  const targetDirEn = path.join(distDir, tool.slug);
  if (!fs.existsSync(targetDirEn)) {
    fs.mkdirSync(targetDirEn, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDirEn, 'index.html'), enHtml, 'utf8');
  generatedCount++;

  // 1B. Localized pages for all supported languages
  for (const lang of supportedLangs) {
    const locDict = allLocales[lang]?.tools?.[tool.slug] || {};
    const locTitle = locDict.title || tool.title;
    const locDesc = locDict.description || tool.description;

    const locData = getLocalizedToolArticleAndFaqs(tool.slug, locTitle, locDesc, lang);

    const localizedHtml = generatePrerenderedHtml({
      pathSlug: tool.slug,
      title: locTitle,
      description: locDesc,
      keywords: tool.keywords,
      articleHtml: locData.articleHtml,
      category: 'DeveloperApplication',
      faqs: locData.faqs,
      relatedTools: relatedTools.map(rt => {
        const rtDict = allLocales[lang]?.tools?.[rt.slug] || {};
        // Scenario children are keyed by path slug under `pages:`, not `tools:`.
        const pageDict = allLocales[lang]?.pages?.[rt.slug] || {};
        return {
          slug: `${lang}/${rt.slug}`,
          title: pageDict.title || rtDict.title || rt.title,
          description: pageDict.description || rtDict.description || rt.description,
        };
      }),
      lang,
    });

    const targetDirLang = path.join(distDir, lang, tool.slug);
    if (!fs.existsSync(targetDirLang)) {
      fs.mkdirSync(targetDirLang, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDirLang, 'index.html'), localizedHtml, 'utf8');
    generatedCount++;
  }
}

// 2. Prerender localized homepages (dist/ar/index.html, dist/de/index.html, etc.)
for (const lang of supportedLangs) {
  const homeTargetDir = path.join(distDir, lang);
  if (!fs.existsSync(homeTargetDir)) {
    fs.mkdirSync(homeTargetDir, { recursive: true });
  }

  const locHome = allLocales[lang]?.home || {};
  const HOME_SEO = {
    ar: {
      title: 'DevTol — أدوات PDF مجانية وخاصة وأدوات المطورين (محلي 100%)',
      desc: 'أدوات PDF خاصة ومجانية — تعديل وOCR مع دعم كامل للعربية، إلى جانب الدمج والتقسيم والضغط — ضمن 122 أداة للمطورين تعمل داخل متصفحك.',
    },
    de: { title: 'DevTol — Kostenlose Online-Tools für Entwickler', desc: 'Kostenlose, sichere Entwicklertools, die 100% im Browser laufen – ohne Uploads.' },
    es: { title: 'DevTol — Herramientas online gratis para desarrolladores', desc: 'Herramientas de desarrollador gratis y seguras que se ejecutan 100% en el navegador.' },
    fr: { title: 'DevTol — Outils en ligne gratuits pour développeurs', desc: 'Outils développeur gratuits et sécurisés, exécutés 100% dans le navigateur.' },
    no: { title: 'DevTol — Gratis online-verktøy for utviklere', desc: 'Gratis og trygge utviklerverktøy som kjører 100% i nettleseren.' },
    pt: { title: 'DevTol — Ferramentas online grátis para desenvolvedores', desc: 'Ferramentas de desenvolvedor grátis e seguras, executadas 100% no navegador.' },
    uk: { title: 'DevTol — Безкоштовні онлайн-інструменти для розробників', desc: 'Безкоштовні інструменти розробника, що працюють 100% у браузері.' },
    vi: { title: 'DevTol — Công cụ trực tuyến miễn phí cho lập trình viên', desc: 'Công cụ lập trình miễn phí, an toàn, chạy 100% trong trình duyệt.' },
    zh: { title: 'DevTol — 免费在线开发者工具', desc: '免费、安全的开发者工具，100% 在浏览器本地运行。' },
  };
  let homeTitle = HOME_SEO[lang]?.title || 'DevTol — Free Online Developer Tools Suite';
  let homeDesc = HOME_SEO[lang]?.desc
    || locHome.subtitle
    || 'Handy online tools for developers and IT workers. 100% client-side, secure and free.';
  homeTitle = fitTitle(homeTitle, 62);
  homeDesc = clampText(homeDesc, DESC_MAX);

  const homeHreflangs = [
    `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`,
    `<link rel="alternate" hreflang="en" href="${BASE_URL}/" />`,
    ...supportedLangs.map(l => `<link rel="alternate" hreflang="${l}" href="${BASE_URL}/${l}" />`),
  ].join('\n    ');

  let homeHtml = baseHtmlTemplate;
  homeHtml = homeHtml.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ' dir="ltr"'}`);
  homeHtml = homeHtml.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(homeTitle)}</title>`);
  homeHtml = homeHtml.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeHtml(homeDesc)}" />`);
  homeHtml = homeHtml.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${BASE_URL}/${lang}" />`);
  homeHtml = homeHtml.replace(/<meta\s+property="og:locale"\s+content=".*?"\s*\/?>/i, `<meta property="og:locale" content="${OG_LOCALES[lang] || 'en_US'}" />`);
  homeHtml = homeHtml.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(homeTitle)}" />`);
  homeHtml = homeHtml.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(homeDesc)}" />`);
  homeHtml = homeHtml.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${BASE_URL}/${lang}" />`);
  homeHtml = homeHtml.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(homeTitle)}" />`);
  homeHtml = homeHtml.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(homeDesc)}" />`);
  homeHtml = homeHtml.replace('</head>', `\n    <!-- International Hreflangs -->\n    ${homeHreflangs}\n  </head>`);

  const homePrerenderBody = getHomePrerenderContent(lang, toolsList, allLocales[lang]?.home, allLocales[lang]?.tools);
  homeHtml = homeHtml.replace(/<div id="app">[\s\S]*?<\/div>/i, homePrerenderBody.trim());

  fs.writeFileSync(path.join(homeTargetDir, 'index.html'), homeHtml, 'utf8');
  generatedCount++;
}

// 3. Update root dist/index.html with home hreflangs & rich prerendered home content
const rootHomeHreflangs = [
  `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />`,
  `<link rel="alternate" hreflang="en" href="${BASE_URL}/" />`,
  ...supportedLangs.map(l => `<link rel="alternate" hreflang="${l}" href="${BASE_URL}/${l}" />`),
].join('\n    ');

let rootHomeHtml = baseHtmlTemplate;
const homeSchemaJson = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      'url': `${BASE_URL}/`,
      'name': 'DevTol',
      'description': 'Free private PDF tools and 122 client-side developer tools — files never leave your browser.',
      'inLanguage': 'en',
    },
    {
      '@type': 'WebApplication',
      '@id': `${BASE_URL}/#webapp`,
      'name': 'DevTol Suite',
      'url': `${BASE_URL}/`,
      'applicationCategory': 'DeveloperApplication',
      'operatingSystem': 'All',
      'browserRequirements': 'Requires JavaScript. Requires HTML5.',
      'isAccessibleForFree': true,
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD',
      },
    },
  ],
});
if (!rootHomeHtml.includes('hreflang="x-default"')) {
  rootHomeHtml = rootHomeHtml.replace('</head>', `\n    <!-- International Hreflangs -->\n    ${rootHomeHreflangs}\n    <!-- Homepage Schema.org Structured Data -->\n    <script type="application/ld+json">\n    ${homeSchemaJson}\n    </script>\n  </head>`);
}
const enHomePrerenderBody = getHomePrerenderContent('en', toolsList);
rootHomeHtml = rootHomeHtml.replace(/<div id="app">[\s\S]*?<\/div>/i, enHomePrerenderBody.trim());
fs.writeFileSync(templateIndexPath, rootHomeHtml, 'utf8');

// 4. Prerender Editorial & Legal pages (English default)
const legalPages = [
  {
    slug: 'guides',
    title: 'Developer Engineering Guides & Technical Architecture',
    description: 'In-depth engineering guides: JWT security, zero-knowledge privacy, WebP compression, and SQL formatting standards.',
    titleAr: 'أدلة المطورين الهندسية والمعمارية البرمجية',
    descAr: 'أدلة تقنية وهندسية معمقة للمطورين: أمان JWT، الحوسبة المحلية صفر-معرفة، خوارزميات ضغط WebP، ومعايير تنسيق SQL.',
  },
  {
    slug: 'deals',
    title: 'Developer Tools Deals — Cloud Credits & Perks',
    description: 'Developer credits, cloud vouchers, and productivity perks for engineering teams.',
    titleAr: 'عروض المطورين وأرصدة السحابة والمكافآت البرمجية',
    descAr: 'أرصدة سحابية وقسائم بنية تحتية مجانية للمطورين والفرق الهندسية.',
  },
  {
    slug: 'pdf-tools',
    title: 'Free PDF Tools Online — 100% Client-Side & Private',
    description: 'Compress, merge, split, convert, and edit PDFs locally with pdf tools free. Zero uploads, unlimited tasks, total privacy.',
    titleAr: 'أدوات PDF المجانية أونلاين — حوسبة محلية آمنة 100%',
    descAr: 'ضغط، دمج، تقسيم، تحويل، وتعديل ملفات PDF محلياً داخل متصفحك دون رفع أي ملفات للسيرفر، مجاناً وبلا قيود.',
  },
  {
    slug: 'about',
    title: 'About Us & Editorial Standards',
    description: 'Learn about the engineering team, mission, privacy-first client-side architecture, and E-E-A-T editorial standards behind DevTol.',
    titleAr: 'من نحن ومعايير النشر التحريرية',
    descAr: 'تعرف على الفريق الهندسي ورسالة منصة DevTol ومعايير الحوسبة المحلية الآمنة E-E-A-T.',
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy & Local Data Processing',
    description: 'Read the privacy policy of DevTol. 100% client-side computing guarantees zero transmission or logging of user data.',
    titleAr: 'سياسة الخصوصية والمعالجة المحلية للبيانات',
    descAr: 'سياسة خصوصية DevTol. الحوسبة من جانب العميل بنسبة 100% تضمن عدم تخزين أو نقل أي بيانات.',
  },
  {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    description: 'Terms of service and acceptable usage guidelines for DevTol open-source developer utilities.',
    titleAr: 'شروط الخدمة والاستخدام',
    descAr: 'شروط استخدام أدوات DevTol البرمجية والمفتوحة المصدر.',
  },
  {
    slug: 'contact',
    title: 'Contact Us & Technical Support',
    description: 'Get in touch with DevTol team for feature suggestions, tool contributions, or technical bug reports.',
    titleAr: 'اتصل بنا والدعم الفني',
    descAr: 'تواصل مع فريق DevTol لاقتراح أدوات جديدة أو الإبلاغ عن مشاكل تقنية.',
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer & RFC Compliance',
    description: 'Disclaimer regarding algorithmic calculations, cryptography tools, and developer utilities on DevTol.',
    titleAr: 'إخلاء المسؤولية والمعايير التقنية',
    descAr: 'إخلاء المسؤولية القانونية والتقنية بشأن أدوات الحساب والتشفير في DevTol.',
  },
];

for (const page of legalPages) {
  for (const lang of allLangCodes) {
    const isEn = lang === 'en';
    const localized = localizedPageSeo(page, lang);
    const title = localized ? localized.title : (lang === 'ar' && page.titleAr) ? page.titleAr : page.title;
    const description = localized ? localized.description : (lang === 'ar' && page.descAr) ? page.descAr : page.description;

    // Hubs link out as real <a> in served HTML: /pdf-tools lists its 10 PDF
    // tools, /guides lists the tools its five guides cover (the guides have
    // no individual pages, so they link to the tools instead). Other pages
    // get no related nav (unchanged).
    const hubRelatedSlugs = page.slug === 'pdf-tools'
      ? (slugsByCategory.get('PDF Tools') || [])
      : page.slug === 'guides'
        ? ['jwt-parser', 'jwt-builder', 'image-compressor', 'webp-converter', 'sql-prettify', 'regex-tester']
        : [];
    const hubRelatedTools = hubRelatedSlugs
      .map(slug => toolBySlug.get(slug))
      .filter(Boolean)
      .map(t => {
        const locDict = (!isEn && allLocales[lang]?.tools?.[t.slug]) || {};
        return {
          slug: isEn ? t.slug : `${lang}/${t.slug}`,
          title: locDict.title || t.title,
          description: locDict.description || t.description,
        };
      });

    const pageHtml = generatePrerenderedHtml({
      pathSlug: page.slug,
      title,
      description,
      keywords: ['about', 'privacy', 'terms', 'contact', 'disclaimer', 'devtol', 'guides', page.slug],
      articleHtml: getLegalPageArticleHtml(page.slug, lang),
      category: 'InformationPage',
      relatedTools: hubRelatedTools,
      descriptionIsFinal: Boolean(localized),
      lang,
    });

    const pageDir = isEn
      ? path.join(distDir, page.slug)
      : path.join(distDir, lang, page.slug);

    if (!fs.existsSync(pageDir)) {
      fs.mkdirSync(pageDir, { recursive: true });
    }
    fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml, 'utf8');
    generatedCount++;
  }
}

// 5. Prerender Programmatic Scenario Landing Pages (Docker presets, Color pairs, Date pairs)
const programmaticScenarios = [
  {
    pathSlug: 'docker-run-to-compose/nginx',
    title: 'Convert Docker Run Nginx to Docker Compose YML',
    description: 'Instantly convert Nginx web server docker run command into a clean, production-ready docker-compose.yml file. 100% client-side privacy.',
    keywords: ['docker run to compose nginx', 'convert docker run nginx', 'docker-compose nginx yaml'],
    titleAr: 'تحويل أمر تشغيل Docker Nginx إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل خادم Nginx في دوكر مباشرة إلى ملف docker-compose.yml جاهز للإنتاج بخصوصية تامة محلياً.',
  },
  {
    pathSlug: 'docker-run-to-compose/postgres',
    title: 'Convert Docker Run PostgreSQL to Docker Compose YML',
    description: 'Turn a PostgreSQL 16 docker run command into a ready compose file with volumes.',
    keywords: ['docker run postgres to compose', 'convert docker run postgresql', 'docker-compose postgres yaml'],
    titleAr: 'تحويل أمر تشغيل Docker PostgreSQL إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل قاعدة بيانات PostgreSQL 16 إلى ملف docker-compose.yml مع وسائط التخزين الدائمة والمتغيرات.',
  },
  {
    pathSlug: 'docker-run-to-compose/redis',
    title: 'Convert Docker Run Redis to Docker Compose YML',
    description: 'Instantly convert Redis in-memory cache docker run command into a production-ready docker-compose.yml file with AOF persistence.',
    keywords: ['docker run redis to compose', 'convert docker run redis', 'docker-compose redis yaml'],
    titleAr: 'تحويل أمر تشغيل Docker Redis إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل خادم التخزين المؤقت Redis إلى ملف docker-compose.yml جاهز بضغطة واحدة.',
  },
  {
    pathSlug: 'docker-run-to-compose/mysql',
    title: 'Convert Docker Run MySQL to Docker Compose YML',
    description: 'Instantly convert MySQL 8.0 database docker run command into a production-ready docker-compose.yml file with storage and auth.',
    keywords: ['docker run mysql to compose', 'convert docker run mysql', 'docker-compose mysql yaml'],
    titleAr: 'تحويل أمر تشغيل Docker MySQL إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل قاعدة بيانات MySQL 8.0 إلى ملف docker-compose.yml جاهز مع مساحات التخزين وكلمات المرور.',
  },
  {
    pathSlug: 'docker-run-to-compose/mongodb',
    title: 'Convert Docker Run MongoDB to Docker Compose YML',
    description: 'Instantly convert MongoDB NoSQL document database docker run command into a production-ready docker-compose.yml file.',
    keywords: ['docker run mongodb to compose', 'convert docker run mongo', 'docker-compose mongodb yaml'],
    titleAr: 'تحويل أمر تشغيل Docker MongoDB إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل قاعدة بيانات MongoDB إلى ملف docker-compose.yml جاهز للإنتاج بخصوصية تامة.',
  },
  {
    pathSlug: 'docker-run-to-compose/rabbitmq',
    title: 'Convert Docker Run RabbitMQ to Docker Compose YML',
    description: 'Instantly convert RabbitMQ message broker docker run command into a production-ready docker-compose.yml file with management UI ports.',
    keywords: ['docker run rabbitmq to compose', 'convert docker run rabbitmq', 'docker-compose rabbitmq yaml'],
    titleAr: 'تحويل أمر تشغيل Docker RabbitMQ إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل وسيط الرسائل RabbitMQ مع واجهة الإدارة إلى ملف docker-compose.yml جاهز.',
  },
  {
    pathSlug: 'docker-run-to-compose/wordpress',
    title: 'Convert Docker Run WordPress to Docker Compose YML',
    description: 'Instantly convert WordPress CMS docker run command into a production-ready docker-compose.yml file linked to MySQL/MariaDB.',
    keywords: ['docker run wordpress to compose', 'convert docker run wordpress', 'docker-compose wordpress yaml'],
    titleAr: 'تحويل أمر تشغيل Docker WordPress إلى ملف Docker Compose YML',
    descAr: 'حوّل أمر تشغيل موقع ووردبريس إلى ملف docker-compose.yml متكامل مع قاعدة البيانات.',
  },
  {
    pathSlug: 'color-converter/hex-to-rgb',
    title: 'HEX to RGB Color Converter — Free, Instant & Private',
    description: 'Convert HEX color codes (#ffffff) to RGB values (rgb(255, 255, 255)) instantly with live real-time color preview and CSS copy.',
    keywords: ['hex to rgb', 'convert hex to rgb', 'hex color to rgb online'],
    titleAr: 'محول ألوان HEX إلى RGB: تحويل كود الهيكس إلى RGB أونلاين',
    descAr: 'حوّل أكواد الألوان الست عشرية (HEX) إلى قيم RGB فورياً مع معاينة حية ونسخ سريع لـ CSS.',
  },
  {
    pathSlug: 'color-converter/rgb-to-hex',
    title: 'RGB to HEX Color Converter — Free, Instant & Private',
    description: 'Convert RGB color values (255, 255, 255) to clean HEX color codes (#ffffff) instantly with interactive color picker.',
    keywords: ['rgb to hex', 'convert rgb to hex', 'rgb to hex converter online'],
    titleAr: 'محول ألوان RGB إلى HEX: تحويل قيم RGB إلى كود هيكس',
    descAr: 'حوّل قيم ألوان RGB الرقمية إلى كود HEX ست عشري فوري مع منتقي ألوان تفاعلي.',
  },
  {
    pathSlug: 'color-converter/hex-to-hsl',
    title: 'HEX to HSL Color Converter: Convert Hex Codes to HSL Notations',
    description: 'Convert HEX colors to HSL format with live palette updates and CSS copy.',
    keywords: ['hex to hsl', 'convert hex to hsl', 'hex to hsl converter online'],
    titleAr: 'محول ألوان HEX إلى HSL أونلاين',
    descAr: 'حوّل أكواد HEX إلى نظام HSL (درجة اللون، التشبع، الإضاءة) المناسب لتصميم واجهات المستخدم الحديثة.',
  },
  {
    pathSlug: 'color-converter/rgb-to-hsl',
    title: 'RGB to HSL Color Converter: Convert RGB to Hue, Saturation & Lightness',
    description: 'Convert RGB color values to HSL notation instantly for CSS stylesheet design systems.',
    keywords: ['rgb to hsl', 'convert rgb to hsl', 'rgb to hsl converter online'],
    titleAr: 'محول ألوان RGB إلى HSL أونلاين',
    descAr: 'حوّل قيم ألوان RGB إلى صيغة HSL القياسية لتصميم الويب والـ CSS.',
  },
  {
    pathSlug: 'date-converter/unix-timestamp-to-utc',
    title: 'Unix Timestamp to UTC Converter: Convert Epoch Seconds to Human Date',
    description: 'Convert Unix epoch seconds to human-readable UTC date and time instantly.',
    keywords: ['unix timestamp to utc', 'convert epoch to utc', 'unix time to human date'],
    titleAr: 'محول التوقيت الزمني Unix Timestamp إلى UTC أونلاين',
    descAr: 'حوّل ثواني وميلي ثواني توقيت يونكس (Epoch) إلى تاريخ ووقت UTC مقروء للبشر فورياً.',
  },
  {
    pathSlug: 'date-converter/unix-timestamp-to-iso',
    title: 'Unix Timestamp to ISO 8601 Converter: Instant Epoch to ISO Conversion',
    description: 'Convert Unix timestamps to standard ISO 8601 datetime format instantly.',
    keywords: ['unix timestamp to iso', 'convert epoch to iso 8601', 'unix to iso string'],
    titleAr: 'محول توقيت يونكس إلى صيغة ISO 8601 العالمية',
    descAr: 'حوّل ثواني توقيت يونكس إلى صيغة ISO 8601 القياسية المتوافقة مع واجهات الـ API.',
  },
  {
    pathSlug: 'date-converter/iso-to-unix-timestamp',
    title: 'ISO 8601 to Unix Timestamp Converter: Convert ISO String to Epoch Seconds',
    description: 'Convert ISO 8601 datetime strings to Unix epoch seconds with instant validation.',
    keywords: ['iso to unix timestamp', 'convert iso 8601 to epoch', 'iso string to timestamp'],
    titleAr: 'محول تاريخ ISO 8601 إلى توقيت يونكس (Unix Timestamp)',
    descAr: 'حوّل نصوص تواريخ ISO 8601 إلى ثواني وميلي ثواني Epoch فورياً وبأمان تام داخل المتصفح.',
  },
  {
    pathSlug: 'compress-pdf/100kb',
    title: 'Compress PDF to 100KB Online Free — 100% Client-Side',
    description: 'Compress PDF files down to 100KB online for job applications, email attachments, and government portals without uploading files.',
    keywords: ['compress pdf to 100kb', 'reduce pdf size 100kb', 'compress pdf online free'],
    titleAr: 'ضغط PDF إلى 100 كيلوبايت أونلاين مجاناً وبأمان تام',
    descAr: 'ضغط ملفات PDF حتى 100 كيلوبايت أونلاين للتقديم على الوظائف والمعاملات الحكومية دون رفع الملفات إلى أي خادم.',
  },
  {
    pathSlug: 'compress-pdf/200kb',
    title: 'Compress PDF to 200KB Online Free — Fast & Private',
    description: 'Reduce any PDF to 200KB or less locally in your browser. Fast, free, secure.',
    keywords: ['compress pdf to 200kb', 'reduce pdf to 200kb', 'shrink pdf size 200kb'],
    titleAr: 'ضغط PDF إلى 200 كيلوبايت مجاناً أونلاين',
    descAr: 'تقليص حجم ملف PDF إلى 200 كيلوبايت أو أقل محلياً داخل متصفحك بسرعة وأمان وسرية تامة.',
  },
  {
    pathSlug: 'compress-pdf/500kb',
    title: 'Compress PDF to 500KB Online Free — High Quality',
    description: 'Compress PDF documents to under 500KB with crystal-clear text and image quality preserved.',
    keywords: ['compress pdf to 500kb', 'pdf compress under 500kb', 'reduce pdf size'],
    titleAr: 'ضغط ملف PDF إلى 500 كيلوبايت بجودة عالية',
    descAr: 'ضغط مستندات PDF إلى أقل من 500 كيلوبايت مع الحفاظ على وضوح النصوص والصور.',
  },
  {
    pathSlug: 'compress-pdf/1mb',
    title: 'Compress PDF to 1MB Online Free — Instant Local Compression',
    description: 'Shrink large PDF documents down to 1MB instantly without file size limits or paywalls.',
    keywords: ['compress pdf to 1mb', 'reduce pdf to 1mb online', 'shrink large pdf'],
    titleAr: 'ضغط ملفات PDF إلى 1 ميجابايت أونلاين بدون سيرفر',
    descAr: 'تصغير ملفات PDF الكبيرة إلى 1 ميجابايت فورياً دون قيود على الحجم أو اشتراكات مدفوعة.',
  },
  {
    pathSlug: 'merge-pdf/combine-two-pdfs',
    title: 'Combine Two PDF Files Online Free — Instant & Private',
    description: 'Merge two PDF files into one document in seconds. 100% client-side, zero storage.',
    keywords: ['combine two pdfs', 'merge 2 pdf files', 'join two pdfs online'],
    titleAr: 'دمج ملفين PDF معاً أونلاين مجاناً بخصوصية تامة',
    descAr: 'دمج وتجميع ملفين PDF في مستند واحد خلال ثوانٍ معدودة. معالجة محلية 100% دون تخزين على أي خوادم.',
  },
  {
    pathSlug: 'merge-pdf/merge-scanned-documents',
    title: 'Merge Scanned Documents into One PDF Online',
    description: 'Combine scanned pages, receipts, and invoices into a single organized PDF.',
    keywords: ['merge scanned documents', 'combine scanned pdfs', 'merge receipts into pdf'],
    titleAr: 'دمج المستندات والأوراق الممسوحة ضوئياً في ملف PDF واحد',
    descAr: 'تجميع أوراق المستندات الممسوحة ضوئياً والفواتير في ملف PDF واحد منظم وسريع المشاركة.',
  },
  {
    pathSlug: 'pdf-split/extract-pages',
    title: 'Extract Pages from PDF Online Free — Fast Page Extractor',
    description: 'Extract single or multiple pages from your PDF and save them as a new file.',
    keywords: ['extract pages from pdf', 'extract pdf page free', 'save single page pdf'],
    titleAr: 'استخراج صفحات محددة من ملف PDF مجاناً أونلاين',
    descAr: 'استخراج صفحة واحدة أو عدة صفحات معينة من ملف PDF وحفظها كمستند جديد فورياً وبأمان.',
  },
  {
    pathSlug: 'pdf-split/split-by-range',
    title: 'Split PDF by Page Range Online Free — Precision Splitting',
    description: 'Divide large PDF documents into smaller parts by custom page ranges (e.g. 1-5, 6-10).',
    keywords: ['split pdf by range', 'split pdf pages range', 'divide pdf into parts'],
    titleAr: 'تقسيم ملف PDF حسب نطاق الصفحات محلياً',
    descAr: 'تقسيم مستندات PDF الكبيرة إلى أجزاء صغيرة وفق نطاقات محددة للصفحات مثل 1-5 و 6-10 بسهولة.',
  },
  {
    pathSlug: 'pdf-to-image/pdf-to-jpg',
    title: 'Convert PDF to JPG High Resolution Online Free',
    description: 'Convert every PDF page to high-quality JPG images. Download one or all as ZIP.',
    keywords: ['pdf to jpg', 'convert pdf to jpg online', 'export pdf pages as jpg'],
    titleAr: 'تحويل PDF إلى صور JPG عالية الدقة أونلاين مجاناً',
    descAr: 'تحويل صفحات ملف PDF إلى صور JPG عالية الجودة مع إمكانية تنزيل كل صفحة منفردة أو ملف ZIP شامل.',
  },
  {
    pathSlug: 'pdf-to-image/pdf-to-png',
    title: 'Convert PDF to Transparent PNG Online Free',
    description: 'Convert PDF documents to crisp, lossless PNG images locally. No uploads.',
    keywords: ['pdf to png', 'convert pdf to png online', 'extract png from pdf'],
    titleAr: 'تحويل صفحات PDF إلى صور PNG عالية الجودة محلياً',
    descAr: 'تحويل صفحات مستند PDF إلى صور بصيغة PNG النقية غير المضغوطة محلياً دون رفع الملفات لخوادم خارجية.',
  },
  {
    pathSlug: 'images-to-pdf/jpg-to-pdf',
    title: 'Convert JPG to PDF Online Free — Combine Photos to PDF',
    description: 'Convert JPG photos to a clean, compact PDF. Reorder pages and adjust margins.',
    keywords: ['jpg to pdf', 'convert jpg to pdf online', 'combine photos to pdf'],
    titleAr: 'تحويل صور JPG إلى ملف PDF مجاناً أونلاين',
    descAr: 'تحويل الصور الفوتوغرافية JPG إلى مستند PDF احترافي مع إمكانية ترتيب الصفحات وضبط الهوامش بحرية.',
  },
  {
    pathSlug: 'images-to-pdf/png-to-pdf',
    title: 'Convert PNG to PDF Online Free — High Quality PDF Document',
    description: 'Convert lossless PNG graphics and illustrations into professional PDF documents instantly.',
    keywords: ['png to pdf', 'convert png to pdf free', 'make pdf from png images'],
    titleAr: 'تحويل صور PNG إلى مستند PDF عالي الجودة وبلا قيود',
    descAr: 'تحويل صور PNG عالية الدقة والرسومات إلى ملف PDF متكامل فورياً وبدون حدود للاستخدام.',
  },
  // vs/* comparison data is imported from the shared module (src/data/vs-comparisons.ts)
  ...vsComparisons,
];

function buildComparisonArticleHtml(sc, lang = 'en') {
  if (!sc.competitor) return '';
  const comp = escapeHtml(sc.competitor);
  const focus = escapeHtml(sc.focusArea || 'Developer & Document Workflows');
  const isAr = lang === 'ar';
  const copy = vsCopyFor(lang);
  if (copy) {
    const vars = { comp, focus };
    return `
      <section class="seo-comparison-section">
        <h2>${interpolateVs(escapeHtml(copy.introHeading), vars)}</h2>
        <p>${interpolateVs(copy.introBody.replace(/&/g, '&amp;'), vars)}</p>
        <table class="seo-comparison-table" border="1" cellpadding="10" cellspacing="0" style="width:100%;border-collapse:collapse;margin:1.5rem 0;">
          <thead>
            <tr>
              <th>${escapeHtml(copy.tableHeaders[0])}</th>
              <th>${escapeHtml(copy.tableHeaders[1])}</th>
              <th>${comp}</th>
            </tr>
          </thead>
          <tbody>
            ${copy.rows.map(row => `
            <tr>
              <td><strong>${escapeHtml(row.metric)}</strong></td>
              <td>${escapeHtml(row.devtol)}</td>
              <td>${escapeHtml(row.competitor)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </section>
      <section class="seo-faq-section">
        <h2>${interpolateVs(escapeHtml(copy.faqHeading), vars)}</h2>
        ${copy.faqs.map(faq => `
            <h3>${interpolateVs(escapeHtml(faq.question), vars)}</h3>
            <p>${escapeHtml(faq.answer)}</p>`).join('')}
      </section>
    `;
  }
  if (isAr) {
    return `
      <section class="seo-comparison-section">
        <h2>لماذا يُعد DevTol البديل الأقوى والأكثر أماناً لـ ${comp}؟</h2>
        <p>عند مقارنة <strong>DevTol</strong> مع <strong>${comp}</strong> في مجال ${focus}، يبرز الفرق الجوهري في المعمارية الأمنية: يعمل DevTol بنسبة 100% داخل متصفحك عبر تقنيات WebAssembly و Web Crypto API دون رفع أي ملف أو كود إلى خوادم خارجية، بينما تعتمد المنصات التقليدية غالباً على المعالجة السحابية أو تفرض قيوداً يومية واشتراكات مدفوعة.</p>
        <table class="seo-comparison-table" border="1" cellpadding="10" cellspacing="0" style="width:100%;border-collapse:collapse;margin:1.5rem 0;">
          <thead>
            <tr>
              <th>المعيار التقني</th>
              <th>DevTol (devtol.online)</th>
              <th>${comp}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>خصوصية البيانات ومعالجة الملفات</strong></td>
              <td>معالجة محلية 100% داخل ذاكرة المتصفح (Zero Server Upload)</td>
              <td>قد يتطلب رفع الملفات أو مشاركة البيانات عبر السحابة</td>
            </tr>
            <tr>
              <td><strong>التكلفة والحدود اليومية</strong></td>
              <td>مجاني بالكامل 100% وبلا حدود لعدد العمليات أو حجم الملفات</td>
              <td>نسخة مجانية محدودة أو تتطلب اشتراكاً شهرياً للمميزات المتقدمة</td>
            </tr>
            <tr>
              <td><strong>العمل بدون إنترنت (Offline PWA)</strong></td>
              <td>يدعم العمل الكامل بدون اتصال بالإنترنت بعد التحميل الأول</td>
              <td>يتطلب اتصالاً مستمراً بالخادم في معظم العمليات</td>
            </tr>
            <tr>
              <td><strong>عدد الأدوات المدمجة</strong></td>
              <td>122 أداة للمطورين وملفات PDF والتشفير في مكان واحد</td>
              <td>يركز على فئة محدودة من الأدوات</td>
            </tr>
          </tbody>
        </table>
      </section>
    `;
  }
  return `
    <section class="seo-comparison-section">
      <h2>Why Engineers Choose DevTol Over ${comp} for ${focus}</h2>
      <p><strong>DevTol</strong> is a free, open, 100% client-side alternative to <strong>${comp}</strong> designed for software engineers, DevOps teams, and privacy-conscious organizations. While traditional utilities often upload documents to remote cloud buckets, enforce strict daily task limits, or require paid subscriptions, DevTol executes every transformation locally inside your browser using native WebAssembly (WASM), HTML5 Canvas, and the Web Crypto API. Your source code, JWT tokens, production credentials, and confidential PDF contracts never leave your device.</p>
      <table class="seo-comparison-table" border="1" cellpadding="10" cellspacing="0" style="width:100%;border-collapse:collapse;margin:1.5rem 0;">
        <thead>
          <tr>
            <th>Capability &amp; Security Metric</th>
            <th>DevTol (devtol.online)</th>
            <th>${comp}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Data Privacy &amp; Execution Model</strong></td>
            <td>100% Client-Side in Browser RAM (Zero Server Uploads)</td>
            <td>Cloud upload or external third-party processing common</td>
          </tr>
          <tr>
            <td><strong>Pricing &amp; Daily Task Quotas</strong></td>
            <td>100% Free Forever — Unlimited tasks &amp; batch processing</td>
            <td>Freemium paywalls, task timers, or paid desktop licenses</td>
          </tr>
          <tr>
            <td><strong>Offline Air-Gapped Support (PWA)</strong></td>
            <td>Full Offline Progressive Web App support</td>
            <td>Typically requires active internet or OS-specific binary</td>
          </tr>
          <tr>
            <td><strong>Unified Toolchain Breadth</strong></td>
            <td>122 Developer, Crypto, Network, Data &amp; PDF Tools</td>
            <td>Single-domain utility focus</td>
          </tr>
        </tbody>
      </table>
    </section>
  `;
}

// Only the English and Arabic arms carry competitor-specific prose; the eight
// translated locales return a null copy and keep the shared template above.
function buildVsCompetitorHtml(sc, lang = 'en') {
  const arm = vsCompetitorCopyFor(lang, sc.pathSlug);
  if (!arm) {
    return '';
  }
  const body = 'margin: 0 0 10px 0; font-size: 0.95rem; color: #475569; line-height: 1.6;';
  const list = lang === 'ar' ? 'margin: 0 0 18px 0; padding-right: 20px;' : 'margin: 0 0 18px 0; padding-left: 20px;';
  const section = 'margin-top: 28px; border-top: 1px solid #e2e8f0; padding-top: 24px;';
  const heading = 'font-size: 1.5rem; font-weight: 700; color: #0f172a; margin: 0 0 12px 0;';
  const subheading = 'font-size: 1.1rem; font-weight: 700; color: #059669; margin: 18px 0 8px 0;';
  return `
    <section class="vs-competitor-detail" style="${section}">
      <h2 style="${heading}">${escapeHtml(arm.deepDive.heading)}</h2>
      ${arm.deepDive.paragraphs.map(paragraph => `<p style="${body}">${escapeHtml(paragraph)}</p>`).join('\n      ')}
      <ul style="${list}">
        ${arm.deepDive.bullets.map(bullet => `<li style="${body}"><strong style="color: #0f172a;">${escapeHtml(bullet.label)}:</strong> ${escapeHtml(bullet.text)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section class="vs-competitor-verdict" style="${section}">
      <h2 style="${heading}">${escapeHtml(arm.verdict.heading)}</h2>
      <h3 style="${subheading}">${escapeHtml(arm.verdict.devtol.lead)}</h3>
      <ul style="${list}">
        ${arm.verdict.devtol.items.map(item => `<li style="${body}">${escapeHtml(item)}</li>`).join('\n        ')}
      </ul>
      <h3 style="${subheading}">${escapeHtml(arm.verdict.competitor.lead)}</h3>
      <ul style="${list}">
        ${arm.verdict.competitor.items.map(item => `<li style="${body}">${escapeHtml(item)}</li>`).join('\n        ')}
      </ul>
    </section>
  `;
}

// The English and Arabic /vs/ pages rendered their FAQs as JSON-LD only, so a crawler
// saw the markup but the article carried no visible question. Hydration replaces this
// block with the same list inside `section.mt-12` of VsCompare.page.vue.
function buildVsCompetitorFaqHtml(sc, lang, faqs) {
  const arm = vsCompetitorCopyFor(lang, sc.pathSlug);
  if (!arm || faqs.length === 0) {
    return '';
  }
  const heading = lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions';
  return `
    <section class="vs-competitor-faq" style="margin-top: 28px; border-top: 1px solid #e2e8f0; padding-top: 24px;">
      <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin: 0 0 12px 0;">${escapeHtml(heading)}</h2>
      ${faqs.map(faq => `<h3 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 16px 0 6px 0;">${escapeHtml(faq.question)}</h3>\n      <p style="margin: 0 0 10px 0; font-size: 0.95rem; color: #475569; line-height: 1.6;">${escapeHtml(faq.answer)}</p>`).join('')}
    </section>
  `;
}

// Arabic sibling cards fall back to the literals in this table, which the
// locales map does not cover.
const scenarioMetaBySlug = new Map(programmaticScenarios.map(s => [s.pathSlug, s]));

for (const sc of programmaticScenarios) {
  for (const lang of allLangCodes) {
    const isEn = lang === 'en';
    const localized = localizedPageSeo(sc, lang);
    const title = localized ? localized.title : (lang === 'ar' && sc.titleAr) ? sc.titleAr : sc.title;
    const description = localized ? localized.description : (lang === 'ar' && sc.descAr) ? sc.descAr : sc.description;
    // /vs/ pages link to the corresponding DevTol tool (they previously had
    // zero links in served HTML). Non-vs scenarios have no toolSlug.
    const vsCopy = vsCopyFor(lang);
    let vsToolCta = '';
    if (sc.toolSlug !== undefined) {
      const vsTool = sc.toolSlug ? toolBySlug.get(sc.toolSlug) : null;
      const vsToolLabel = vsCopy
        ? vsToolCopyLabel(vsCopy, sc.toolSlug)
        : vsTool
          ? vsTool.title
          : (sc.toolSlug === 'pdf-tools' ? 'Free PDF Tools' : 'DevTol — 122 Free Tools');
      const vsToolHref = !sc.toolSlug
        ? (isEn ? '/' : `/${lang}`)
        : (isEn ? `/${sc.toolSlug}` : `/${lang}/${sc.toolSlug}`);
      vsToolCta = vsCopy
        ? `<p style="margin-top: 24px;">${escapeHtml(vsCopy.cta.lead)} <a href="${vsToolHref}" style="color: #059669; font-weight: 700;">${escapeHtml(vsToolLabel)}</a> — ${escapeHtml(vsCopy.cta.suffix)}</p>`
        : lang === 'ar'
          ? `<p style="margin-top: 24px;">جرّب بديل DevTol الآن: <a href="${vsToolHref}" style="color: #059669; font-weight: 700;">${escapeHtml(vsToolLabel)}</a> — مجاني وخاص وبدون تسجيل.</p>`
          : `<p style="margin-top: 24px;">Try the DevTol alternative now: <a href="${vsToolHref}" style="color: #059669; font-weight: 700;">${escapeHtml(vsToolLabel)}</a> — free, private, and no sign-up required.</p>`;
    }
    const vsArm = vsCompetitorCopyFor(lang, sc.pathSlug);
    const templateFaqs = sc.competitor ? (vsCopy
      ? vsCopy.faqs.map(faq => ({ question: interpolateVs(faq.question, { comp: sc.competitor, focus: '' }), answer: faq.answer }))
      : [
      {
        question: lang === 'ar'
          ? `هل يعتبر DevTol بديلاً مجانياً وآمناً لـ ${sc.competitor}؟`
          : `Is DevTol a completely free and private alternative to ${sc.competitor}?`,
        answer: lang === 'ar'
          ? `نعم، يعمل DevTol مجاناً بنسبة 100% داخل متصفحك عبر تقنية WebAssembly دون رفع أي ملفات أو بيانات إلى أي خادم خارجي.`
          : `Yes. DevTol is 100% free with no daily limits, sign-ups, or paywalls, and runs entirely inside your browser via WebAssembly so your data never leaves your device.`,
      },
      {
        question: lang === 'ar'
          ? `ما الفرق الأمني بين DevTol و ${sc.competitor}؟`
          : `How does DevTol protect sensitive files compared to ${sc.competitor}?`,
        answer: lang === 'ar'
          ? `لا يقوم DevTol بإرسال ملفات PDF أو أكواد البرمجة أو مفاتيح التشفير عبر الشبكة إطلاقاً، بل تتم المعالجة محلياً في الذاكرة العشوائية للمتصفح.`
          : `Unlike cloud-based tools that upload documents to remote servers for processing, DevTol processes all files and tokens locally in browser RAM with zero server telemetry.`,
      },
    ]) : [];
    // The competitor arm adds page-specific FAQs on top of the shared template pair,
    // mirroring the `faqs` computed in VsCompare.page.vue.
    const compFaqs = vsArm ? [...templateFaqs, ...vsArm.faqs] : templateFaqs;
    const compArticle = buildComparisonArticleHtml(sc, lang)
      + buildVsCompetitorHtml(sc, lang)
      + buildVsCompetitorFaqHtml(sc, lang, compFaqs)
      + vsToolCta;

    // Scenario sub-pages carry their own prose in English and a parent +
    // siblings nav in every language; /vs/ pages keep the comparison block.
    const isScenarioPage = !sc.competitor && Boolean(SUBTOOL_SCENARIOS[sc.pathSlug]);
    const scenarioPrefix = sc.pathSlug.split('/')[0];
    const parentToolSlug = SUBTOOL_PARENT_SLUG[scenarioPrefix];
    const scenarioRelatedTools = [];
    if (isScenarioPage && parentToolSlug) {
      const hrefPrefix = isEn ? '' : `${lang}/`;
      const parentTool = toolBySlug.get(parentToolSlug);
      if (parentTool) {
        const parentLoc = (!isEn && allLocales[lang]?.tools?.[parentToolSlug]) || {};
        scenarioRelatedTools.push({
          slug: `${hrefPrefix}${parentToolSlug}`,
          title: parentLoc.title || parentTool.title,
          description: parentLoc.description || parentTool.description,
        });
      }
      for (const sibling of Object.keys(SUBTOOL_SCENARIOS)) {
        if (sibling === sc.pathSlug || sibling.split('/')[0] !== scenarioPrefix) continue;
        const siblingMeta = scenarioMetaBySlug.get(sibling) || {};
        const siblingLoc = (!isEn && lang !== 'ar') ? allLocales[lang]?.pages?.[sibling] : null;
        scenarioRelatedTools.push({
          slug: `${hrefPrefix}${sibling}`,
          title: siblingLoc?.title || siblingMeta.titleAr || SUBTOOL_SCENARIOS[sibling].label,
          description: siblingLoc?.description || siblingMeta.descAr || SUBTOOL_CARD_BLURB[sibling],
        });
      }
    }
    const scenarioArticle = isScenarioPage && isEn ? buildSubtoolScenarioHtml(sc.pathSlug) : '';
    const scenarioFaqs = isScenarioPage && isEn
      ? SUBTOOL_SCENARIOS[sc.pathSlug].faqs.map(f => ({ question: f.q, answer: f.a }))
      : [];

    const pageHtml = generatePrerenderedHtml({
      pathSlug: sc.pathSlug,
      title,
      description,
      keywords: sc.keywords,
      articleHtml: compArticle + scenarioArticle,
      category: 'DeveloperTools',
      faqs: compFaqs.length > 0 ? compFaqs : scenarioFaqs,
      relatedTools: scenarioRelatedTools,
      descriptionIsFinal: Boolean(localized),
      lang,
    });

    const targetDir = isEn
      ? path.join(distDir, sc.pathSlug)
      : path.join(distDir, lang, sc.pathSlug);

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf8');
    generatedCount++;
  }
}

console.log(`[SEO Prerender] Successfully generated ${generatedCount} static HTML pages across ${supportedLangs.length + 1} languages in dist/!`);

// Cloudflare Pages serves `/slug` with 200 only when `slug.html` exists; with
// just `slug/index.html` it answers 308 -> `/slug/`, which would turn every
// canonical and sitemap URL into a redirect. Mirror each directory page to a
// flat file so the extensionless canonical URLs keep returning 200.
function mirrorFlatHtml(dir) {
  let mirrored = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'assets') continue;
    const childDir = path.join(dir, entry.name);
    const indexFile = path.join(childDir, 'index.html');
    const flatFile = `${childDir}.html`;
    // Always refresh the alias; otherwise a rerun can serve stale security notices.
    if (fs.existsSync(indexFile)) {
      fs.copyFileSync(indexFile, flatFile);
      mirrored++;
    }
    mirrored += mirrorFlatHtml(childDir);
  }
  return mirrored;
}
console.log(`[SEO Prerender] Mirrored ${mirrorFlatHtml(distDir)} flat .html files for extensionless 200 responses`);

// Ensure 404.html, _redirects, robots.txt, and sitemap.xml are mirrored from public to dist
const publicDir = path.join(rootDir, 'public');
for (const file of ['404.html', '_redirects', 'robots.txt', 'sitemap.xml']) {
  const src = path.join(publicDir, file);
  const dest = path.join(distDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`[SEO Prerender] Synced ${file} to dist/`);
  }
}

