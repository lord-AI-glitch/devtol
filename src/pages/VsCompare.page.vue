<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@vueuse/head';
import { useI18n } from 'vue-i18n';
import { vsComparisons } from '../data/vs-comparisons';
import { vsCompetitorCopyFor } from '../data/vs-competitor-copy';
import { escapeVsHtml, interpolateVs, vsCopyFor, vsToolLabel } from '../data/vs-copy-locales';

const route = useRoute();
const { locale, t, te } = useI18n();

const slug = computed(() => route.params.slug as string);

const comparison = computed(() =>
  vsComparisons.find(c => c.pathSlug === `vs/${slug.value}`),
);

const isAr = computed(() => locale.value === 'ar');

// The eight locales PR2a gave a title and description but no article copy.
const copy = computed(() => vsCopyFor(locale.value));

const copyVars = computed(() => ({
  comp: comparison.value?.competitor || '',
  focus: comparison.value?.focusArea || 'Developer & Document Workflows',
}));

// The catalog key carries a slash (`pages.vs/smallpdf.title`), which the default
// message resolver keeps inside one key because it only splits on dots.
const localizedPageEntry = computed(() => {
  const lang = locale.value;
  if (!comparison.value || !copy.value || lang === 'en' || lang === 'ar') {
    return null;
  }
  const base = `pages.${comparison.value.pathSlug}`;
  if (!te(`${base}.title`, lang) || !te(`${base}.description`, lang)) {
    return null;
  }
  return { title: t(`${base}.title`), description: t(`${base}.description`) };
});

const currentLangPrefix = computed(() => {
  const p = route?.path || '';
  const match = p.match(/^\/(ar|de|es|fr|no|pt|uk|vi|zh)(?:\/|$)/);
  return match ? `/${match[1]}` : '';
});

const pageTitle = computed(() => {
  if (!comparison.value) {
    return 'DevTol';
  }
  if (localizedPageEntry.value) {
    return localizedPageEntry.value.title;
  }
  return isAr.value ? comparison.value.titleAr : comparison.value.title;
});

const pageDescription = computed(() => {
  if (!comparison.value) {
    return '';
  }
  if (localizedPageEntry.value) {
    return localizedPageEntry.value.description;
  }
  return isAr.value ? comparison.value.descAr : comparison.value.description;
});

useHead({
  title: pageTitle,
  meta: [
    {
      name: 'description',
      content: pageDescription,
    },
  ],
});

const competitor = computed(() => comparison.value?.competitor || '');
const focusArea = computed(() => comparison.value?.focusArea || 'Developer & Document Workflows');

const toolHref = computed(() => {
  if (!comparison.value) {
    return `${currentLangPrefix.value}/`;
  }
  const ts = comparison.value.toolSlug;
  if (!ts) {
    return `${currentLangPrefix.value}/`;
  }
  return `${currentLangPrefix.value}/${ts}`;
});

const toolLabel = computed(() => {
  if (copy.value) {
    return vsToolLabel(copy.value, comparison.value?.toolSlug);
  }
  if (!comparison.value) {
    return 'DevTol — 122 Free Tools';
  }
  const ts = comparison.value.toolSlug;
  if (!ts) {
    return 'DevTol — 122 Free Tools';
  }
  if (ts === 'pdf-tools') {
    return 'Free PDF Tools';
  }
  return ts;
});

