import { createI18n } from 'vue-i18n'
import en from './locales/en'
import nl from './locales/nl'

export const SUPPORTED_LOCALES = ['en', 'nl'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

export function isAppLocale(value: unknown): value is AppLocale {
  return typeof value === 'string' &&
    SUPPORTED_LOCALES.includes(value as AppLocale)
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    nl,
  },
})

export function setLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
}
