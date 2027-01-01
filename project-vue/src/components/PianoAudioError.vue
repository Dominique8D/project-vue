<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <p class="piano-tool__error" role="alert">{{ message }}</p>
</template>
