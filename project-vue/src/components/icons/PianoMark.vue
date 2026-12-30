<script setup lang="ts">
const PIANO_WHITE_KEYS = [
  { note: 'C', hasBlackKeyAfter: true },
  { note: 'D', hasBlackKeyAfter: true },
  { note: 'E', hasBlackKeyAfter: false },
  { note: 'F', hasBlackKeyAfter: true },
  { note: 'G', hasBlackKeyAfter: true },
  { note: 'A', hasBlackKeyAfter: true },
  { note: 'B', hasBlackKeyAfter: false },
] as const
</script>

<template>
  <div class="piano-mark" aria-hidden="true">
    <div class="piano-mark__keybed">
      <span
        v-for="key in PIANO_WHITE_KEYS"
        :key="key.note"
        class="piano-mark__key"
        :class="{ 'piano-mark__key--black-after': key.hasBlackKeyAfter }"
      />
    </div>
  </div>
</template>
