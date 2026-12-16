import { describe, expect, it } from 'vitest';
import Base64StringConverter from '@/tools/base64-string-converter/base64-string-converter.vue';
import HashText from '@/tools/hash-text/hash-text.vue';
import JsonViewer from '@/tools/json-viewer/json-viewer.vue';
import JwtParser from '@/tools/jwt-parser/jwt-parser.vue';
import RegexTester from '@/tools/regex-tester/regex-tester.vue';
import { mountShareTool } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

// Regression guard for the live report of 2026-12-16 (inbox/2026-12-16-qoder-devtol-sharelink-restore-fix.md).
//
// Two defects are reproduced here, both measured against the shipped PR #38 build:
//   1. A shared link opened by a returning visitor showed the tool's OWN stored state:
//      the mount-time restore fired the sync watcher, which rewrote `?text=` with the
//      stale value and injected params the link never carried (`?encoding=Hex`).
//   2. A hand-written param (not the canonical base64url the copy button emits) decoded
//      to null and was dropped, so `?text=devtol-share-test` rendered an empty field.
const STALE = 'PREVIOUS TYPED TEXT';

describe('share link restore beats stored state and keeps the url intact', () => {
  it('hash-text: restores a hand-written text param even when localStorage is stale', async () => {
    const { tool, router } = await mountShareTool(HashText, {
      initialUrl: '/hash-text?text=devtol-share-test',
      seedStorage: { 'hash-text:clear-text': STALE, 'hash-text:encoding': 'Hex' },
    });

    expect(tool.vm.clearText).to.eql('devtol-share-test');
    expect(router.currentRoute.value.query.text).to.eql('devtol-share-test');
  });

  it('hash-text: the shared link keeps its params instead of gaining the stored defaults', async () => {
    const { tool, router } = await mountShareTool(HashText, {
      initialUrl: `/hash-text?text=${encodeShareState('from the link')}`,
      seedStorage: { 'hash-text:clear-text': STALE, 'hash-text:encoding': 'Base64' },
    });

    expect(tool.vm.clearText).to.eql('from the link');
    // `encoding` was absent from the link, so it must stay absent from the url
    expect(router.currentRoute.value.query).to.eql({ text: encodeShareState('from the link') });
  });

  it('hash-text: a canonical param still restores when the stored copy disagrees', async () => {
    const { tool, router } = await mountShareTool(HashText, {
      initialUrl: `/hash-text?text=${encodeShareState('shared')}&encoding=Base64url`,
      seedStorage: { 'hash-text:clear-text': STALE, 'hash-text:encoding': 'Hex' },
    });

    expect(tool.vm.clearText).to.eql('shared');
    expect(tool.vm.encoding).to.eql('Base64url');
    expect(router.currentRoute.value.query.encoding).to.eql('Base64url');
  });

  it('base64-string-converter: text param wins over the stored text', async () => {
    const { tool, router } = await mountShareTool(Base64StringConverter, {
      initialUrl: '/base64-string-converter?text=a-hand-written-value',
      seedStorage: { 'base64-string-converter:text-input': STALE },
    });

    expect(tool.vm.textInput).to.eql('a-hand-written-value');
    expect(router.currentRoute.value.query.text).to.eql('a-hand-written-value');
  });

  it('json-prettify: input param wins over the stored json and keeps indent absent', async () => {
    const shared = '{"a":1}';
    const { tool, router } = await mountShareTool(JsonViewer, {
      initialUrl: `/json-prettify?input=${encodeShareState(shared)}`,
      seedStorage: { 'json-prettify:raw-json': STALE, 'json-prettify:indent-size': '2' },
    });

    expect(tool.vm.rawJson).to.eql(shared);
    expect(Object.keys(router.currentRoute.value.query)).to.eql(['input']);
  });

  it('jwt-parser: token param wins over the stored token', async () => {
    const token = 'header.payload.signature';
    const { tool, router } = await mountShareTool(JwtParser, {
      initialUrl: `/jwt-parser?jwt=${token}`,
      seedStorage: { 'jwt-parser:raw-jwt': STALE },
    });

    expect(tool.vm.rawJwt).to.eql(token);
    expect(router.currentRoute.value.query.jwt).to.eql(token);
  });

  it('regex-tester: pattern and text params win over stored state, flags stay out of the url', async () => {
    // `regex` is a plain string param, `text` is the base64url one
    const pattern = encodeURIComponent('\\d+');
    const { tool, router } = await mountShareTool(RegexTester, {
      initialUrl: `/regex-tester?regex=${pattern}&text=${encodeShareState('abc123')}`,
      seedStorage: { 'regex-tester:regex': STALE, 'regex-tester:text': STALE, 'regex-tester:flags': 'dgsu' },
    });

    expect(tool.vm.regex).to.eql('\\d+');
    expect(tool.vm.text).to.eql('abc123');
    expect(Object.keys(router.currentRoute.value.query)).to.eql(['regex', 'text']);
  });

  it('a plain tool url still restores from storage without touching the url', async () => {
    const { tool, router } = await mountShareTool(HashText, {
      initialUrl: '/hash-text',
      seedStorage: { 'hash-text:clear-text': STALE },
    });

    expect(tool.vm.clearText).to.eql(STALE);
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });
});
