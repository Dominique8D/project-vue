<script setup lang="ts">
import { computed } from 'vue'
import type { AppLocale } from '../i18n'

const FLAG_BASE_URL = 'https://flagcdn.com'
const FLAG_CODES: Record<AppLocale, string> = {
  en: 'gb',
  nl: 'nl',
}

const props = defineProps<{
  locale: AppLocale
}>()

const flagUrl = computed(() => `${FLAG_BASE_URL}/${FLAG_CODES[props.locale]}.svg`)
</script>

<template>
  <img
    class="language-switcher__flag"
    :src="flagUrl"
    alt=""
    aria-hidden="true"
    draggable="false"
  />
</template>
