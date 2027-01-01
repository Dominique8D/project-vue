/* eslint-disable vitest/valid-title */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'
import { defineComponent, h, nextTick, ref } from 'vue'
import { mount, type VueWrapper } from '@vue/test-utils'
import GospelParagraph from '../components/GospelParagraph.vue'
import GospelPopup from '../components/GospelPopup.vue'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  suiteName: 'GospelPopup',
  backgroundContent: 'Background content',
  missingDialogError: 'Expected the Gospel dialog to be open',
  bubbleNl: 'Wil je weten wat écht belangrijk is?',
  buttonLabelNl: 'Open de uitnodiging',
  storyTitleEn: 'Did you know that God loves YOU?',
  referencesEn: 'Bible references: John 3:16',
  prayerTitleEn: 'A Prayer to Receive Jesus',
  prayerTitleNl: 'Een gebed om Jezus aan te nemen',
  prayerGreetingNl: 'Lieve Heer Jezus',
  completionTitleEn: 'A New Beginning!',
  boldMarkup: 'Bold',
  italicMarkup: 'gentle',
  markupJoiner: ' and ',
  untrustedHtml: '<img src=x onerror=alert(1)>',
} as const
const TEST_SELECTOR = {
  trigger: '.gospel-widget__trigger',
  bubble: '.gospel-widget__bubble',
  dialog: '.gospel-dialog',
  closeButton: '.gospel-dialog__close',
  primaryButton: '.gospel-dialog__button--primary',
  secondaryButton: '.gospel-dialog__button--secondary',
  background: '.site-shell',
  references: '.gospel-dialog__references strong em',
  strong: 'strong',
  emphasis: 'em',
  image: 'img',
  prayerStrong: '.gospel-dialog .gospel-paragraph strong',
  prayerEmphasis: '.gospel-dialog .gospel-paragraph em',
} as const
const TEST_ATTRIBUTE = {
  ariaLabel: 'aria-label',
  ariaModal: 'aria-modal',
  inert: 'inert',
  type: 'type',
} as const
const TEST_VALUE = {
  localeEn: 'en',
  localeNl: 'nl',
  bubbleDurationMs: 5000,
  storageEntryCount: 1,
  initialOverflow: 'scroll',
  modalOverflow: 'hidden',
  sessionKey: 'humble-piano-gospel-bubble-seen',
  storedTrue: 'true',
  button: 'button',
  emptyArrayIndex: 0,
  true: true,
  false: false,
} as const
const TEST_CLASS = {
  background: 'site-shell',
} as const
const TEST_EVENT = {
  click: 'click',
  keydown: 'keydown',
  tab: 'Tab',
  escape: 'Escape',
} as const
const TEST_CASE = {
  bubble: 'shows a temporary translated bubble while keeping the glowing button available',
  modal: 'opens a modal, traps keyboard focus, locks page scrolling, and restores focus on Escape',
  locale: 'keeps the active story step when the global locale changes',
  session: 'shows the hint only once per tab session',
  prayer: 'does not retain prayer progress after the dialog is closed',
  safeMarkup: 'renders only the trusted strong and em markup and escapes other HTML',
} as const

type TestLocale = typeof TEST_VALUE.localeEn | typeof TEST_VALUE.localeNl

const wrappers: VueWrapper[] = []

function mountGospel(locale: TestLocale = TEST_VALUE.localeEn) {
  const i18n = createI18n({
    legacy: false,
    locale,
    messages: { en, nl },
  })
  const Host = defineComponent({
    setup() {
      const open = ref(false)
      return () =>
        h('div', [
          h('main', { class: TEST_CLASS.background, inert: open.value }, [
            h('button', { [TEST_ATTRIBUTE.type]: TEST_VALUE.button }, TEST_COPY.backgroundContent),
          ]),
          h(GospelPopup, {
            open: open.value,
            'onUpdate:open': (value: boolean) => {
              open.value = value
            },
          }),
        ])
    },
  })
  const wrapper = mount(Host, {
    attachTo: document.body,
    global: { plugins: [i18n] },
  })
  wrappers.push(wrapper)
  return { wrapper, i18n }
}

function dialogElement() {
  const dialog = document.querySelector<HTMLElement>(TEST_SELECTOR.dialog)
  if (!dialog) throw new Error(TEST_COPY.missingDialogError)
  return dialog
}