const comparisonRows = computed(() => {
  if (copy.value) {
    return copy.value.rows.map(row => ({ ...row }));
  }
  if (isAr.value) {
    return [
      {
        metric: '\u0636\u0631\u0648\u0631\u064A\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0645\u0644\u0641\u0627\u062A',
        devtol: '\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0629 100% \u062F\u0627\u062E\u0644 \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0645\u062A\u0635\u0641\u062D (Zero Server Upload)',
        competitor: '\u0642\u062F \u064A\u062A\u0637\u0644\u0628 \u0631\u0641\u0639 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0623\u0648 \u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0628\u0631 \u0627\u0644\u0633\u062D\u0627\u0628\u0629',
      },
      {
        metric: '\u0627\u0644\u062A\u0643\u0644\u0641\u0629 \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0627\u0644\u064A\u0648\u0645\u064A\u0629',
        devtol: '\u0645\u062C\u0627\u0646\u064A \u0628\u0627\u0644\u0643\u0627\u0645\u0644 100% \u0648\u0628\u0644\u0627 \u062D\u062F\u0648\u062F \u0644\u0639\u062F\u062F \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0623\u0648 \u062D\u062C\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A',
        competitor: '\u0646\u0633\u062E\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0645\u062D\u062F\u0648\u062F\u0629 \u0623\u0648 \u062A\u062A\u0637\u0644\u0628 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u064B \u0634\u0647\u0631\u064A\u0627\u064B \u0644\u0644\u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u062A\u0642\u062F\u0645\u0629',
      },
      {
        metric: '\u0627\u0644\u0639\u0645\u0644 \u0628\u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A (Offline PWA)',
        devtol: '\u064A\u062F\u0639\u0645 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0643\u0627\u0645\u0644 \u0628\u062F\u0648\u0646 \u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u0648\u0644',
        competitor: '\u064A\u062A\u0637\u0644\u0628 \u0627\u062A\u0635\u0627\u0644\u0627\u064B \u0645\u0633\u062A\u0645\u0631\u0627\u064B \u0628\u0627\u0644\u062E\u0627\u062F\u0645 \u0641\u064A \u0645\u0639\u0638\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A',
      },
      {
        metric: '\u0639\u062F\u062F \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u062F\u0645\u062C\u0629',
        devtol: '122 \u0623\u062F\u0627\u0629 \u0644\u0644\u0645\u0637\u0648\u0631\u064A\u0646 \u0648\u0645\u0644\u0641\u0627\u062A PDF \u0648\u0627\u0644\u062A\u0634\u0641\u064A\u0631 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F',
        competitor: '\u064A\u0631\u0643\u0632 \u0639\u0644\u0649 \u0641\u0626\u0629 \u0645\u062D\u062F\u0648\u062F\u0629 \u0645\u0646 \u0627\u0644\u0623\u062F\u0648\u0627\u062A',
      },
    ];
  }
  return [
    {
      metric: 'Data Privacy & Execution Model',
      devtol: '100% Client-Side in Browser RAM (Zero Server Uploads)',
      competitor: 'Cloud upload or external third-party processing common',
    },
    {
      metric: 'Pricing & Daily Task Quotas',
      devtol: '100% Free Forever \u2014 Unlimited tasks & batch processing',
      competitor: 'Freemium paywalls, task timers, or paid desktop licenses',
    },
    {
      metric: 'Offline Air-Gapped Support (PWA)',
      devtol: 'Full Offline Progressive Web App support',
      competitor: 'Typically requires active internet or OS-specific binary',
    },
    {
      metric: 'Unified Toolchain Breadth',
      devtol: '122 Developer, Crypto, Network, Data & PDF Tools',
      competitor: 'Single-domain utility focus',
    },
  ];
});

// English and Arabic get a per-competitor arm; the eight translated locales keep
// only the shared template, which is what their translations were made from.
const competitorCopy = computed(() =>
  comparison.value
    ? vsCompetitorCopyFor(locale.value, comparison.value.pathSlug)
    : null,
);

