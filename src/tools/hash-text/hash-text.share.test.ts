import { describe, expect, it } from 'vitest';
import HashText from './hash-text.vue';
import { mountShareTool, pathAndQueryOf, queryOf } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

const text = 'نص للاختبار hello';

describe('hash-text shareable url state', () => {
  it('restores text and encoding from the url', async () => {
    const { tool } = await mountShareTool(HashText, {
      initialUrl: `/hash-text?text=${encodeShareState(text)}&encoding=Base64`,
    });

    expect(tool.vm.clearText).to.eql(text);
    expect(tool.vm.encoding).to.eql('Base64');
  });

  it('keeps working with a plain tool url', async () => {
    const { tool, router } = await mountShareTool(HashText, { initialUrl: '/hash-text' });

    expect(tool.vm.clearText).to.eql('');
    expect(tool.vm.encoding).to.eql('Hex');
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });

  it('syncs the text and the digest encoding into the url', async () => {
    const { router, setQuery } = await mountShareTool(HashText, { initialUrl: '/hash-text' });

    await setQuery({ clearText: text, encoding: 'Bin' });

    expect(router.currentRoute.value.query.text).to.eql(encodeShareState(text));
    expect(router.currentRoute.value.query.encoding).to.eql('Bin');
  });

  it('copies a link that reproduces the same state in a clean context', async () => {
    const first = await mountShareTool(HashText, { initialUrl: '/hash-text' });
    await first.setQuery({ clearText: text, encoding: 'Base64url' });

    await first.clickCopyShareLink();
    const params = queryOf(first.copied.at(-1) as string);
    expect(params.get('text')).to.eql(encodeShareState(text));
    expect(params.get('encoding')).to.eql('Base64url');

    const second = await mountShareTool(HashText, { initialUrl: pathAndQueryOf(first.copied.at(-1) as string) });
    expect(second.tool.vm.clearText).to.eql(text);
    expect(second.tool.vm.encoding).to.eql('Base64url');
  });

  it('renders the copy-link button with the translated label', async () => {
    const { tool } = await mountShareTool(HashText, { initialUrl: '/hash-text', locale: 'ar' });

    expect(tool.get('[data-test-id="copy-share-link"]').text()).to.eql('نسخ الرابط');
  });
});
