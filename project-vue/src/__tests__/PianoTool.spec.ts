/* eslint-disable vitest/valid-title */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PianoTool from '../components/PianoTool.vue'
import { PIANO_NOTES } from '../data/pianoNotes'
import en from '../i18n/locales/en'
import nl from '../i18n/locales/nl'

const TEST_COPY = {
  suiteName: 'PianoTool',
  emptyTitle: '',
  noteC4En: 'Piano key C4',
  noteA4En: 'Piano key A4',
  noteC4Label: 'C4',
  noteC5Label: 'C5',
  noteC4Nl: 'Pianotoets C4',
  noteCSharp4Nl: 'Pianotoets C♯4',
  unsupportedAudio: 'Web Audio wordt niet ondersteund door deze browser.',
  audioErrorEn: 'Audio could not be started. Check your browser’s audio settings and try again.',
  audioErrorNl:
    'Audio kon niet worden gestart. Controleer de audio-instellingen van je browser en probeer het opnieuw.',
  previewErrorEn: 'Audio preview: Web Audio could not start.',
  startupError: 'Audio device unavailable',
  toneLabelEn: 'Tone',
  toneLabelNl: 'Klankkleur',
  warmTone: 'Warm',
  brightToneEn: 'Bright',
  brightToneNl: 'Helder',
  volumeLabelEn: 'Volume',
  volumeLabelNl: 'Geluidssterkte',
  quietVolumeEn: 'Quiet',
  loudVolumeEn: 'Loud',
  quietVolumeNl: 'Zacht',
  loudVolumeNl: 'Hard',
} as const
const TEST_SELECTOR = {
  noteC4En: `[aria-label="${TEST_COPY.noteC4En}"]`,
  noteA4En: `[aria-label="${TEST_COPY.noteA4En}"]`,
  noteC4Nl: `[aria-label="${TEST_COPY.noteC4Nl}"]`,
  noteCSharp4Nl: `[aria-label="${TEST_COPY.noteCSharp4Nl}"]`,
  allKeys: '.piano-tool__key',
  alert: '[role="alert"]',
  previewUrl: '/?previewPianoAudioError=true',
  toneLabel: '[for="piano-tone"]',
  toneControl: '#piano-tone',
  toneEndpoints: '.piano-setting--tone .piano-setting__endpoint',
  volumeLabel: '[for="piano-volume"]',
  volumeControl: '#piano-volume',
  volumeEndpoints: '.piano-setting--volume .piano-setting__endpoint',
} as const
const TEST_VALUE = {
  localeEn: 'en',
  localeNl: 'nl',
  homePath: '/',
  audioContextGlobal: 'AudioContext',
  unavailableAudioContext: undefined,
  oscillatorType: 'sine',
  filterType: 'lowpass',
  audioStateRunning: 'running',
  audioStateClosed: 'closed',
  noCallback: null,
  startTime: 0,
  emptyCount: 0,
  pointerId: 1,
  noteCount: 13,
  firstNoteIndex: 0,
  lastNoteIndex: 12,
  firstMidi: 60,
  lastMidi: 72,
  firstColumn: 1,
  lastColumn: 22,
  whiteKeySpan: 3,
  blackKeyCount: 5,
  a4Frequency: 440,
  filterFrequency: 1700,
  filterInitialFrequency: 5000,
  filterRampTime: 1.6,
  toneMinimum: 0,
  toneMaximum: 100,
  brightFilterFrequency: 3400,
  brightFilterInitialFrequency: 10000,
  toneTransitionTime: 0.03,
  volumeMinimum: 0,
  volumeMaximum: 100,
  defaultVolumeMultiplier: 1,
  maximumVolumeMultiplier: 1.5,
  volumeTransitionTime: 0.03,
  volumeGainOffset: 1,
  gainNodesPerNote: 2,
  gainMinimum: 0.0001,
  gainRampEndTime: 2.4,
  stopPadding: 0.05,
  releaseTime: 0.2,
  releaseDuration: 0.04,
  audioErrorCount: 2,
  oneAdditionalNote: 1,
  true: true,
  false: false,
} as const
const TEST_EVENT = {
  pointerDown: 'pointerdown',
  pointerUp: 'pointerup',
} as const
const TEST_CASE = {
  notes: 'derives one chromatic octave of piano key data',
  localizedKeys: 'renders a localized chromatic octave of accessible piano keys',
  audioPlayback: 'synthesizes a note on press, releases it, and closes audio on unmount',
  audioUnavailable: 'shows a specific message when Web Audio is unavailable',
  audioStartupError: 'shows a localized message when audio startup fails without exposing details',
  audioPreview: 'shows a development-only simulated audio error',
  toneControl: 'changes the sound tone for active and future notes',
  volumeControl: 'changes volume for active and future notes',
} as const

