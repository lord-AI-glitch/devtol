import { describe, expect, it } from 'vitest';
import JsonViewer from './json-viewer.vue';
import { mountShareTool, pathAndQueryOf, queryOf } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

const input = '{"b": 1, "a": [1, 2, 3], "c": "x"}';

describe('json-viewer shareable url state', () => {
  it('restores input and settings from the url', async () => {
    const { tool } = await mountShareTool(JsonViewer, {
      initialUrl: `/json-prettify?input=${encodeShareState(input)}&indent=2&sort=false`,
    });

    expect(tool.vm.rawJson).to.eql(input);
    expect(tool.vm.indentSize).to.eql(2);
    expect(tool.vm.sortKeys).to.eql(false);
  });

  it('keeps working with a plain tool url', async () => {
    const { tool, router } = await mountShareTool(JsonViewer, { initialUrl: '/json-prettify' });

    expect(tool.vm.rawJson).to.include('"hello"');
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });

  it('syncs input, indent and sort into the url as the user changes them', async () => {
    const { router, setQuery } = await mountShareTool(JsonViewer, { initialUrl: '/json-prettify' });

    await setQuery({ rawJson: input, indentSize: 2, sortKeys: false });

    expect(router.currentRoute.value.query.input).to.eql(encodeShareState(input));
    expect(router.currentRoute.value.query.indent).to.eql('2');
    expect(router.currentRoute.value.query.sort).to.eql('false');
  });

  it('copies a link that reproduces the whole state in a clean context', async () => {
    const first = await mountShareTool(JsonViewer, { initialUrl: '/json-prettify' });
    await first.setQuery({ rawJson: input, indentSize: 4, sortKeys: false });

    await first.clickCopyShareLink();
    const url = first.copied.at(-1) as string;
    const params = queryOf(url);
    expect(params.get('input')).to.eql(encodeShareState(input));
    expect(params.get('indent')).to.eql('4');
    expect(params.get('sort')).to.eql('false');

    const second = await mountShareTool(JsonViewer, { initialUrl: pathAndQueryOf(url) });
    expect(second.tool.vm.rawJson).to.eql(input);
    expect(second.tool.vm.indentSize).to.eql(4);
    expect(second.tool.vm.sortKeys).to.eql(false);
  });

  it('omits settings left at their defaults, so a plain link stays short', async () => {
    const first = await mountShareTool(JsonViewer, { initialUrl: '/json-prettify' });
    await first.setQuery({ rawJson: input });

    await first.clickCopyShareLink();
    const params = queryOf(first.copied.at(-1) as string);

    expect(params.get('input')).to.eql(encodeShareState(input));
    expect(params.has('indent')).to.eql(false);
    expect(params.has('sort')).to.eql(false);
  });

  it('renders the copy-link button with the translated label', async () => {
    const { tool } = await mountShareTool(JsonViewer, { initialUrl: '/json-prettify', locale: 'ar' });

    expect(tool.get('[data-test-id="copy-share-link"]').text()).to.eql('نسخ الرابط');
  });
});