const faqs = computed(() => {
  if (!comparison.value) {
    return [];
  }
  const comp = comparison.value.competitor;
  if (copy.value) {
    return copy.value.faqs.map(faq => ({
      question: interpolateVs(faq.question, copyVars.value),
      answer: faq.answer,
    }));
  }
  if (isAr.value) {
    return [
      {
        question: `\u0647\u0644 \u064A\u0639\u062A\u0628\u0631 DevTol \u0628\u062F\u064A\u0644\u0627\u064B \u0645\u062C\u0627\u0646\u064A\u0627\u064B \u0648\u0622\u0645\u0646\u0627\u064B \u0644\u0640 ${comp}\u061F`,
        answer: '\u0646\u0639\u0645\u060C \u064A\u0639\u0645\u0644 DevTol \u0645\u062C\u0627\u0646\u0627\u064B \u0628\u0646\u0633\u0628\u0629 100% \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643 \u0639\u0628\u0631 \u062A\u0642\u0646\u064A\u0629 WebAssembly \u062F\u0648\u0646 \u0631\u0641\u0639 \u0623\u064A \u0645\u0644\u0641\u0627\u062A \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u0625\u0644\u0649 \u0623\u064A \u062E\u0627\u062F\u0645 \u062E\u0627\u0631\u062C\u064A.',
      },
      {
        question: `\u0645\u0627 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u0623\u0645\u0646\u064A \u0628\u064A\u0646 DevTol \u0648 ${comp}\u061F`,
        answer: '\u0644\u0627 \u064A\u0642\u0648\u0645 DevTol \u0628\u0625\u0631\u0633\u0627\u0644 \u0645\u0644\u0641\u0627\u062A PDF \u0623\u0648 \u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0628\u0631\u0645\u062C\u0629 \u0623\u0648 \u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u062A\u0634\u0641\u064A\u0631 \u0639\u0628\u0631 \u0627\u0644\u0634\u0628\u0643\u0629 \u0625\u0637\u0644\u0627\u0642\u0627\u064B\u060C \u0628\u0644 \u062A\u062A\u0645 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0645\u062D\u0644\u064A\u0627\u064B \u0641\u064A \u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0639\u0634\u0648\u0627\u0626\u064A\u0629 \u0644\u0644\u0645\u062A\u0635\u0641\u062D.',
      },
      ...(competitorCopy.value?.faqs ?? []),
    ];
  }
  return [
    {
      question: `Is DevTol a completely free and private alternative to ${comp}?`,
      answer: 'Yes. DevTol is 100% free with no daily limits, sign-ups, or paywalls, and runs entirely inside your browser via WebAssembly so your data never leaves your device.',
    },
    {
      question: `How does DevTol protect sensitive files compared to ${comp}?`,
      answer: 'Unlike cloud-based tools that upload documents to remote servers for processing, DevTol processes all files and tokens locally in browser RAM with zero server telemetry.',
    },
    ...(competitorCopy.value?.faqs ?? []),
  ];
});

const introHeading = computed(() => {
  if (!comparison.value) {
    return '';
  }
  const comp = comparison.value.competitor;
  const focus = comparison.value.focusArea || 'Developer & Document Workflows';
  if (copy.value) {
    return interpolateVs(copy.value.introHeading, copyVars.value);
  }
  if (isAr.value) {
    return `\u0644\u0645\u0627\u0630\u0627 \u064A\u064F\u0639\u062F DevTol \u0627\u0644\u0628\u062F\u064A\u0644 \u0627\u0644\u0623\u0642\u0648\u0649 \u0648\u0627\u0644\u0623\u0643\u062B\u0631 \u0623\u0645\u0627\u0646\u0627\u064B \u0644\u0640 ${comp}\u061F`;
  }
  return `Why Engineers Choose DevTol Over ${comp} for ${focus}`;
});

const introBodyHtml = computed(() => {
  if (!comparison.value) {
    return '';
  }
  const comp = comparison.value.competitor;
  const focus = comparison.value.focusArea || 'Developer & Document Workflows';
  if (isAr.value) {
    return `\u0639\u0646\u062F \u0645\u0642\u0627\u0631\u0646\u0629 <strong>DevTol</strong> \u0645\u0639 <strong>${comp}</strong> \u0641\u064A \u0645\u062C\u0627\u0644 ${focus}\u060C \u064A\u0628\u0631\u0632 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u062C\u0648\u0647\u0631\u064A \u0641\u064A \u0627\u0644\u0645\u0639\u0645\u0627\u0631\u064A\u0629 \u0627\u0644\u0623\u0645\u0646\u064A\u0629: \u064A\u0639\u0645\u0644 DevTol \u0628\u0646\u0633\u0628\u0629 100% \u062F\u0627\u062E\u0644 \u0645\u062A\u0635\u0641\u062D\u0643 \u0639\u0628\u0631 \u062A\u0642\u0646\u064A\u0627\u062A WebAssembly \u0648 Web Crypto API \u062F\u0648\u0646 \u0631\u0641\u0639 \u0623\u064A \u0645\u0644\u0641 \u0623\u0648 \u0643\u0648\u062F \u0625\u0644\u0649 \u062E\u0648\u0627\u062F\u0645 \u062E\u0627\u0631\u062C\u064A\u0629\u060C \u0628\u064A\u0646\u0645\u0627 \u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0645\u0646\u0635\u0627\u062A \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A\u0629 \u063A\u0627\u0644\u0628\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0633\u062D\u0627\u0628\u064A\u0629 \u0623\u0648 \u062A\u0641\u0631\u0636 \u0642\u064A\u0648\u062F\u0627\u064B \u064A\u0648\u0645\u064A\u0629 \u0648\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0645\u062F\u0641\u0648\u0639\u0629.`;
  }
  if (copy.value) {
    return interpolateVs(copy.value.introBody, {
      comp: escapeVsHtml(comp),
      focus: escapeVsHtml(focus),
    });
  }
  return `<strong>DevTol</strong> is a free, open, 100% client-side alternative to <strong>${comp}</strong> designed for software engineers, DevOps teams, and privacy-conscious organizations. While traditional utilities often upload documents to remote cloud buckets, enforce strict daily task limits, or require paid subscriptions, DevTol executes every transformation locally inside your browser using native WebAssembly (WASM), HTML5 Canvas, and the Web Crypto API. Your source code, JWT tokens, production credentials, and confidential PDF contracts never leave your device.`;
});

