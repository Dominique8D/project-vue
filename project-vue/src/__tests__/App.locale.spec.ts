import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import App from '../App.vue'
import { APP_ROUTES } from '../router/routes'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  homeNav: 'Home',
  blogNav: 'Blog',
  brand: 'HumblePiano',
  homeTitleEn: 'Welcome to HumblePiano',
  homeSubtitleEn: 'Feel free to try out the piano and have fun.',
  blogTitleEn: 'Blog',
  blogEmptyStateEn: 'No posts yet. Check back soon.',
  homeTitleNl: 'Welkom bij HumblePiano',
  homeSubtitleNl: 'Probeer de piano gerust uit. Veel plezier.',
  dutchLanguageLabel: 'Taal: Nederlands',
  englishLanguage: 'English',
  dutchLanguage: 'Dutch',
  themeLightLabel: 'Switch to light mode',
} as const
const TEST_SELECTOR = {
  navigationLinks: '.site-navigation a',
  blogLink: '.site-navigation a[href="/blog"]',
  homeLink: '.site-navigation a[href="/"]',
  brand: '.site-brand',
  landing: '.landing',
  landingTitle: '.landing h1',
  landingSubtitle: '.landing__subtitle',
  blogTitle: '.blog-page h1',
  blogEmptyState: '.blog-empty',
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
  combinedQueryPath: '/?lang=nl&mode=light',
  trackedQueryPath: '/?ref=campaign',
  blogPath: '/blog',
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
  trackingValue: 'campaign',
} as const
const TEST_QUERY = {
  trackedLanguageLight: {
    ref: TEST_VALUE.trackingValue,
    lang: TEST_VALUE.localeNl,
    mode: TEST_VALUE.selectedThemeLight,
  },
  trackedLanguageDark: {
    ref: TEST_VALUE.trackingValue,
    lang: TEST_VALUE.localeNl,
    mode: TEST_VALUE.selectedThemeDark,
  },
} as const
const TEST_EVENT = {
  click: 'click',
  keydown: 'keydown',
  arrowDown: 'ArrowDown',
  escape: 'Escape',
} as const
function setSystemTheme(isDark: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: isDark })),
  )
}

async function mountApp(path: string = TEST_VALUE.homePath) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: APP_ROUTES,
  })
  await router.push(path)
  await router.isReady()

  const i18n = createI18n({
    legacy: false,
    locale: TEST_VALUE.localeEn,
    messages: { en, nl },
  })
  return {
    wrapper: mount(App, {
      global: {
        plugins: [createPinia(), router, i18n],
      },
    }),
    router,
  }
}

describe('HumblePiano site shell', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute(TEST_VALUE.themeAttribute)
    document.documentElement.style.colorScheme = TEST_VALUE.empty
    setSystemTheme(TEST_VALUE.false)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('navigates between the home and blog pages', async () => {
    const { wrapper } = await mountApp()

    expect(wrapper.findAll(TEST_SELECTOR.navigationLinks).map((link) => link.text())).toEqual([
      TEST_COPY.homeNav,
      TEST_COPY.blogNav,
    ])
    expect(wrapper.find(TEST_SELECTOR.brand).text()).toBe(TEST_COPY.brand)
    expect(document.title).toBe(TEST_COPY.brand)
    expect(wrapper.find(TEST_SELECTOR.landingTitle).text()).toBe(TEST_COPY.homeTitleEn)
    expect(wrapper.find(TEST_SELECTOR.landingSubtitle).text()).toBe(TEST_COPY.homeSubtitleEn)

    await wrapper.find(TEST_SELECTOR.blogLink).trigger(TEST_EVENT.click)
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.blogTitle).text()).toBe(TEST_COPY.blogTitleEn)
    expect(wrapper.find(TEST_SELECTOR.blogEmptyState).text()).toBe(TEST_COPY.blogEmptyStateEn)

    await wrapper.find(TEST_SELECTOR.homeLink).trigger(TEST_EVENT.click)
    await flushPromises()
    expect(wrapper.find(TEST_SELECTOR.landing).exists()).toBe(TEST_VALUE.true)
    wrapper.unmount()
  })

  it('switches localized copy and keeps the document language in sync', async () => {
    const { wrapper } = await mountApp()

    await wrapper.find(TEST_SELECTOR.languageTrigger).trigger(TEST_EVENT.click)
    await wrapper.find(TEST_SELECTOR.uncheckedLanguageItem).trigger(TEST_EVENT.click)

    expect(wrapper.find(TEST_SELECTOR.landingTitle).text()).toBe(TEST_COPY.homeTitleNl)
    expect(wrapper.find(TEST_SELECTOR.landingSubtitle).text()).toBe(TEST_COPY.homeSubtitleNl)
    expect(wrapper.find(TEST_SELECTOR.navigation).text()).toContain(TEST_COPY.blogNav)
    expect(document.documentElement.lang).toBe(TEST_VALUE.localeNl)
    expect(wrapper.find(TEST_SELECTOR.languageTrigger).attributes(TEST_ATTRIBUTE.ariaLabel)).toBe(
      TEST_COPY.dutchLanguageLabel,
    )
    expect(wrapper.find(TEST_SELECTOR.languageTrigger).text()).not.toContain(
      TEST_COPY.dutchLanguage,
    )
    wrapper.unmount()
  })

  it('supports locale and theme URL parameters', async () => {
    const { wrapper } = await mountApp(TEST_VALUE.combinedQueryPath)

    expect(wrapper.find(TEST_SELECTOR.landingTitle).text()).toBe(TEST_COPY.homeTitleNl)
    expect(document.documentElement.lang).toBe(TEST_VALUE.localeNl)
    expect(document.documentElement.dataset.theme).toBe(TEST_VALUE.selectedThemeLight)
    expect(window.localStorage.getItem(TEST_VALUE.themeStorageKey)).toBeNull()
    wrapper.unmount()
  })

  it('updates the URL when the visitor changes language or theme', async () => {
    const { wrapper, router } = await mountApp(TEST_VALUE.trackedQueryPath)

    await wrapper.find(TEST_SELECTOR.languageTrigger).trigger(TEST_EVENT.click)
    await wrapper.find(TEST_SELECTOR.uncheckedLanguageItem).trigger(TEST_EVENT.click)
    await flushPromises()

    expect(router.currentRoute.value.query).toEqual(TEST_QUERY.trackedLanguageLight)

    await wrapper.find(TEST_SELECTOR.themeSwitcher).trigger(TEST_EVENT.click)
    await flushPromises()

    expect(router.currentRoute.value.query).toEqual(TEST_QUERY.trackedLanguageDark)
    wrapper.unmount()
  })

  it('shows local flags and supports keyboard navigation in the language menu', async () => {
    const { wrapper } = await mountApp()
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

  it('starts with the system theme and remembers a manual selection', async () => {
    setSystemTheme(TEST_VALUE.true)
    const { wrapper } = await mountApp()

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

    const { wrapper: refreshedPage } = await mountApp()
    expect(document.documentElement.dataset.theme).toBe(TEST_VALUE.selectedThemeLight)
    refreshedPage.unmount()
  })
})
