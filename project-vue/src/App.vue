<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import HelloWorld from './components/HelloWorld.vue'
import { SUPPORTED_LOCALES, type AppLocale } from './i18n'

const { t, locale } = useI18n()

function onLocaleChange(event: Event) {
  const target = event.target as HTMLSelectElement
  locale.value = target.value as AppLocale
}
</script>

<template>
  <header>
    <img :alt="t('app.brandAlt')" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld :msg="t('hello.heading')" />

      <div class="locale-switcher">
        <label class="locale-label" for="locale-select">{{ t('app.languageLabel') }}</label>
        <select id="locale-select" class="locale-select" :value="locale" @change="onLocaleChange">
          <option v-for="loc in SUPPORTED_LOCALES" :key="loc" :value="loc">
            {{ loc.toUpperCase() }}
          </option>
        </select>
      </div>

      <nav :aria-label="t('app.nav.label')">
        <RouterLink to="/">{{ t('app.nav.home') }}</RouterLink>
        <RouterLink to="/about">{{ t('app.nav.about') }}</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

.locale-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  font-size: 0.875rem;
}

.locale-label {
  color: var(--color-text);
}

.locale-select {
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  background: var(--color-background);
  color: var(--color-text);
  font: inherit;
}

.locale-select:focus-visible,
nav a:focus-visible {
  outline: 2px solid hsla(160, 100%, 37%, 1);
  outline-offset: 2px;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  .locale-switcher {
    width: 100%;
    margin-top: 0.5rem;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
