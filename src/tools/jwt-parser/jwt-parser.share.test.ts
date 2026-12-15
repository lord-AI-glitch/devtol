import { describe, expect, it } from 'vitest';
import JwtParser from './jwt-parser.vue';
import { mountShareTool, pathAndQueryOf, queryOf } from '@/composable/shareLinkHarness';
import { encodeShareState } from '@/utils/shareUrl';

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

describe('jwt-parser shareable url state', () => {
  it('restores the token from a ?jwt= param', async () => {
    const { tool } = await mountShareTool(JwtParser, { initialUrl: `/jwt-parser?jwt=${encodeShareState(token)}` });

    expect(tool.vm.rawJwt).to.eql(token);
  });

  it('keeps working with no query at all (plain tool url)', async () => {
    const { tool, router } = await mountShareTool(JwtParser, { initialUrl: '/jwt-parser' });

    expect(tool.vm.rawJwt).to.include('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    expect(Object.keys(router.currentRoute.value.query)).to.eql([]);
  });

  it('writes the token back into the url while the user types, without a reload', async () => {
    const { tool, router, setQuery } = await mountShareTool(JwtParser, { initialUrl: '/jwt-parser' });
    expect(router.currentRoute.value.query.jwt).toBeUndefined();

    const other = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MjQyNDI0In0.abcdefghij_klmnopqrstuvwx';
    await setQuery({ rawJwt: other });

    expect(router.currentRoute.value.query.jwt).to.eql(encodeShareState(other));
    expect(tool.vm.rawJwt).to.eql(other);
  });

  it('copies a link that reproduces the same token in a clean context', async () => {
    // a distinct token is used because a value equal to the component default is
    // documented as unshareable (see the limitation in src/utils/shareUrl.ts)
    const shared = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MjQyNDI0In0.abcdefghij_klmnopqrstuvwx';
    const first = await mountShareTool(JwtParser, { initialUrl: '/jwt-parser' });
    await first.setQuery({ rawJwt: shared });
    expect(first.router.currentRoute.value.query.jwt).to.eql(encodeShareState(shared));

    await first.clickCopyShareLink();
    const url = first.copied.at(-1) as string;
    expect(url).toBeDefined();
    expect(queryOf(url).get('jwt')).to.eql(encodeShareState(shared));

    const second = await mountShareTool(JwtParser, { initialUrl: pathAndQueryOf(url) });
    expect(second.tool.vm.rawJwt).to.eql(shared);
  });

  it('renders the copy-link button with the translated label', async () => {
    const { tool } = await mountShareTool(JwtParser, { initialUrl: '/jwt-parser', locale: 'ar' });

    expect(tool.get('[data-test-id="copy-share-link"]').text()).to.eql('نسخ الرابط');
  });
});
