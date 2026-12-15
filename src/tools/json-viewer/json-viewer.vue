<script setup lang="ts">
import JSON5 from 'json5';
import { formatJson } from './json.models';
import { withDefaultOnError } from '@/utils/defaults';
import { useValidation } from '@/composable/validation';
import { useQueryParamOrStorage } from '@/composable/queryParams';
import { useShareLink } from '@/composable/shareLink';
import { encodeShareState } from '@/utils/shareUrl';
import TextareaCopyable from '@/components/TextareaCopyable.vue';

const inputElement = ref<HTMLElement>();

// the raw input is shareable: it syncs to ?input= (base64url) so a link
// reproduces the exact input — except empty input or the default value, which
// cannot be shared (see the limitation in src/utils/shareUrl.ts);
// settings sync too, but only when they differ from the defaults, so links for
// a plain prettify stay short
const rawJson = useQueryParamOrStorage({ name: 'input', storageName: 'json-prettify:raw-json', defaultValue: '{"hello": "world", "foo": "bar"}', transformer: 'base64url' });
const indentSize = useQueryParamOrStorage({ name: 'indent', storageName: 'json-prettify:indent-size', defaultValue: 3 });
const sortKeys = useQueryParamOrStorage({ name: 'sort', storageName: 'json-prettify:sort-keys', defaultValue: true });
const { copyShareLink } = useShareLink(() => ({
  input: encodeShareState(rawJson.value),
  indent: indentSize.value === 3 ? undefined : String(indentSize.value),
  sort: sortKeys.value ? undefined : 'false',
}));
const { t } = useI18n();
const cleanJson = computed(() => withDefaultOnError(() => formatJson({ rawJson, indentSize, sortKeys }), ''));

const rawJsonValidation = useValidation({
  source: rawJson,
  rules: [
    {
      validator: v => v === '' || JSON5.parse(v),
      message: 'Provided JSON is not valid.',
    },
  ],
});
</script>

<template>
  <div style="flex: 0 0 100%">
    <div style="margin: 0 auto; max-width: 600px" flex justify-center gap-3>
      <n-form-item label="Sort keys :" label-placement="left" label-width="100">
        <n-switch v-model:value="sortKeys" />
      </n-form-item>
      <n-form-item label="Indent size :" label-placement="left" label-width="100" :show-feedback="false">
        <n-input-number v-model:value="indentSize" min="0" max="10" style="width: 100px" />
      </n-form-item>
    </div>
  </div>

  <n-form-item
    label="Your raw JSON"
    :feedback="rawJsonValidation.message"
    :validation-status="rawJsonValidation.status"
  >
    <c-input-text
      ref="inputElement"
      v-model:value="rawJson"
      placeholder="Paste your raw JSON here..."
      rows="20"
      multiline
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      monospace
    />
  </n-form-item>
  <div mb-3 flex justify-end>
    <n-button size="small" secondary data-test-id="copy-share-link" @click="copyShareLink">
      {{ t('shareLink.copyLink') }}
    </n-button>
  </div>
  <n-form-item label="Prettified version of your JSON">
    <TextareaCopyable :value="cleanJson" language="json" :follow-height-of="inputElement" />
  </n-form-item>
</template>

<style lang="less" scoped>
.result-card {
  position: relative;
  .copy-button {
    position: absolute;
    top: 10px;
    right: 10px;
  }
}
</style>
