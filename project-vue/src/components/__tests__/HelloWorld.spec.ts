import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import HelloWorld from '../HelloWorld.vue'
import en from '../../i18n/locales/en'
import nl from '../../i18n/locales/nl'

describe('HelloWorld', () => {
  it('renders properly in English', () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'en',
      messages: { en, nl },
    })
    const wrapper = mount(HelloWorld, {
      props: { msg: 'Hello Vitest' },
      global: {
        plugins: [i18n],
      },
    })

    expect(wrapper.text()).toContain('Hello Vitest')
    expect(wrapper.text()).toContain('You’ve successfully created a project with')
  })

  it('renders properly in Dutch', () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'nl',
      messages: { en, nl },
    })
    const wrapper = mount(HelloWorld, {
      props: { msg: 'Hallo Vitest' },
      global: {
        plugins: [i18n],
      },
    })

    expect(wrapper.text()).toContain('Hallo Vitest')
    expect(wrapper.text()).toContain('Je hebt succesvol een project aangemaakt met')
  })
})
