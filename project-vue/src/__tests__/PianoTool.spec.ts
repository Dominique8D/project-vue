import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PianoTool from '../components/PianoTool.vue'
import { PIANO_NOTES } from '../data/pianoNotes'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

function createFakeOscillator() {
  return {
    type: 'sine' as OscillatorType,
    frequency: { setValueAtTime: vi.fn() },
    setPeriodicWave: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: null as null | (() => void),
  }
}

function createFakeFilter() {
  return {
    type: 'lowpass' as BiquadFilterType,
    frequency: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    Q: { setValueAtTime: vi.fn() },
    connect: vi.fn(),
    disconnect: vi.fn(),
  }
}

function createFakeGain() {
  return {
    gain: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      cancelScheduledValues: vi.fn(),
      setTargetAtTime: vi.fn(),
    },
    connect: vi.fn(),
    disconnect: vi.fn(),
  }
}

const contexts: FakeAudioContext[] = []

class FakeAudioContext {
  currentTime = 0
  state = 'running'
  destination = {}
  oscillators: ReturnType<typeof createFakeOscillator>[] = []
  filters: ReturnType<typeof createFakeFilter>[] = []
  gains: ReturnType<typeof createFakeGain>[] = []
  resume = vi.fn(async () => {
    this.state = 'running'
  })
  close = vi.fn(async () => {
    this.state = 'closed'
  })

  constructor() {
    contexts.push(this)
  }

  createOscillator() {
    const oscillator = createFakeOscillator()
    this.oscillators.push(oscillator)
    return oscillator
  }

  createPeriodicWave = vi.fn(() => ({}))

  createBiquadFilter() {
    const filter = createFakeFilter()
    this.filters.push(filter)
    return filter
  }

  createGain() {
    const gain = createFakeGain()
    this.gains.push(gain)
    return gain
  }
}

function mountPiano(locale: 'en' | 'nl' = 'en') {
  const i18n = createI18n({
    legacy: false,
    locale,
    messages: { en, nl },
  })
  return mount(PianoTool, { global: { plugins: [i18n] } })
}

describe('PianoTool', () => {
  beforeEach(() => {
    contexts.length = 0
    vi.stubGlobal('AudioContext', FakeAudioContext)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('derives one chromatic octave of piano key data', () => {
    expect(PIANO_NOTES).toHaveLength(13)
    expect(PIANO_NOTES[0]).toMatchObject({
      midi: 60,
      label: 'C4',
      column: 1,
      span: 3,
      isBlack: false,
    })
    expect(PIANO_NOTES.at(-1)).toMatchObject({
      midi: 72,
      label: 'C5',
      column: 22,
      span: 3,
      isBlack: false,
    })
    expect(PIANO_NOTES.filter((note) => note.isBlack)).toHaveLength(5)
  })

  it('renders a localized chromatic octave of accessible piano keys', () => {
    const wrapper = mountPiano('nl')

    expect(wrapper.get('h2').text()).toBe('Piano')
    expect(wrapper.get('.piano-tool__instruction').text()).toBe(
      'Tik of klik op een pianotoets om te spelen.',
    )
    expect(wrapper.findAll('.piano-tool__key')).toHaveLength(13)
    expect(wrapper.find('[aria-label="Pianotoets C♯4"]').exists()).toBe(true)

    wrapper.unmount()
  })

  it('synthesizes a note on press, releases it, and closes audio on unmount', async () => {
    const wrapper = mountPiano()
    const key = wrapper.get('[aria-label="Piano key A4"]')

    await key.trigger('pointerdown', { pointerId: 1 })

    const context = contexts[0]
    const oscillator = context.oscillators[0]
    expect(context.createPeriodicWave).toHaveBeenCalledOnce()
    expect(oscillator.setPeriodicWave).toHaveBeenCalledOnce()
    expect(oscillator.frequency.setValueAtTime).toHaveBeenCalledWith(440, 0)
    expect(oscillator.start).toHaveBeenCalledWith(0)
    expect(context.filters[0].frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(
      1700,
      1.6,
    )
    expect(context.gains[0].gain.exponentialRampToValueAtTime).toHaveBeenLastCalledWith(
      0.0001,
      2.4,
    )
    expect(oscillator.stop).toHaveBeenCalledWith(2.4 + 0.05)

    await key.trigger('pointerup', { pointerId: 1 })
    expect(context.gains[0].gain.setTargetAtTime).toHaveBeenCalledWith(0.0001, 0, 0.04)
    expect(oscillator.stop).toHaveBeenLastCalledWith(0.2)

    wrapper.unmount()
    expect(context.close).toHaveBeenCalledOnce()
  })

  it('shows a specific message when Web Audio is unavailable', async () => {
    vi.stubGlobal('AudioContext', undefined)
    const wrapper = mountPiano('nl')

    await wrapper.get('[aria-label="Pianotoets C4"]').trigger('pointerdown', { pointerId: 1 })

    expect(wrapper.get('[role="alert"]').text()).toBe(
      'Web Audio wordt niet ondersteund door deze browser.',
    )
    wrapper.unmount()
  })

  it('shows the actual error when audio startup fails', async () => {
    vi.stubGlobal(
      'AudioContext',
      class {
        constructor() {
          throw new Error('Audio device unavailable')
        }
      },
    )
    const logError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountPiano()

    await wrapper.get('[aria-label="Piano key C4"]').trigger('pointerdown', { pointerId: 1 })
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toBe('Audio device unavailable')
    expect(logError).toHaveBeenCalledWith(
      'Piano audio failed to start:',
      expect.any(Error),
    )

    wrapper.unmount()
  })
})
