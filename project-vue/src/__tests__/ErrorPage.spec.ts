 
import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import ErrorPageView from '../views/ErrorPageView.vue'
import { APP_ROUTES } from '../router/routes'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  titleEn: 'Oops',
  descriptionEn: 'This page is unavailable.',
  homeLinkEn: 'Back to home',
  titleNl: 'Oeps',
  descriptionNl: 'Deze pagina is niet beschikbaar.',
  homeLinkNl: 'Terug naar home',
} as const
const TEST_SELECTOR = {
  page: '.error-page',
  title: '#error-page-title',
  description: '.error-page__description',
  homeLink: '.error-page__home-link',
} as const
const TEST_PATH = {
  unknown: '/a-page-that-does-not-exist',
  home: '/',
} as const
const TEST_VALUE = {
  localeEn: 'en',
  localeNl: 'nl',
  statusCode: '404',
} as const

async function mountErrorPage(locale: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: APP_ROUTES,
  })
  await router.push(TEST_PATH.unknown)
  await router.isReady()

  const i18n = createI18n({
    legacy: false,
    locale,
    messages: { en, nl },
  })

  return {
    wrapper: mount(ErrorPageView, {
      global: {
        plugins: [router, i18n],
      },
    }),
    router,
  }
}

describe('Generic error page', () => {
  it('renders the English not-found state and returns home', async () => {
    const { wrapper, router } = await mountErrorPage(TEST_VALUE.localeEn)

    expect(wrapper.find(TEST_SELECTOR.page).exists()).toBe(true)
    expect(wrapper.find(TEST_SELECTOR.title).text()).toBe(TEST_COPY.titleEn)
    expect(wrapper.find(TEST_SELECTOR.description).text()).toBe(TEST_COPY.descriptionEn)
    expect(wrapper.find(TEST_SELECTOR.homeLink).text()).toBe(TEST_COPY.homeLinkEn)
    expect(wrapper.find('.error-page__code').text()).toBe(TEST_VALUE.statusCode)

    await wrapper.find(TEST_SELECTOR.homeLink).trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.path).toBe(TEST_PATH.home)
    wrapper.unmount()
  })

  it('renders the Dutch not-found state', async () => {
    const { wrapper } = await mountErrorPage(TEST_VALUE.localeNl)

    expect(wrapper.find(TEST_SELECTOR.title).text()).toBe(TEST_COPY.titleNl)
    expect(wrapper.find(TEST_SELECTOR.description).text()).toBe(TEST_COPY.descriptionNl)
    expect(wrapper.find(TEST_SELECTOR.homeLink).text()).toBe(TEST_COPY.homeLinkNl)
    wrapper.unmount()
  })
})
