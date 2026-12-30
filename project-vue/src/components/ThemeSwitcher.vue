<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '../stores/theme'
import ThemeModeIcon from './icons/ThemeModeIcon.vue'

const { t } = useI18n()
const theme = useThemeStore()
</script>

<template>
  <button
    class="theme-switcher"
    type="button"
    :aria-label="theme.mode === 'dark' ? t('app.theme.light') : t('app.theme.dark')"
    :aria-pressed="theme.mode === 'dark'"
    @click="theme.toggle()"
  >
    <ThemeModeIcon :mode="theme.mode" />
  </button>
</template>
