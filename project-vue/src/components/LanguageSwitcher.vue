<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES, type AppLocale } from '../i18n'
import LanguageFlag from './LanguageFlag.vue'

const LANGUAGE_LABEL_KEYS: Record<AppLocale, string> = {
  en: 'app.languageEnglish',
  nl: 'app.languageDutch',
}

const { t, locale } = useI18n()
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const menu = ref<HTMLUListElement | null>(null)
const isOpen = ref(false)
const menuId = useId()

const selectedLocale = computed<AppLocale>(() =>
  SUPPORTED_LOCALES.find((supportedLocale) => supportedLocale === locale.value) ??
  SUPPORTED_LOCALES[0],
)
const languageOptions = computed(() =>
  SUPPORTED_LOCALES.map((value) => ({
    value,
    label: t(LANGUAGE_LABEL_KEYS[value]),
  })),
)

function focusMenuItem(index: number) {
  const items = menu.value?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')
  if (!items?.length) return
  items[(index + items.length) % items.length]?.focus()
}

async function openMenu(position: 'first' | 'last' | 'selected' = 'selected') {
  isOpen.value = true
  await nextTick()

  const selectedIndex = SUPPORTED_LOCALES.indexOf(selectedLocale.value)
  const targetIndex =
    position === 'first'
      ? 0
      : position === 'last'
        ? SUPPORTED_LOCALES.length - 1
        : selectedIndex
  focusMenuItem(targetIndex)
}

function closeMenu(returnFocus = false) {
  isOpen.value = false
  if (returnFocus) {
    void nextTick(() => trigger.value?.focus())
  }
}

function toggleMenu() {
  if (isOpen.value) {
    closeMenu()
  } else {
    void openMenu()
  }
}

function selectLocale(value: AppLocale) {
  locale.value = value
  closeMenu(true)
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    void openMenu('first')
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    void openMenu('last')
  } else if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault()
    closeMenu(true)
  }
}

function onMenuKeydown(event: KeyboardEvent) {
  const items = Array.from(
    menu.value?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
  )
  const currentIndex = items.findIndex((item) => item === document.activeElement)

  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu(true)
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusMenuItem(currentIndex + 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusMenuItem(currentIndex - 1)
  } else if (event.key === 'Home') {
    event.preventDefault()
    focusMenuItem(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    focusMenuItem(items.length - 1)
  }
}

function onFocusout(event: FocusEvent) {
  const nextTarget = event.relatedTarget
  if (nextTarget instanceof Node && root.value?.contains(nextTarget)) return
  closeMenu()
}

function onDocumentPointerdown(event: PointerEvent) {
  const target = event.target
  if (target instanceof Node && root.value?.contains(target)) return
  closeMenu()
}

onMounted(() => document.addEventListener('pointerdown', onDocumentPointerdown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointerdown))
</script>

<template>
  <div ref="root" class="language-switcher" @focusout="onFocusout">
    <button
      ref="trigger"
      class="language-switcher__trigger"
      type="button"
      aria-haspopup="menu"
      :aria-expanded="isOpen"
      :aria-controls="menuId"
      :aria-label="`${t('app.languageLabel')}: ${t(LANGUAGE_LABEL_KEYS[selectedLocale])}`"
      @click="toggleMenu"
      @keydown="onTriggerKeydown"
    >
      <LanguageFlag :locale="selectedLocale" />
      <svg class="language-switcher__chevron" aria-hidden="true" viewBox="0 0 16 16">
        <path d="m3 6 5 5 5-5" />
      </svg>
    </button>

    <ul
      :id="menuId"
      ref="menu"
      v-show="isOpen"
      class="language-switcher__menu"
      role="menu"
      :aria-label="t('app.languageLabel')"
      @keydown="onMenuKeydown"
    >
      <li v-for="option in languageOptions" :key="option.value" role="none">
        <button
          class="language-switcher__option"
          type="button"
          role="menuitemradio"
          :aria-checked="option.value === selectedLocale"
          :tabindex="option.value === selectedLocale ? 0 : -1"
          @click="selectLocale(option.value)"
        >
          <LanguageFlag :locale="option.value" />
          <span>{{ option.label }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>
