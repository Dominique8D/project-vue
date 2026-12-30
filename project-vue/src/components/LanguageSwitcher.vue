<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, type AppLocale } from '../i18n'

const { t, locale } = useI18n()

function isAppLocale(value: string): value is AppLocale {
  return SUPPORTED_LOCALES.some((supportedLocale) => supportedLocale === value)
}

function onLocaleChange(event: Event) {
  const target = event.target as HTMLSelectElement
  if (isAppLocale(target.value)) {
    locale.value = target.value
  }
}
</script>

<template>
  <label class="language-switcher" for="locale-select">
    <span class="language-switcher__label">{{ t('app.languageLabel') }}</span>
    <select id="locale-select" :value="locale" @change="onLocaleChange">
      <option v-for="loc in SUPPORTED_LOCALES" :key="loc" :value="loc">
        {{ loc.toUpperCase() }}
      </option>
    </select>
    <svg class="language-switcher__chevron" aria-hidden="true" viewBox="0 0 16 16">
      <path d="m3 6 5 5 5-5" />
    </svg>
  </label>
</template>