const ctaText = computed(() => {
  if (copy.value) {
    return copy.value.cta.lead;
  }
  if (isAr.value) {
    return '\u062C\u0631\u0651\u0628 \u0628\u062F\u064A\u0644 DevTol \u0627\u0644\u0622\u0646:';
  }
  return 'Try the DevTol alternative now:';
});

const ctaSuffix = computed(() => {
  if (copy.value) {
    return copy.value.cta.suffix;
  }
  if (isAr.value) {
    return '\u0645\u062C\u0627\u0646\u064A \u0648\u062E\u0627\u0635 \u0648\u0628\u062F\u0648\u0646 \u062A\u0633\u062C\u064A\u0644.';
  }
  return 'free, private, and no sign-up required.';
});

const tableHeaders = computed(() => {
  if (copy.value) {
    return [...copy.value.tableHeaders];
  }
  if (isAr.value) {
    return ['\u0627\u0644\u0645\u0639\u064A\u0627\u0631 \u0627\u0644\u062A\u0642\u0646\u064A', 'DevTol (devtol.online)'];
  }
  return ['Capability & Security Metric', 'DevTol (devtol.online)'];
});

const faqHeading = computed(() => {
  if (copy.value) {
    return copy.value.faqHeading;
  }
  return isAr.value ? '\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629' : 'Frequently Asked Questions';
});

const notFoundText = computed(() => {
  if (copy.value) {
    return copy.value.notFound;
  }
  return {
    heading: 'Comparison not found',
    back: isAr.value ? '\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629' : 'Back to Home',
  };
});
</script>