describe(TEST_COPY.suiteName, () => {
  beforeEach(() => {
    window.sessionStorage.clear()
    document.body.style.overflow = ''
  })

  afterEach(() => {
    wrappers.splice(TEST_VALUE.emptyArrayIndex).forEach((wrapper) => wrapper.unmount())
    document.body.replaceChildren()
    document.body.style.overflow = ''
    vi.useRealTimers()
  })

  it(TEST_CASE.bubble, async () => {
    vi.useFakeTimers()
    const { wrapper } = mountGospel(TEST_VALUE.localeNl)
    await nextTick()

    expect(document.body.textContent).toContain(TEST_COPY.bubbleNl)
    expect(wrapper.get(TEST_SELECTOR.trigger).attributes(TEST_ATTRIBUTE.ariaLabel)).toBe(
      TEST_COPY.buttonLabelNl,
    )

    await vi.advanceTimersByTimeAsync(TEST_VALUE.bubbleDurationMs)
    await nextTick()

    expect(document.body.textContent).not.toContain(TEST_COPY.bubbleNl)
    expect(wrapper.find(TEST_SELECTOR.trigger).exists()).toBe(TEST_VALUE.true)
  })

  it(TEST_CASE.modal, async () => {
    const { wrapper } = mountGospel()
    document.body.style.overflow = TEST_VALUE.initialOverflow
    await wrapper.get(TEST_SELECTOR.trigger).trigger(TEST_EVENT.click)

    expect(dialogElement().getAttribute(TEST_ATTRIBUTE.ariaModal)).toBe(TEST_VALUE.storedTrue)
    expect(document.activeElement).toBe(document.querySelector(TEST_SELECTOR.closeButton))
    expect(document.body.style.overflow).toBe(TEST_VALUE.modalOverflow)
    expect(wrapper.get(TEST_SELECTOR.background).attributes(TEST_ATTRIBUTE.inert)).toBeTruthy()

    dialogElement().dispatchEvent(
      new KeyboardEvent(TEST_EVENT.keydown, {
        key: TEST_EVENT.tab,
        shiftKey: TEST_VALUE.true,
        bubbles: TEST_VALUE.true,
      }),
    )
    expect(document.activeElement).toBe(document.querySelector(TEST_SELECTOR.secondaryButton))
    dialogElement().dispatchEvent(
      new KeyboardEvent(TEST_EVENT.keydown, {
        key: TEST_EVENT.tab,
        bubbles: TEST_VALUE.true,
      }),
    )
    expect(document.activeElement).toBe(document.querySelector(TEST_SELECTOR.closeButton))

    dialogElement().dispatchEvent(
      new KeyboardEvent(TEST_EVENT.keydown, {
        key: TEST_EVENT.escape,
        bubbles: TEST_VALUE.true,
      }),
    )
    await nextTick()
    await nextTick()

    expect(document.querySelector(TEST_SELECTOR.dialog)).toBeNull()
    expect(document.body.style.overflow).toBe(TEST_VALUE.initialOverflow)
    expect(document.activeElement).toBe(wrapper.get(TEST_SELECTOR.trigger).element)
  })

  it(TEST_CASE.locale, async () => {
    const { wrapper, i18n } = mountGospel()
    await wrapper.get(TEST_SELECTOR.trigger).trigger(TEST_EVENT.click)
    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.primaryButton)?.click()
    await nextTick()

    expect(dialogElement().textContent).toContain(TEST_COPY.storyTitleEn)
    expect(document.querySelector(TEST_SELECTOR.references)?.textContent).toContain(
      TEST_COPY.referencesEn,
    )

    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.primaryButton)?.click()
    await nextTick()
    expect(dialogElement().textContent).toContain(TEST_COPY.prayerTitleEn)

    i18n.global.locale.value = TEST_VALUE.localeNl
    await nextTick()

    expect(dialogElement().textContent).toContain(TEST_COPY.prayerTitleNl)
    expect(dialogElement().textContent).toContain(TEST_COPY.prayerGreetingNl)
    expect(dialogElement().textContent).not.toContain(TEST_COPY.prayerTitleEn)
    expect(document.querySelector(TEST_SELECTOR.prayerStrong)).not.toBeNull()
    expect(document.querySelector(TEST_SELECTOR.prayerEmphasis)).not.toBeNull()
  })

  it(TEST_CASE.session, async () => {
    const first = mountGospel()
    await nextTick()
    const second = mountGospel()
    await nextTick()

    expect(first.wrapper.find(TEST_SELECTOR.bubble).exists()).toBe(TEST_VALUE.true)
    expect(second.wrapper.find(TEST_SELECTOR.bubble).exists()).toBe(TEST_VALUE.false)
  })

  it(TEST_CASE.prayer, async () => {
    const { wrapper } = mountGospel()
    await wrapper.get(TEST_SELECTOR.trigger).trigger(TEST_EVENT.click)
    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.primaryButton)?.click()
    await nextTick()
    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.primaryButton)?.click()
    await nextTick()
    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.primaryButton)?.click()
    await nextTick()

    expect(dialogElement().textContent).toContain(TEST_COPY.completionTitleEn)

    await document.querySelector<HTMLButtonElement>(TEST_SELECTOR.closeButton)?.click()
    await nextTick()
    await wrapper.get(TEST_SELECTOR.trigger).trigger(TEST_EVENT.click)

    expect(dialogElement().textContent).toContain(TEST_COPY.storyTitleEn)
    expect(window.sessionStorage.length).toBe(TEST_VALUE.storageEntryCount)
    expect(window.sessionStorage.getItem(TEST_VALUE.sessionKey)).toBe(TEST_VALUE.storedTrue)
  })

  it(TEST_CASE.safeMarkup, () => {
    const wrapper = mount(GospelParagraph, {
      props: {
        content: `<strong>${TEST_COPY.boldMarkup}</strong>${TEST_COPY.markupJoiner}<em>${TEST_COPY.italicMarkup}</em> ${TEST_COPY.untrustedHtml}`,
      },
    })

    expect(wrapper.find(TEST_SELECTOR.strong).text()).toBe(TEST_COPY.boldMarkup)
    expect(wrapper.find(TEST_SELECTOR.emphasis).text()).toBe(TEST_COPY.italicMarkup)
    expect(wrapper.find(TEST_SELECTOR.image).exists()).toBe(TEST_VALUE.false)
    expect(wrapper.text()).toContain(TEST_COPY.untrustedHtml)
  })
})
