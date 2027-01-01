import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import App from '../App.vue'
import HomeView from '../views/HomeView.vue'
import IntroMessageView from '../views/IntroMessageView.vue'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  suiteName: 'HumblePiano site shell',
  homeNav: 'Home',
  introNav: 'Intro',
  brand: 'HumblePiano',
  homeTitleEn: 'Welcome to HumblePiano',
  homeSubtitleEn: 'Feel free to try out the piano and have fun.',
  homeTitleNl: 'Welkom bij HumblePiano',
  homeSubtitleNl: 'Probeer de piano gerust uit en veel plezier.',
  dutchLanguageLabel: 'Taal: Nederlands',
  englishLanguage: 'English',
  dutchLanguage: 'Dutch',
  themeLightLabel: 'Switch to light mode',
} as const
const TEST_SELECTOR = {
  navigationLinks: '.site-navigation a',
  introLink: '.site-navigation a[href="/intro"]',
  homeLink: '.site-navigation a[href="/"]',
  brand: '.site-brand',
  landing: '.landing',
  landingTitle: '.landing h1',
  landingSubtitle: '.landing__subtitle',
  introTitle: '.intro-message h1',
  navigation: '.site-navigation',
  languageTrigger: '.language-switcher__trigger',
  uncheckedLanguageItem: '[role="menuitemradio"][aria-checked="false"]',
  languageFlag: '.language-switcher__flag',
  languageMenu: '[role="menu"]',
  languageMenuItems: '[role="menuitemradio"]',
  themeSwitcher: '.theme-switcher',
} as const
const TEST_ATTRIBUTE = {
  ariaLabel: 'aria-label',
  source: 'src',
} as const
const TEST_VALUE = {
  homePath: '/',
  introPath: '/intro',
  localeEn: 'en',
  localeNl: 'nl',
  themeAttribute: 'data-theme',
  themeStorageKey: 'humble-piano-theme',
  englishFlagUrl: 'https://flagcdn.com/gb.svg',
  dutchFlagUrl: 'https://flagcdn.com/nl.svg',
  selectedThemeDark: 'dark',
  selectedThemeLight: 'light',
  empty: '',
  firstItemIndex: 0,
  secondItemIndex: 1,
  true: true,
  false: false,
} as const
const TEST_EVENT = {
  click: 'click',
  keydown: 'keydown',
  arrowDown: 'ArrowDown',
  escape: 'Escape',
} as const
const TEST_CASE = {
  navigation: 'navigates between the home and intro pages',
  locale: 'switches localized copy and keeps the document language in sync',
  languageKeyboard: 'shows local flags and supports keyboard navigation in the language menu',
  theme: 'starts with the system theme and remembers a manual selection',
} as const

function setSystemTheme(isDark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: isDark })),
  )
}

async function mountApp() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: TEST_VALUE.homePath, component: HomeView },
      { path: TEST_VALUE.introPath, component: IntroMessageView },
    ],
  })
  await router.push(TEST_VALUE.homePath)
  await router.isReady()

  const i18n = createI18n({
    legacy: false,
    locale: TEST_VALUE.localeEn,
    messages: { en, nl },
  })
  return mount(App, {
    global: {
      plugins: [createPinia(), router, i18n],
    },
  })
}

