import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '../App.vue'
import { i18n, setLocale } from '../i18n'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', component: { template: '<div />' } },
    { path: '/about', component: { template: '<div />' } },
  ],
})

describe('App locale switcher', () => {
  it('offers only English and Dutch and switches visible labels', async () => {
    setLocale('en')
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [router, i18n],
      },
    })

    const options = wrapper.findAll('#locale-select option').map((option) => option.attributes('value'))
    expect(options).toEqual(['en', 'nl'])
    expect(wrapper.find('nav').text()).toContain('Home')

    await wrapper.find('#locale-select').setValue('nl')
    expect(wrapper.find('nav').text()).toContain('Over')
    expect(wrapper.find('h1').text()).toContain('Gelukt!')

    setLocale('en')
    await flushPromises()
  })
})
