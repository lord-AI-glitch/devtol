import { type LocationQuery, useRoute, useRouter } from 'vue-router';
import { useMessage } from 'naive-ui';
import { useCopy } from '@/composable/copy';
import { translate } from '@/plugins/i18n.plugin';

export { MAX_SHARE_URL_LENGTH, useShareLink };

// Links longer than this are not copied: they break in chats, emails and
// messaging apps. The tool itself stays usable — only sharing is refused.
const MAX_SHARE_URL_LENGTH = 6000;

// PRIVACY DECISION (task 2026-12-15-brari-devtol-shareable-url-to-qoder)
//
// Why the link carries the state: every tool here is client-side, so the only
// way to hand a result to a colleague is to hand them the input. The link is
// built in the browser from the current route and copied to the clipboard.
// Nothing is uploaded to build it, no shortener service is called, and no state
// leaves the page except through the URL the user chooses to paste somewhere.
//
// When a tool must NOT do this: the URL is readable by anyone who sees it, so
// a tool whose state is a live credential (a session token, an API key, a
// password) should keep the state out of the link, or ask before adding it.
// jwt-parser carries a token because parsing a token is the tool's purpose and
// the user picks the recipient; a tool that merely happens to accept a secret
// as an incidental field should not share that field. Per-tool opt-in lives at
// the call site, so the decision stays visible next to the state it exposes.
//
// The state is also kept in the tool's own localStorage key, so a link that is
// too long to share still leaves the tool working for the person who typed it.

// Builds a shareable link for the current tool page (locale prefix preserved)
// from the current route's query merged with the state the caller provides,
// and copies it to the clipboard. Everything stays client-side: the link
// only carries the state, nothing is sent to a server.
function useShareLink(buildQuery: () => Record<string, string | undefined>) {
  const route = useRoute();
  const router = useRouter();
  const { copy } = useCopy();
  const message = useMessage();

  async function copyShareLink() {
    const query: LocationQuery = { ...route.query };

    for (const [key, value] of Object.entries(buildQuery())) {
      if (value === undefined || value === '') {
        delete query[key];
      }
      else {
        query[key] = value;
      }
    }

    const href = router.resolve({ path: route.path, query }).href;
    const url = `${window.location.origin}${href}`;

    if (url.length > MAX_SHARE_URL_LENGTH) {
      message.warning(translate('shareLink.tooLong'));
      return;
    }

    await copy(url, { notificationMessage: translate('shareLink.copied') });
  }

  return { copyShareLink };
}
