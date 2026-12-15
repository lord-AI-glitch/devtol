import { describe, expect, it } from 'vitest';
import Base64Converter from './base64-string-converter.vue';
import { mountShareTool, pathAndQueryOf, queryOf } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

const plain = 'مرحبا بالعالم - hello';
const encoded = '4bmy2Ycg2K3YoSA0gMOwMGFsZW0=';

describe('base64-string-converter shareable url state', () => {
  it('restores both directions and the url-safe switches from the url', async () => {
    const { tool } = await mountShareTool(Base64Converter, {
      initialUrl: `/base64-string-converter?text=${encodeShareState(plain)}&base64=${encodeShareState(encoded)}&encodeUrlSafe=true&decodeUrlSafe=true`,
    });

    expect(tool.vm.textInput).to.eql(plain);
    expect(tool.vm.base64Input).to.eql(encoded);
    expect(tool.vm.encodeUrlSafe).to.eql(true);
    expect(tool.vm.decodeUrlSafe).to.eql(true);
  });

  it('keeps working with a plain tool url', async () => {
    const { tool, router } = await mountShareTool(Base64Converter, { initialUrl: '/base64-string-converter' });

    expect(tool.vm.textInput).to.eql('');
    expect(tool.vm.encodeUrlSafe).to.eql(false);
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });

  it('syncs every field into the url as the user changes it', async () => {
    const { router, setQuery } = await mountShareTool(Base64Converter, { initialUrl: '/base64-string-converter' });

    await setQuery({ textInput: plain, base64Input: encoded, decodeUrlSafe: true });

    expect(router.currentRoute.value.query.text).to.eql(encodeShareState(plain));
    expect(router.currentRoute.value.query.base64).to.eql(encodeShareState(encoded));
    expect(router.currentRoute.value.query.decodeUrlSafe).to.eql('true');
  });

  it('copies a link that reproduces the same state in a clean context', async () => {
    const first = await mountShareTool(Base64Converter, { initialUrl: '/base64-string-converter' });
    await first.setQuery({ textInput: plain, encodeUrlSafe: true });

    await first.clickCopyShareLink();
    const params = queryOf(first.copied.at(-1) as string);
    expect(params.get('text')).to.eql(encodeShareState(plain));
    expect(params.get('encodeUrlSafe')).to.eql('true');

    const second = await mountShareTool(Base64Converter, { initialUrl: pathAndQueryOf(first.copied.at(-1) as string) });
    expect(second.tool.vm.textInput).to.eql(plain);
    expect(second.tool.vm.encodeUrlSafe).to.eql(true);
    // the encode output is derived, so the link reproduces it too
    expect(second.tool.vm.base64Output).to.eql(first.tool.vm.base64Output);
  });

  it('renders the copy-link button with the translated label', async () => {
    const { tool } = await mountShareTool(Base64Converter, { initialUrl: '/base64-string-converter', locale: 'ar' });

    expect(tool.get('[data-test-id="copy-share-link"]').text()).to.eql('نسخ الرابط');
  });
});
