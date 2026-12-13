/**
 * Structural body copy for the localized home pages (`/de/`, `/es/`, `/fr/`,
 * `/no/`, `/pt/`, `/uk/`, `/vi/`, `/zh/`).
 *
 * The homepage shell — the tool-directory headings, the architectural manual,
 * the comparison block, the footer labels and the editorial guide — only had an
 * English and an Arabic arm, so eight locales served a German (or French, or
 * Ukrainian) H1 over an English body, both in the prerendered HTML and after
 * hydration. Each file in `home-shell-copy/` is one language; this index is the
 * single catalog both consumers read:
 *
 *   - `scripts/seo-content-templates.js` (prerendered body)
 *   - `src/pages/Home.page.vue` + `src/components/HomeEditorialGuide.vue` (hydrated DOM)
 *
 * English and Arabic keep their literals, so `homeShellCopyFor` returns `null`
 * for them and the existing arms stay reachable.
 *
 * Two fields are templates, not sentences: `shell.searchResults` takes
 * `{query}` and `{count}`, and `footer.copyright` takes `{year}`.
 * `interpolateHome` fills them.
 */
import de from './home-shell-copy/de.js';
import es from './home-shell-copy/es.js';
import fr from './home-shell-copy/fr.js';
import no from './home-shell-copy/no.js';
import pt from './home-shell-copy/pt.js';
import uk from './home-shell-copy/uk.js';
import vi from './home-shell-copy/vi.js';
import zh from './home-shell-copy/zh.js';

export const homeShellLocalizedCopy = {
  de,
  es,
  fr,
  no,
  pt,
  uk,
  vi,
  zh,
};

export const homeShellCopyLocales = Object.keys(homeShellLocalizedCopy);

/** The catalog for a language, or `null` when that language keeps its literals. */
export function homeShellCopyFor(lang) {
  return homeShellLocalizedCopy[lang] || null;
}

/**
 * Fills `{query}`, `{count}` and `{year}` in a copy template. Pass
 * already-escaped values when the result is interpolated into HTML.
 */
export function interpolateHome(template, vars = {}) {
  return String(template)
    .replace(/\{query\}/g, vars.query ?? '')
    .replace(/\{count\}/g, vars.count ?? '')
    .replace(/\{year\}/g, vars.year ?? '');
}

/** Prerender href for a home-directory slug: the language prefix only exists for `/ar/`. */
export function homeShellHref(lang, slug) {
  return lang === 'ar' ? `/ar/${slug}` : `/${slug}`;
}
