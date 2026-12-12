<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import {
  SCENARIO_HEADING,
  SCENARIO_LABELS,
  SCENARIO_LABELS_AR,
  localizedPath,
  resolveScenarioNav,
} from '@/seo/scenario-links';

const route = useRoute();
const { t, te, locale } = useI18n();

const nav = computed(() => resolveScenarioNav(route.path));
const isArabic = computed(() => locale.value === 'ar');
const heading = computed(() => SCENARIO_HEADING[locale.value] ?? SCENARIO_HEADING.en);

function translate(key: string, fallback: string = ''): string {
  return te(key) ? String(t(key)) : fallback;
}

// Locales publish scenario page titles under `pages:`, keyed by the full path slug.
// English and Arabic have no `pages:` block, so those fall back to the label tables.
const links = computed(() => {
  const current = nav.value;
  if (!current) {
    return [];
  }

  return [
    {
      href: localizedPath(current.parent, current.lang),
      label: translate(`tools.${current.parent}.title`, current.parent),
      isParent: true,
    },
    ...current.siblings.map(path => ({
      href: localizedPath(path, current.lang),
      label: translate(`pages.${path}.title`, isArabic.value ? SCENARIO_LABELS_AR[path] : SCENARIO_LABELS[path]),
      isParent: false,
    })),
  ];
});
</script>

<template>
  <nav
    v-if="links.length > 0"
    class="scenario-links related-tools mx-auto mt-12 max-w-850px px-4"
    data-test-id="scenario-links"
    :aria-label="heading"
  >
    <h3 class="border-t-2 border-slate-200 pt-6 text-lg text-slate-900 font-bold dark:border-neutral-800 dark:text-white">
      {{ heading }}
    </h3>
    <div class="mt-4 flex flex-wrap gap-3">
      <RouterLink
        v-for="link in links"
        :key="link.href"
        :to="link.href"
        class="border rounded-xl px-4 py-2 text-sm transition-colors duration-200"
        :class="link.isParent
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300'
          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-slate-200'"
        data-test-id="scenario-link"
      >
        {{ link.label }}
      </RouterLink>
    </div>
  </nav>
</template>
