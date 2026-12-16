import { createPinia, setActivePinia } from 'pinia';
import { flushPromises, mount } from '@vue/test-utils';
import { defineComponent, h, nextTick } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { NMessageProvider } from 'naive-ui';
import { i18n, loadLocale } from '@/plugins/i18n.plugin';

/**
 * Test-only mount harness for the shareable-URL buttons of the tools.
 * It is imported exclusively by `*.test.ts` files, never by app code.
 *
 * Each mount is isolated: localStorage is cleared first, so any state the
 * component shows afterwards can only come from the URL it was mounted with.
 */
export async function mountShareTool(
  component: Parameters<typeof h>[0],
  { initialUrl = '/tool', locale = 'en', seedStorage = {} }: { initialUrl?: string; locale?: string; seedStorage?: Record<string, string> } = {},
) {
  localStorage.clear();
  for (const [key, value] of Object.entries(seedStorage)) {
    localStorage.setItem(key, value);
  }
  await loadLocale(locale);
  i18n.global.locale.value = locale;

  const copied: string[] = [];
  Object.defineProperty(window.navigator, 'clipboard', {
    configurable: true,
    value: { writeText: async (text: string) => copied.push(text) },
  });

  const pinia = createPinia();
  setActivePinia(pinia);

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div/>' } }],
  });
  await router.push(initialUrl);
  await router.isReady();

  const Host = defineComponent({ render: () => h(NMessageProvider, null, { default: () => h(component) }) });
  // `shadow-root` is registered by vue-shadow-dom at app boot; the regex visualizer
  // is not what these tests cover, so it is stubbed to keep the output readable.
  const wrapper = mount(Host, { global: { plugins: [pinia, router, i18n], stubs: { 'shadow-root': true } } });
  const tool = wrapper.findComponent(component as never);
  await flushPromises();

  async function clickCopyShareLink() {
    const button = tool.get('[data-test-id="copy-share-link"]');
    await button.trigger('click');
    await flushPromises();
    await nextTick();
    await flushPromises();
  }

  async function setQuery(patch: Record<string, unknown>) {
    Object.entries(patch).forEach(([key, value]) => {
      (tool.vm as Record<string, unknown>)[key] = value;
    });
    await nextTick();
    await flushPromises();
    await nextTick();
    await flushPromises();
  }

  return { wrapper, tool, router, copied, clickCopyShareLink, setQuery };
}

export function queryOf(url: string) {
  return new URL(url).searchParams;
}

export function pathAndQueryOf(url: string) {
  const parsed = new URL(url);
  return `${parsed.pathname}${parsed.search}`;
}
