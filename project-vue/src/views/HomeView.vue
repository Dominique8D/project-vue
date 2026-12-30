<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PianoMark from '../components/icons/PianoMark.vue'

const { t } = useI18n()
</script>

<template>
  <main id="home" class="landing">
    <section class="landing__casing" aria-labelledby="landing-title">
      <PianoMark class="landing__piano" />
      <h1 id="landing-title">{{ t('home.tagline') }}</h1>
      <div class="landing__keyboard" aria-hidden="true">
        <span v-for="key in 14" :key="key" class="landing__key" />
      </div>
    </section>
  </main>
</template>
