<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import GospelPopup from './components/GospelPopup.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import { isAppLocale } from './i18n'
import { NAVIGATION_ROUTES } from './router/routes'
import { useThemeStore } from './stores/theme'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const theme = useThemeStore()
const gospelPopupOpen = ref(false)

watch(
  () => [route.query.lang, route.query.mode] as const,
  ([lang, mode]) => {
    if (typeof lang === 'string' && isAppLocale(lang)) {
      locale.value = lang
    }
    if (mode === 'light' || mode === 'dark') {
      theme.setMode(mode, false)
    }
  },
  { immediate: true },
)

watch(
  () => [locale.value, theme.mode] as const,
  ([lang, mode]) => {
    if (route.query.lang === lang && route.query.mode === mode) return

    void router.replace({
      query: {
        ...route.query,
        lang,
        mode,
      },
    })
  },
)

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
        <RouterLink
          class="site-brand"
          :to="{ path: '/', query: route.query }"
          :aria-label="t('app.brand.name')"
        >
          <span class="site-brand__humble">{{ t('app.brand.humble') }}</span>
          <span class="site-brand__piano">{{ t('app.brand.piano') }}</span>
        </RouterLink>

        <nav class="site-navigation" :aria-label="t('app.nav.label')">
          <RouterLink
            v-for="navRoute in NAVIGATION_ROUTES"
            :key="navRoute.name"
            class="site-navigation__key"
            :to="{ path: navRoute.path, query: route.query }"
          >
            {{ t(navRoute.labelKey) }}
          </RouterLink>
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
