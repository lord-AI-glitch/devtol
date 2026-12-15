import { describe, expect, it } from 'vitest';
import RegexTester from './regex-tester.vue';
import { mountShareTool, pathAndQueryOf, queryOf } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

const pattern = '\\d{3}-\\d{4}';
const subject = 'call 555-0142 or 555-0199';

describe('regex-tester shareable url state', () => {
  it('restores pattern, text and flags from the url', async () => {
    const { tool } = await mountShareTool(RegexTester, {
      initialUrl: `/regex-tester?regex=${encodeURIComponent(pattern)}&text=${encodeShareState(subject)}&flags=dgim`,
    });

    expect(tool.vm.regex).to.eql(pattern);
    expect(tool.vm.text).to.eql(subject);
    expect(tool.vm.ignoreCase).to.eql(true);
    expect(tool.vm.multiline).to.eql(true);
  });

  it('keeps working with a plain tool url', async () => {
    const { tool, router } = await mountShareTool(RegexTester, { initialUrl: '/regex-tester' });

    expect(tool.vm.regex).to.eql('');
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });

  it('syncs the pattern and the text into the url as the user types', async () => {
    const { router, setQuery } = await mountShareTool(RegexTester, { initialUrl: '/regex-tester' });

    await setQuery({ regex: pattern, text: subject });

    expect(router.currentRoute.value.query.regex).to.eql(pattern);
    expect(router.currentRoute.value.query.text).to.eql(encodeShareState(subject));
  });

  it('copies a link that reproduces the same state in a clean context', async () => {
    const first = await mountShareTool(RegexTester, { initialUrl: '/regex-tester' });
    await first.setQuery({ regex: pattern, text: subject });

    await first.clickCopyShareLink();
    const url = first.copied.at(-1) as string;
    const params = queryOf(url);
    expect(params.get('regex')).to.eql(pattern);
    expect(params.get('text')).to.eql(encodeShareState(subject));
    expect(params.get('flags')).to.eql(first.tool.vm.flagsString);

    const second = await mountShareTool(RegexTester, { initialUrl: pathAndQueryOf(url) });
    expect(second.tool.vm.regex).to.eql(pattern);
    expect(second.tool.vm.text).to.eql(subject);
    expect(second.tool.vm.results.length).to.eql(first.tool.vm.results.length);
  });

  it('renders the copy-link button with the translated label', async () => {
    const { tool } = await mountShareTool(RegexTester, { initialUrl: '/regex-tester', locale: 'ar' });

    expect(tool.get('[data-test-id="copy-share-link"]').text()).to.eql('نسخ الرابط');
  });
});
