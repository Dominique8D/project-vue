<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import GospelPopup from './components/GospelPopup.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'

const { t, locale } = useI18n()
const gospelPopupOpen = ref(false)

watch(
  locale,
  (value) => {
    document.documentElement.lang = value
    document.title = t('app.brand.name')
  },
  { immediate: true },
)
</script>

<template>
  <div class="site-root">
    <div class="site-shell" :inert="gospelPopupOpen">
      <header class="site-header">
        <RouterLink class="site-brand" to="/" :aria-label="t('app.brand.name')">
          <span class="site-brand__humble">{{ t('app.brand.humble') }}</span>
          <span class="site-brand__piano">{{ t('app.brand.piano') }}</span>
        </RouterLink>

        <nav class="site-navigation" :aria-label="t('app.nav.label')">
          <RouterLink class="site-navigation__key" to="/">{{ t('app.nav.home') }}</RouterLink>
          <RouterLink class="site-navigation__key" to="/intro">{{ t('app.nav.intro') }}</RouterLink>
        </nav>

        <div class="site-tools">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </header>

      <RouterView />
    </div>

    <GospelPopup v-model:open="gospelPopupOpen" />
  </div>
</template>
