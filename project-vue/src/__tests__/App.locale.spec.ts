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
      { path: '/', component: HomeView },
      { path: '/intro', component: IntroMessageView },
    ],
  })
  await router.push('/')
  await router.isReady()

  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    messages: { en, nl },
  })
  const wrapper = mount(App, {
    global: {
      plugins: [createPinia(), router, i18n],
    },
  })

  return wrapper
}

describe('HumblePiano site shell', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
    setSystemTheme(false)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('navigates between the home and intro pages', async () => {
    const wrapper = await mountApp()

    expect(wrapper.findAll('.site-navigation a').map((link) => link.text())).toEqual([
      'Home',
      'Intro',
    ])
    expect(wrapper.find('.site-brand').text()).toBe('HumblePiano')
    expect(document.title).toBe('HumblePiano')
    expect(wrapper.find('.landing h1').text()).toBe(
      'Welcome to HumblePiano',
    )
    expect(wrapper.find('.landing__subtitle').text()).toBe(
      'Feel free to try out the piano and have fun.',
    )

    await wrapper.find('.site-navigation a[href="/intro"]').trigger('click')
    await flushPromises()
    expect(wrapper.find('.intro-message h1').text()).toBe('Welcome to HumblePiano')

    await wrapper.find('.site-navigation a[href="/"]').trigger('click')
    await flushPromises()
    expect(wrapper.find('.landing').exists()).toBe(true)
    wrapper.unmount()
  })

  it('switches localized copy and keeps the document language in sync', async () => {
    const wrapper = await mountApp()

    await wrapper.find('.language-switcher__trigger').trigger('click')
    await wrapper.find('[role="menuitemradio"][aria-checked="false"]').trigger('click')

    expect(wrapper.find('.landing h1').text()).toBe(
      'Welkom bij HumblePiano',
    )
    expect(wrapper.find('.landing__subtitle').text()).toBe(
      'Probeer de piano gerust uit en veel plezier.',
    )
    expect(wrapper.find('.site-navigation').text()).toContain('Intro')
    expect(document.documentElement.lang).toBe('nl')
    expect(wrapper.find('.language-switcher__trigger').attributes('aria-label')).toBe(
      'Taal: Nederlands',
    )
    expect(wrapper.find('.language-switcher__trigger').text()).not.toContain('Nederlands')
    wrapper.unmount()
  })

  it('shows local flags and supports keyboard navigation in the language menu', async () => {
    const wrapper = await mountApp()
    document.body.appendChild(wrapper.element)
    const trigger = wrapper.find('.language-switcher__trigger')

    expect(trigger.find('.language-switcher__flag').attributes('src')).toBe(
      'https://flagcdn.com/gb.svg',
    )
    await trigger.trigger('keydown', { key: 'ArrowDown' })

    const items = wrapper.findAll('[role="menuitemradio"]')
    expect(items.map((item) => item.text())).toEqual(['English', 'Dutch'])
    expect(
      items.map((item) => item.find('.language-switcher__flag').attributes('src')),
    ).toEqual([
      'https://flagcdn.com/gb.svg',
      'https://flagcdn.com/nl.svg',
    ])
    expect(document.activeElement).toBe(items[0].element)

    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(items[1].element)

    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'Escape' })
    expect(document.activeElement).toBe(trigger.element)
    wrapper.unmount()
    wrapper.element.remove()
  })

  it('starts with the system theme and remembers a manual selection', async () => {
    setSystemTheme(true)
    const wrapper = await mountApp()

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(wrapper.find('.theme-switcher').attributes('aria-label')).toBe('Switch to light mode')

    await wrapper.find('.theme-switcher').trigger('click')

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(window.localStorage.getItem('humble-piano-theme')).toBe('light')
    wrapper.unmount()

    const refreshedPage = await mountApp()
    expect(document.documentElement.dataset.theme).toBe('light')
    refreshedPage.unmount()
  })
})
