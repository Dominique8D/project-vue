<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PianoTool from '../components/PianoTool.vue'

const { t } = useI18n()
</script>

<template>
  <main id="home" class="landing">
    <section class="landing__casing" aria-labelledby="landing-title">
      <h1 id="landing-title">{{ t('home.tagline') }}</h1>
      <PianoTool />
    </section>
  </main>
</template>
