# DevTol Web Utilities Suite — Agent Directives

## Workspace
This project is located at: `E:\مشاريع مهمه\devtol`

## Overview
Developer and designer productivity web suite hosting 126+ client-side tools (`https://devtol.online`).
- Stack: Vue 3, Vite, TypeScript, TailwindCSS
- Deployment: Cloudflare Pages (`devtol.pages.dev`)

## CRITICAL DIRECTIVE: ADSENSE — REJECTED, NOT UNDER REVIEW
- AdSense was **repeatedly rejected** ("Low value content", confirmed 2026-11-22). **No AdSense review is pending or running** — the earlier "audit in progress" premise is outdated (corrected 2026-12-03 by لورد's decision: "عدّل القاعدة وكمل العناوين").
- **Title and meta-description changes are ALLOWED** as part of the approved SEO plan (corrected evaluation `evaluation-2026-12-03.md`, priorities 4–6).
- **Still DO NOT MODIFY** `ads.txt`, header analytics/AdSense scripts, or legal pages (`/privacy-policy`, `/terms-of-service`, `/about-us`, `/contact-us`, `/disclaimer`). These stay strictly read-only.
- Do NOT click "طلب إجراء مراجعة" (request AdSense review) until the plan's AdSense gate is met (fixes live and indexed).

## Multi-Language Routing & Localization
- When resolving tool keys or loading markdown guides from routes, always strip the language prefix:
  `path.replace(/^\/(?:ar|de|es|fr|it|ja|pt|ru|uk|vi|zh)(?:\/|$)/, '/')`
- Ensure all new tools are defined in BOTH `locales/en.yml` and `locales/ar.yml`.

## Vite Build & Memory Budget
- Always run production builds with expanded heap allocation on Windows:
  `npx cross-env NODE_OPTIONS=--max_old_space_size=6144 vite build`
- Post-build step must include `node scripts/prerender-seo-pages.js` to generate static prerendered HTML with inlined critical CSS across all 10 supported locales.

## SEO, Robots & Crawlers
- Run `node scripts/generate-seo.js` to update `public/sitemap.xml` (multilingual xhtml:link), `public/robots.txt`, and `public/llms.txt`.
- AI crawlers (`GPTBot`, `ChatGPT-User`, `ClaudeBot`, `anthropic-ai`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Bytespider`, `Amazonbot`) must remain explicitly permitted in `robots.txt` for GEO.