type TestLocale = typeof TEST_VALUE.localeEn | typeof TEST_VALUE.localeNl

const contexts: FakeAudioContext[] = []

function createFakeOscillator() {
  return {
    type: TEST_VALUE.oscillatorType as OscillatorType,
    frequency: { setValueAtTime: vi.fn() },
    setPeriodicWave: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: TEST_VALUE.noCallback as null | (() => void),
  }
}

function createFakeFilter() {
  return {
    type: TEST_VALUE.filterType as BiquadFilterType,
    frequency: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
      cancelScheduledValues: vi.fn(),
      setTargetAtTime: vi.fn(),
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

class FakeAudioContext {
  currentTime = TEST_VALUE.startTime
  state: string = TEST_VALUE.audioStateRunning
  destination = {}
  oscillators: ReturnType<typeof createFakeOscillator>[] = []
  filters: ReturnType<typeof createFakeFilter>[] = []
  gains: ReturnType<typeof createFakeGain>[] = []
  resume = vi.fn(async () => {
    this.state = TEST_VALUE.audioStateRunning
  })
  close = vi.fn(async () => {
    this.state = TEST_VALUE.audioStateClosed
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

function mountPiano(locale: TestLocale = TEST_VALUE.localeEn) {
  const i18n = createI18n({
    legacy: false,
    locale,
    messages: { en, nl },
  })
  return mount(PianoTool, { global: { plugins: [i18n] } })
}

describe(TEST_COPY.suiteName, () => {
  beforeEach(() => {
    contexts.length = TEST_VALUE.emptyCount
    vi.stubGlobal(TEST_VALUE.audioContextGlobal, FakeAudioContext)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    window.history.replaceState({}, TEST_COPY.emptyTitle, TEST_VALUE.homePath)
  })

  it(TEST_CASE.notes, () => {
    expect(PIANO_NOTES).toHaveLength(TEST_VALUE.noteCount)
    expect(PIANO_NOTES[TEST_VALUE.firstNoteIndex]).toMatchObject({
      midi: TEST_VALUE.firstMidi,
      label: TEST_COPY.noteC4Label,
      column: TEST_VALUE.firstColumn,
      span: TEST_VALUE.whiteKeySpan,
      isBlack: TEST_VALUE.false,
    })
    expect(PIANO_NOTES[TEST_VALUE.lastNoteIndex]).toMatchObject({
      midi: TEST_VALUE.lastMidi,
      label: TEST_COPY.noteC5Label,
      column: TEST_VALUE.lastColumn,
      span: TEST_VALUE.whiteKeySpan,
      isBlack: TEST_VALUE.false,
    })
    expect(PIANO_NOTES.filter((note) => note.isBlack)).toHaveLength(TEST_VALUE.blackKeyCount)
  })

  it(TEST_CASE.localizedKeys, () => {
    const wrapper = mountPiano(TEST_VALUE.localeNl)

    expect(wrapper.findAll(TEST_SELECTOR.allKeys)).toHaveLength(TEST_VALUE.noteCount)
    expect(wrapper.find(TEST_SELECTOR.noteCSharp4Nl).exists()).toBe(TEST_VALUE.true)
    expect(wrapper.get(TEST_SELECTOR.toneLabel).text()).toBe(TEST_COPY.toneLabelNl)
    expect(wrapper.findAll(TEST_SELECTOR.toneEndpoints).map((endpoint) => endpoint.text())).toEqual(
      [TEST_COPY.warmTone, TEST_COPY.brightToneNl],
    )
    expect(wrapper.get(TEST_SELECTOR.volumeLabel).text()).toBe(TEST_COPY.volumeLabelNl)
    expect(
      wrapper.findAll(TEST_SELECTOR.volumeEndpoints).map((endpoint) => endpoint.text()),
    ).toEqual([TEST_COPY.quietVolumeNl, TEST_COPY.loudVolumeNl])

    wrapper.unmount()
  })

  it(TEST_CASE.audioPlayback, async () => {
    const wrapper = mountPiano()
    const key = wrapper.get(TEST_SELECTOR.noteA4En)

    await key.trigger(TEST_EVENT.pointerDown, { pointerId: TEST_VALUE.pointerId })

    const context = contexts[TEST_VALUE.firstNoteIndex]
    const oscillator = context.oscillators[TEST_VALUE.firstNoteIndex]
    expect(context.createPeriodicWave).toHaveBeenCalledOnce()
    expect(oscillator.setPeriodicWave).toHaveBeenCalledOnce()
    expect(oscillator.frequency.setValueAtTime).toHaveBeenCalledWith(
      TEST_VALUE.a4Frequency,
      TEST_VALUE.startTime,
    )
    expect(
      context.filters[TEST_VALUE.firstNoteIndex].frequency.setValueAtTime,
    ).toHaveBeenCalledWith(TEST_VALUE.filterInitialFrequency, TEST_VALUE.startTime)
    expect(
      context.gains[TEST_VALUE.firstNoteIndex + TEST_VALUE.volumeGainOffset].gain.setValueAtTime,
    ).toHaveBeenCalledWith(TEST_VALUE.defaultVolumeMultiplier, TEST_VALUE.startTime)
    expect(oscillator.start).toHaveBeenCalledWith(TEST_VALUE.startTime)
    expect(
      context.filters[TEST_VALUE.firstNoteIndex].frequency.exponentialRampToValueAtTime,
    ).toHaveBeenCalledWith(TEST_VALUE.filterFrequency, TEST_VALUE.filterRampTime)
    expect(
      context.gains[TEST_VALUE.firstNoteIndex].gain.exponentialRampToValueAtTime,
    ).toHaveBeenLastCalledWith(TEST_VALUE.gainMinimum, TEST_VALUE.gainRampEndTime)
    expect(oscillator.stop).toHaveBeenCalledWith(
      TEST_VALUE.gainRampEndTime + TEST_VALUE.stopPadding,
    )

    await key.trigger(TEST_EVENT.pointerUp, { pointerId: TEST_VALUE.pointerId })
    expect(context.gains[TEST_VALUE.firstNoteIndex].gain.setTargetAtTime).toHaveBeenCalledWith(
      TEST_VALUE.gainMinimum,
      TEST_VALUE.startTime,
      TEST_VALUE.releaseDuration,
    )
    expect(oscillator.stop).toHaveBeenLastCalledWith(TEST_VALUE.releaseTime)

    wrapper.unmount()
    expect(context.close).toHaveBeenCalledOnce()
  })

  it(TEST_CASE.toneControl, async () => {
    const wrapper = mountPiano()
    const contextIndex = TEST_VALUE.firstNoteIndex

    expect(wrapper.get(TEST_SELECTOR.toneLabel).text()).toBe(TEST_COPY.toneLabelEn)
    expect(wrapper.findAll(TEST_SELECTOR.toneEndpoints).map((endpoint) => endpoint.text())).toEqual(
      [TEST_COPY.warmTone, TEST_COPY.brightToneEn],
    )
    expect(wrapper.get(TEST_SELECTOR.toneControl).attributes('min')).toBe(
      String(TEST_VALUE.toneMinimum),
    )
    expect(wrapper.get(TEST_SELECTOR.toneControl).attributes('max')).toBe(
      String(TEST_VALUE.toneMaximum),
    )

    await wrapper.get(TEST_SELECTOR.noteC4En).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    const context = contexts[contextIndex]

    await wrapper.get(TEST_SELECTOR.toneControl).setValue(TEST_VALUE.toneMaximum)
    expect(
      context.filters[contextIndex].frequency.setTargetAtTime,
    ).toHaveBeenCalledWith(
      TEST_VALUE.brightFilterFrequency,
      TEST_VALUE.startTime,
      TEST_VALUE.toneTransitionTime,
    )

    await wrapper.get(TEST_SELECTOR.noteA4En).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    const nextNoteIndex = contextIndex + TEST_VALUE.oneAdditionalNote
    expect(context.filters[nextNoteIndex].frequency.setValueAtTime).toHaveBeenCalledWith(
      TEST_VALUE.brightFilterInitialFrequency,
      TEST_VALUE.startTime,
    )
    expect(context.filters[nextNoteIndex].frequency.exponentialRampToValueAtTime).toHaveBeenCalledWith(
      TEST_VALUE.brightFilterFrequency,
      TEST_VALUE.filterRampTime,
    )

    wrapper.unmount()
  })

  it(TEST_CASE.volumeControl, async () => {
    const wrapper = mountPiano()
    const firstNoteIndex = TEST_VALUE.firstNoteIndex

    expect(wrapper.get(TEST_SELECTOR.volumeLabel).text()).toBe(TEST_COPY.volumeLabelEn)
    expect(
      wrapper.findAll(TEST_SELECTOR.volumeEndpoints).map((endpoint) => endpoint.text()),
    ).toEqual([TEST_COPY.quietVolumeEn, TEST_COPY.loudVolumeEn])
    expect(wrapper.get(TEST_SELECTOR.volumeControl).attributes('min')).toBe(
      String(TEST_VALUE.volumeMinimum),
    )
    expect(wrapper.get(TEST_SELECTOR.volumeControl).attributes('max')).toBe(
      String(TEST_VALUE.volumeMaximum),
    )

    await wrapper.get(TEST_SELECTOR.noteC4En).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    const context = contexts[firstNoteIndex]
    const firstVolumeGain = firstNoteIndex + TEST_VALUE.volumeGainOffset
    expect(
      context.gains[firstVolumeGain].gain.setValueAtTime,
    ).toHaveBeenCalledWith(TEST_VALUE.defaultVolumeMultiplier, TEST_VALUE.startTime)

    await wrapper.get(TEST_SELECTOR.volumeControl).setValue(TEST_VALUE.volumeMinimum)
    expect(context.gains[firstVolumeGain].gain.setTargetAtTime).toHaveBeenLastCalledWith(
      TEST_VALUE.volumeMinimum,
      TEST_VALUE.startTime,
      TEST_VALUE.volumeTransitionTime,
    )
    await wrapper.get(TEST_SELECTOR.volumeControl).setValue(TEST_VALUE.volumeMaximum)
    expect(context.gains[firstVolumeGain].gain.setTargetAtTime).toHaveBeenLastCalledWith(
      TEST_VALUE.maximumVolumeMultiplier,
      TEST_VALUE.startTime,
      TEST_VALUE.volumeTransitionTime,
    )

    await wrapper.get(TEST_SELECTOR.noteA4En).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    const nextNoteIndex = firstNoteIndex + TEST_VALUE.oneAdditionalNote
    const nextVolumeGain = nextNoteIndex * TEST_VALUE.gainNodesPerNote + TEST_VALUE.volumeGainOffset
    expect(context.gains[nextVolumeGain].gain.setValueAtTime).toHaveBeenCalledWith(
      TEST_VALUE.maximumVolumeMultiplier,
      TEST_VALUE.startTime,
    )
    wrapper.unmount()
  })

  it(TEST_CASE.audioUnavailable, async () => {
    vi.stubGlobal(TEST_VALUE.audioContextGlobal, TEST_VALUE.unavailableAudioContext)
    const wrapper = mountPiano(TEST_VALUE.localeNl)

    await wrapper.get(TEST_SELECTOR.noteC4Nl).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })

    expect(wrapper.get(TEST_SELECTOR.alert).text()).toBe(TEST_COPY.unsupportedAudio)
    wrapper.unmount()
  })

  it(TEST_CASE.audioPreview, () => {
    window.history.replaceState({}, TEST_COPY.emptyTitle, TEST_SELECTOR.previewUrl)
    const wrapper = mountPiano()

    expect(wrapper.get(TEST_SELECTOR.alert).text()).toBe(TEST_COPY.previewErrorEn)
    wrapper.unmount()
  })

  it(TEST_CASE.audioStartupError, async () => {
    vi.stubGlobal(
      TEST_VALUE.audioContextGlobal,
      class {
        constructor() {
          throw new Error(TEST_COPY.startupError)
        }
      },
    )
    const logError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountPiano(TEST_VALUE.localeNl)

    await wrapper.get(TEST_SELECTOR.noteC4Nl).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    await flushPromises()

    expect(wrapper.get(TEST_SELECTOR.alert).text()).toBe(TEST_COPY.audioErrorNl)
    expect(wrapper.get(TEST_SELECTOR.alert).text()).not.toContain(TEST_COPY.startupError)
    wrapper.unmount()

    const englishWrapper = mountPiano()
    await englishWrapper.get(TEST_SELECTOR.noteC4En).trigger(TEST_EVENT.pointerDown, {
      pointerId: TEST_VALUE.pointerId,
    })
    await flushPromises()

    expect(englishWrapper.get(TEST_SELECTOR.alert).text()).toBe(TEST_COPY.audioErrorEn)
    expect(englishWrapper.get(TEST_SELECTOR.alert).text()).not.toContain(TEST_COPY.startupError)
    expect(logError).toHaveBeenCalledTimes(TEST_VALUE.audioErrorCount)

    englishWrapper.unmount()
  })
})