describe(TEST_COPY.suiteName, () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute(TEST_VALUE.themeAttribute)
    document.documentElement.style.colorScheme = TEST_VALUE.empty
    setSystemTheme(TEST_VALUE.false)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it(TEST_CASE.navigation, async () => {
    const wrapper = await mountApp()

    expect(wrapper.findAll(TEST_SELECTOR.navigationLinks).map((link) => link.text())).toEqual([
      TEST_COPY.homeNav,
      TEST_COPY.introNav,
    ])
    expect(wrapper.find(TEST_SELECTOR.brand).text()).toBe(TEST_COPY.brand)
    expect(document.title).toBe(TEST_COPY.brand)
    expect(wrapper.find(TEST_SELECTOR.landingTitle).text()).toBe(TEST_COPY.homeTitleEn)
    expect(wrapper.find(TEST_SELECTOR.landingSubtitle).text()).toBe(TEST_COPY.homeSubtitleEn)

    await wrapper.find(TEST_SELECTOR.introLink).trigger(TEST_EVENT.click)
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.introTitle).text()).toBe(TEST_COPY.homeTitleEn)

    await wrapper.find(TEST_SELECTOR.homeLink).trigger(TEST_EVENT.click)
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.landing).exists()).toBe(TEST_VALUE.true)
    wrapper.unmount()
  })

  it(TEST_CASE.locale, async () => {
    const wrapper = await mountApp()

    await wrapper.find(TEST_SELECTOR.languageTrigger).trigger(TEST_EVENT.click)
    await wrapper.find(TEST_SELECTOR.uncheckedLanguageItem).trigger(TEST_EVENT.click)

    expect(wrapper.find(TEST_SELECTOR.landingTitle).text()).toBe(TEST_COPY.homeTitleNl)
    expect(wrapper.find(TEST_SELECTOR.landingSubtitle).text()).toBe(TEST_COPY.homeSubtitleNl)
    expect(wrapper.find(TEST_SELECTOR.navigation).text()).toContain(TEST_COPY.introNav)
    expect(document.documentElement.lang).toBe(TEST_VALUE.localeNl)
    expect(wrapper.find(TEST_SELECTOR.languageTrigger).attributes(TEST_ATTRIBUTE.ariaLabel)).toBe(
      TEST_COPY.dutchLanguageLabel,
    )
    expect(wrapper.find(TEST_SELECTOR.languageTrigger).text()).not.toContain(
      TEST_COPY.dutchLanguage,
    )
    wrapper.unmount()
  })

  it(TEST_CASE.languageKeyboard, async () => {
    const wrapper = await mountApp()
    document.body.appendChild(wrapper.element)
    const trigger = wrapper.find(TEST_SELECTOR.languageTrigger)

    expect(trigger.find(TEST_SELECTOR.languageFlag).attributes(TEST_ATTRIBUTE.source)).toBe(
      TEST_VALUE.englishFlagUrl,
    )
    await trigger.trigger(TEST_EVENT.keydown, { key: TEST_EVENT.arrowDown })

    const items = wrapper.findAll(TEST_SELECTOR.languageMenuItems)
    expect(items.map((item) => item.text())).toEqual([
      TEST_COPY.englishLanguage,
      TEST_COPY.dutchLanguage,
    ])
    expect(
      items.map((item) => item.find(TEST_SELECTOR.languageFlag).attributes(TEST_ATTRIBUTE.source)),
    ).toEqual([TEST_VALUE.englishFlagUrl, TEST_VALUE.dutchFlagUrl])
    expect(document.activeElement).toBe(items[TEST_VALUE.firstItemIndex].element)

    await wrapper.find(TEST_SELECTOR.languageMenu).trigger(TEST_EVENT.keydown, {
      key: TEST_EVENT.arrowDown,
    })
    expect(document.activeElement).toBe(items[TEST_VALUE.secondItemIndex].element)

    await wrapper.find(TEST_SELECTOR.languageMenu).trigger(TEST_EVENT.keydown, {
      key: TEST_EVENT.escape,
    })
    expect(document.activeElement).toBe(trigger.element)
    wrapper.unmount()
    wrapper.element.remove()
  })

  it(TEST_CASE.theme, async () => {
    setSystemTheme(TEST_VALUE.true)
    const wrapper = await mountApp()

    expect(document.documentElement.dataset.theme).toBe(TEST_VALUE.selectedThemeDark)
    expect(wrapper.find(TEST_SELECTOR.themeSwitcher).attributes(TEST_ATTRIBUTE.ariaLabel)).toBe(
      TEST_COPY.themeLightLabel,
    )

    await wrapper.find(TEST_SELECTOR.themeSwitcher).trigger(TEST_EVENT.click)

    expect(document.documentElement.dataset.theme).toBe(TEST_VALUE.selectedThemeLight)
    expect(window.localStorage.getItem(TEST_VALUE.themeStorageKey)).toBe(
      TEST_VALUE.selectedThemeLight,
    )
    wrapper.unmount()

    const refreshedPage = await mountApp()
    expect(document.documentElement.dataset.theme).toBe(TEST_VALUE.selectedThemeLight)
    refreshedPage.unmount()
  })
})
