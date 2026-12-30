<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PianoMark from '../components/icons/PianoMark.vue'

const { t } = useI18n()
</script>

<template>
  <main class="intro-message">
    <section class="intro-message__panel" aria-labelledby="intro-title">
      <PianoMark class="intro-message__piano" />
      <div class="intro-message__copy">
        <h1 id="intro-title">{{ t('intro.title') }}</h1>
        <p>{{ t('intro.message') }}</p>
      </div>
    </section>
  </main>
</template>
