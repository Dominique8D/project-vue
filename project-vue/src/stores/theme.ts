import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type ThemeMode = 'light' | 'dark'

const storageKey = 'humble-piano-theme'

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark'
}

function getInitialTheme(): ThemeMode {
  const savedTheme = window.localStorage.getItem(storageKey)
  if (isThemeMode(savedTheme)) {
    return savedTheme
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>(getInitialTheme())

  watch(
    mode,
    (value) => {
      document.documentElement.dataset.theme = value
      document.documentElement.style.colorScheme = value
    },
    { immediate: true },
  )

  function toggle() {
    const nextMode = mode.value === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem(storageKey, nextMode)
    mode.value = nextMode
  }

  return { mode, toggle }
})
