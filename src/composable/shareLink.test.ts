import { describe, expect, it } from 'vitest';
import { defineComponent } from 'vue';
import { useShareLink } from './shareLink';
import { mountShareTool, queryOf } from './shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';
import { i18n, loadLocale } from '@/plugins/i18n.plugin';

function probe(buildQuery: () => Record<string, string | undefined>) {
  return defineComponent({
    setup() {
      const { copyShareLink } = useShareLink(buildQuery);
      return { copyShareLink };
    },
    template: '<button data-test-id="copy-share-link" @click="copyShareLink">share</button>',
  });
}

describe('useShareLink', () => {
  it('copies the current path and query, so a locale prefix survives in the link', async () => {
    const { copied, clickCopyShareLink } = await mountShareTool(
      probe(() => ({ input: encodeShareState('hello') })),
      { initialUrl: '/ar/json-formatter?keep=1' },
    );

    await clickCopyShareLink();
    const url = new URL(copied.at(-1) as string);

    expect(url.pathname).to.eql('/ar/json-formatter');
    expect(queryOf(url.href).get('keep')).to.eql('1');
    expect(queryOf(url.href).get('input')).to.eql(encodeShareState('hello'));
  });

  it('drops keys the caller reports as empty or undefined instead of leaving them blank', async () => {
    const { copied, clickCopyShareLink } = await mountShareTool(
      probe(() => ({ present: 'x', blank: '', missing: undefined })),
      { initialUrl: '/tools' },
    );

    await clickCopyShareLink();
    const params = queryOf(copied.at(-1) as string);

    expect(params.get('present')).to.eql('x');
    expect(params.has('blank')).to.eql(false);
    expect(params.has('missing')).to.eql(false);
  });

  it('refuses to copy a state whose link is over the share limit', async () => {
    const { copied, clickCopyShareLink } = await mountShareTool(
      probe(() => ({ input: 'y'.repeat(9000) })),
      { initialUrl: '/tools' },
    );

    await clickCopyShareLink();

    expect(copied).to.eql([]);
  });

  it('names the refusal and the confirmation in the active language', async () => {
    await loadLocale('ar');
    i18n.global.locale.value = 'ar';

    const keys = ['shareLink.copyLink', 'shareLink.tooLong', 'shareLink.copied'];
    for (const key of keys) {
      expect(i18n.global.te(key, 'ar')).to.eql(true);
      expect(i18n.global.t(key)).to.not.match(/[A-Za-z]{3}/);
    }

    i18n.global.locale.value = 'en';
    expect(i18n.global.t('shareLink.copyLink')).to.eql('Copy link');
  });
});