<template>
  <div
    v-if="comparison"
    class="mx-auto max-w-4xl px-5 py-8 pb-20"
    :dir="isAr ? 'rtl' : 'ltr'"
  >
    <section class="seo-comparison-section">
      <h1 class="mb-4 text-3xl text-slate-900 font-extrabold leading-tight tracking-tight sm:text-4xl dark:text-white">
        {{ pageTitle }}
      </h1>

      <p class="mb-6 text-base text-slate-600 leading-relaxed dark:text-slate-300">
        {{ pageDescription }}
      </p>

      <h2 class="mb-3 text-2xl text-slate-900 font-bold dark:text-white">
        {{ introHeading }}
      </h2>

      <p class="mb-6 text-sm text-slate-600 leading-relaxed dark:text-slate-400" v-html="introBodyHtml" />

      <table
        class="seo-comparison-table mb-6 w-full border-collapse border border-slate-300"
        style="margin: 1.5rem 0;"
      >
        <thead>
          <tr class="bg-slate-50 dark:bg-neutral-800/80">
            <th class="border border-slate-300 p-3 text-slate-900 font-bold dark:border-neutral-600 dark:text-white" :class="isAr ? 'text-right' : 'text-left'">
              {{ tableHeaders[0] }}
            </th>
            <th class="border border-slate-300 p-3 text-emerald-700 font-bold dark:border-neutral-600 dark:text-emerald-400" :class="isAr ? 'text-right' : 'text-left'">
              {{ tableHeaders[1] }}
            </th>
            <th class="border border-slate-300 p-3 text-slate-700 font-bold dark:border-neutral-600 dark:text-slate-300" :class="isAr ? 'text-right' : 'text-left'">
              {{ competitor }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, idx) in comparisonRows" :key="idx">
            <td class="border border-slate-300 p-3 text-slate-800 font-semibold dark:border-neutral-600 dark:text-slate-200">
              <strong>{{ row.metric }}</strong>
            </td>
            <td class="border border-slate-300 p-3 text-emerald-700 dark:border-neutral-600 dark:text-emerald-400">
              {{ row.devtol }}
            </td>
            <td class="border border-slate-300 p-3 text-slate-600 dark:border-neutral-600 dark:text-slate-400">
              {{ row.competitor }}
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section
      v-if="competitorCopy"
      class="vs-competitor-detail border-t border-slate-200 pt-8 dark:border-neutral-800"
    >
      <h2 class="mb-3 text-2xl text-slate-900 font-bold dark:text-white">
        {{ competitorCopy.deepDive.heading }}
      </h2>
      <p
        v-for="(paragraph, idx) in competitorCopy.deepDive.paragraphs"
        :key="`detail-${idx}`"
        class="mb-4 text-sm text-slate-600 leading-relaxed dark:text-slate-400"
      >
        {{ paragraph }}
      </p>
      <ul class="vs-competitor-facts">
        <li
          v-for="(fact, idx) in competitorCopy.deepDive.bullets"
          :key="`fact-${idx}`"
          class="mb-3 text-sm text-slate-600 leading-relaxed dark:text-slate-400"
        >
          <strong class="text-slate-900 dark:text-white">{{ fact.label }}:</strong>
          {{ fact.text }}
        </li>
      </ul>
    </section>

    <section
      v-if="competitorCopy"
      class="vs-competitor-verdict border-t border-slate-200 pt-8 dark:border-neutral-800"
    >
      <h2 class="mb-4 text-2xl text-slate-900 font-bold dark:text-white">
        {{ competitorCopy.verdict.heading }}
      </h2>
      <div class="grid gap-6 sm:grid-cols-2">
        <div class="vs-competitor-verdict-devtol">
          <h3 class="mb-2 text-base text-emerald-700 font-bold dark:text-emerald-400">
            {{ competitorCopy.verdict.devtol.lead }}
          </h3>
          <ul
            class="list-disc text-sm text-slate-600 leading-relaxed dark:text-slate-400"
            :class="isAr ? 'pr-5' : 'pl-5'"
          >
            <li
              v-for="(item, idx) in competitorCopy.verdict.devtol.items"
              :key="`devtol-${idx}`"
              class="mb-2"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="vs-competitor-verdict-other">
          <h3 class="mb-2 text-base text-slate-800 font-bold dark:text-slate-200">
            {{ competitorCopy.verdict.competitor.lead }}
          </h3>
          <ul
            class="list-disc text-sm text-slate-600 leading-relaxed dark:text-slate-400"
            :class="isAr ? 'pr-5' : 'pl-5'"
          >
            <li
              v-for="(item, idx) in competitorCopy.verdict.competitor.items"
              :key="`other-${idx}`"
              class="mb-2"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <p class="mt-6 text-base text-slate-700 dark:text-slate-300">
      {{ ctaText }}
      <a :href="toolHref" class="text-emerald-600 font-bold dark:text-emerald-400 hover:underline" style="color: #059669; font-weight: 700;">
        {{ toolLabel }}
      </a>
      &mdash; {{ ctaSuffix }}
    </p>

    <section class="mt-12 border-t border-slate-200 pt-8 dark:border-neutral-800">
      <h2 class="mb-6 text-2xl text-slate-900 font-bold dark:text-white">
        {{ faqHeading }}
      </h2>
      <div class="space-y-4">
        <div
          v-for="(faq, idx) in faqs"
          :key="idx"
          class="border border-slate-200 rounded-xl bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          <h3 class="mb-2 text-base text-slate-900 font-bold dark:text-white">
            {{ faq.question }}
          </h3>
          <p class="text-sm text-slate-600 leading-relaxed dark:text-slate-400">
            {{ faq.answer }}
          </p>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="mx-auto max-w-4xl px-5 py-20 text-center">
    <h1 class="text-2xl text-slate-900 font-bold dark:text-white">
      {{ notFoundText.heading }}
    </h1>
    <a href="/" class="mt-4 inline-block text-emerald-600 dark:text-emerald-400 hover:underline">
      {{ notFoundText.back }}
    </a>
  </div>
</template>
