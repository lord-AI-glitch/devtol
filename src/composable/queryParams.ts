import { useRouteQuery } from '@vueuse/router';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStorage } from '@vueuse/core';
import { decodeShareState, encodeShareState } from '@/utils/shareUrl';

export { useQueryParam, useQueryParamOrStorage };

// Maximum length (in characters) of an encoded value that is auto-synced to the
// URL. Longer values stay in storage only, so shared links remain pasteable;
// the "Copy link" button applies its own (higher) guard when building a link.
const MAX_AUTO_SYNC_LENGTH = 2000;

const transformers = {
  number: {
    fromQuery: (value: string) => Number(value),
    toQuery: (value: number) => String(value),
    fromLiteral: (_value: string) => null,
  },
  string: {
    fromQuery: (value: string) => value,
    toQuery: (value: string) => value,
    fromLiteral: (value: string) => value,
  },
  boolean: {
    fromQuery: (value: string) => value.toLowerCase() === 'true',
    toQuery: (value: boolean) => (value ? 'true' : 'false'),
    fromLiteral: (_value: string) => null,
  },
  object: {
    fromQuery: (value: string) => {
      return JSON.parse(value);
    },
    toQuery: (value: object) => JSON.stringify(value),
    fromLiteral: (_value: string) => null,
  },
  // URL-safe base64 of UTF-8 text, for sharing tool input as a link.
  // fromQuery returns null for anything that is not a canonical encoding, and the
  // literal param text is then used as the value, so a hand-written link such as
  // ?text=my-note still shows what it names instead of being dropped.
  base64url: {
    fromQuery: (value: string) => decodeShareState(value),
    toQuery: (value: string) => encodeShareState(value),
    fromLiteral: (value: string) => value,
  },
};

type TransformerName = keyof typeof transformers;
type Transformer = (typeof transformers)[TransformerName];

function isReadable(value: unknown) {
  return value !== null && value !== undefined && !(typeof value === 'number' && Number.isNaN(value));
}

// A link is opened on purpose, so a param it carries is the state to restore:
// present values win over stored state even when they are empty or equal to the
// default. Returns undefined only when the link says nothing about this param,
// or says something this transformer cannot turn into a value.
function readSharedParam<T>(raw: unknown, transformer: Transformer) {
  if (typeof raw !== 'string') {
    return undefined;
  }

  let decoded: unknown;
  try {
    decoded = transformer.fromQuery(raw);
  }
  catch {
    decoded = null;
  }
  if (isReadable(decoded)) {
    return decoded as T;
  }

  const literal = transformer.fromLiteral(raw);

  return isReadable(literal) ? literal as T : undefined;
}

function getTransformer<T>({ defaultValue, transformer: transformerName }: { defaultValue: T; transformer?: TransformerName }) {
  if (transformerName) {
    return transformers[transformerName];
  }

  const type = typeof defaultValue;
  return transformers[type as keyof typeof transformers] ?? transformers.string;
}

function useQueryParam<T>({ name, defaultValue, transformer: transformerName }: { name: string; defaultValue: T; transformer?: TransformerName }) {
  const transformer = getTransformer({ defaultValue, transformer: transformerName });

  const proxy = useRouteQuery(name, transformer.toQuery(defaultValue as never));

  return computed<T>({
    get() {
      return (transformer.fromQuery(proxy.value) ?? defaultValue) as unknown as T;
    },
    set(value) {
      const encoded = transformer.toQuery(value as never);
      // over-long values are not synced to the URL (writing the default
      // removes the param); see MAX_AUTO_SYNC_LENGTH
      proxy.value = encoded.length > MAX_AUTO_SYNC_LENGTH ? transformer.toQuery(defaultValue as never) : encoded;
    },
  });
}

function useQueryParamOrStorage<T>({ name, storageName, defaultValue, transformer: transformerName }: { name: string; storageName: string; defaultValue: T; transformer?: TransformerName }) {
  const transformer = getTransformer({ defaultValue, transformer: transformerName });

  const storageRef = useStorage(storageName, defaultValue);
  const proxyDefaultValue = transformer.toQuery(defaultValue as never);
  const proxy = useRouteQuery(name, proxyDefaultValue);

  const shared = readSharedParam<T>(useRoute()?.query?.[name], transformer);
  const initial = shared ?? storageRef.value;

  if (shared !== undefined) {
    // the link is the newest intent, so it also becomes the stored state
    storageRef.value = shared as never;
  }

  // The ref is created at its restored value and the watcher is registered after
  // it, so mounting never runs the sync below. That sync used to run during mount
  // and wrote the visitor's stored state over the params of the link being opened,
  // which blanked the shared input and rewrote the address in the bar.
  const r = ref(initial);

  watch(r,
    (value) => {
      const encoded = transformer.toQuery(value as never);
      // over-long values stay in storage only (see MAX_AUTO_SYNC_LENGTH);
      // writing the default value removes the param from the URL
      proxy.value = encoded.length > MAX_AUTO_SYNC_LENGTH ? proxyDefaultValue : encoded;
      storageRef.value = value as never;
    },
    { deep: true });

  return r;
}
