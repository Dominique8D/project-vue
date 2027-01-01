<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { APP_ROUTE_NAMES } from '../router/routeConstants'

const { t } = useI18n()
</script>

<template>
  <main class="error-page" aria-labelledby="error-page-title">
    <section class="error-page__panel">
      <p class="error-page__code" aria-hidden="true">404</p>
      <h1 id="error-page-title">{{ t('error.title') }}</h1>
      <p class="error-page__description">{{ t('error.description') }}</p>
      <RouterLink class="error-page__home-link" :to="{ name: APP_ROUTE_NAMES.home }">
        {{ t('error.homeLink') }}
      </RouterLink>
    </section>
  </main>
</template>
