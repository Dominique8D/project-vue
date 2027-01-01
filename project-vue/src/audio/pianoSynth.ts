import { PIANO_SYNTH_CONFIG } from './pianoSynthConfig'

type PianoVoice = {
  oscillator: OscillatorNode
  filter: BiquadFilterNode
  gain: GainNode
  volume: GainNode
}

export type PianoSynthCallbacks = {
  onUnsupported: () => void
  onError: (error: unknown) => void
}

export function createPianoSynth(callbacks: PianoSynthCallbacks) {
  let audioContext: AudioContext | undefined
  let pianoWave: PeriodicWave | undefined
  let toneValue: number = PIANO_SYNTH_CONFIG.tone.default
  let volumeValue: number = PIANO_SYNTH_CONFIG.volume.default
  let disposed = false
  const pressedNotes = new Map<number, symbol>()
  const voices = new Map<number, PianoVoice>()

  function getToneMultiplier() {
    const { tone } = PIANO_SYNTH_CONFIG
    const position = toneValue / tone.maximum
    return (
      tone.warmFrequencyMultiplier *
      (tone.brightFrequencyMultiplier / tone.warmFrequencyMultiplier) ** position
    )
  }

  function getVolumeMultiplier() {
    const { volume } = PIANO_SYNTH_CONFIG
    if (volumeValue <= volume.default) return volumeValue / volume.default

    const rangeAboveDefault = volume.maximum - volume.default
    const position = (volumeValue - volume.default) / rangeAboveDefault
    return 1 + (volume.maximumGainMultiplier - 1) * position
  }

  function getAudioContext() {
    if (audioContext) return audioContext

    if (typeof window === 'undefined' || typeof window.AudioContext !== 'function') {
      callbacks.onUnsupported()
      return undefined
    }

    try {
      audioContext = new window.AudioContext()
      return audioContext
    } catch (error) {
      callbacks.onError(error)
      return undefined
    }
  }

  function getPianoWave(context: AudioContext) {
    if (pianoWave) return pianoWave

    const real = new Float32Array(PIANO_SYNTH_CONFIG.harmonicAmplitudes.length)
    const imaginary = new Float32Array(PIANO_SYNTH_CONFIG.harmonicAmplitudes)
    pianoWave = context.createPeriodicWave(real, imaginary)
    return pianoWave
  }

  function releaseNote(note: number, token?: symbol) {
    if (token && pressedNotes.get(note) !== token) return

    pressedNotes.delete(note)
    const voice = voices.get(note)
    if (!voice || !audioContext) return

    voices.delete(note)
    const { envelope } = PIANO_SYNTH_CONFIG
    const now = audioContext.currentTime
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setTargetAtTime(
      envelope.floorGain,
      now,
      envelope.releaseTimeConstantSeconds,
    )
    voice.oscillator.stop(now + envelope.releaseSeconds)
  }

  function setTone(value: number) {
    const { tone, filter } = PIANO_SYNTH_CONFIG
    toneValue = Math.min(tone.maximum, Math.max(tone.minimum, value))
    if (!audioContext) return

    const now = audioContext.currentTime
    const targetFrequency = filter.finalFrequencyHz * getToneMultiplier()
    for (const voice of voices.values()) {
      voice.filter.frequency.cancelScheduledValues(now)
      voice.filter.frequency.setTargetAtTime(
        targetFrequency,
        now,
        tone.transitionTimeConstantSeconds,
      )
    }
  }

  function setVolume(value: number) {
    const { volume } = PIANO_SYNTH_CONFIG
    volumeValue = Math.min(volume.maximum, Math.max(volume.minimum, value))
    if (!audioContext) return

    const now = audioContext.currentTime
    const targetGain = getVolumeMultiplier()
    for (const voice of voices.values()) {
      voice.volume.gain.cancelScheduledValues(now)
      voice.volume.gain.setTargetAtTime(
        targetGain,
        now,
        volume.transitionTimeConstantSeconds,
      )
    }
  }

  async function startNote(note: number) {
    if (disposed || pressedNotes.has(note)) return false

    const token = Symbol()
    pressedNotes.set(note, token)
    const context = getAudioContext()

    if (!context) {
      pressedNotes.delete(note)
      return false
    }

    try {
      if (context.state !== 'running') await context.resume()
      if (disposed || pressedNotes.get(note) !== token) return false

      const waveform = getPianoWave(context)
      const oscillator = context.createOscillator()
      const filter = context.createBiquadFilter()
      const gain = context.createGain()
      const volume = context.createGain()
      const now = context.currentTime
      const { envelope, filter: filterConfig, reference } = PIANO_SYNTH_CONFIG
      const toneMultiplier = getToneMultiplier()

      oscillator.setPeriodicWave(waveform)
      oscillator.frequency.setValueAtTime(
        reference.frequencyHz *
          2 ** ((note - reference.midiNote) / reference.semitonesPerOctave),
        now,
      )
      filter.type = filterConfig.type
      filter.frequency.setValueAtTime(filterConfig.initialFrequencyHz * toneMultiplier, now)
      filter.frequency.exponentialRampToValueAtTime(
        filterConfig.finalFrequencyHz * toneMultiplier,
        now + filterConfig.decaySeconds,
      )
      filter.Q.setValueAtTime(filterConfig.q, now)
      gain.gain.setValueAtTime(envelope.floorGain, now)
      gain.gain.exponentialRampToValueAtTime(envelope.peakGain, now + envelope.attackSeconds)
      gain.gain.exponentialRampToValueAtTime(
        envelope.floorGain,
        now + envelope.decaySeconds,
      )
      oscillator.connect(filter)
      filter.connect(gain)
      volume.gain.setValueAtTime(getVolumeMultiplier(), now)
      gain.connect(volume)
      volume.connect(context.destination)
      oscillator.onended = () => {
        if (voices.get(note)?.oscillator === oscillator) voices.delete(note)
        oscillator.disconnect()
        filter.disconnect()
        gain.disconnect()
        volume.disconnect()
      }

      voices.set(note, { oscillator, filter, gain, volume })
      oscillator.start(now)
      oscillator.stop(now + envelope.decaySeconds + envelope.stopPaddingSeconds)
      return true
    } catch (error) {
      if (pressedNotes.get(note) === token) {
        pressedNotes.delete(note)
        const voice = voices.get(note)
        if (voice) {
          voices.delete(note)
          voice.oscillator.onended = null
          voice.oscillator.disconnect()
          voice.filter.disconnect()
          voice.gain.disconnect()
          voice.volume.disconnect()
        }
        if (!disposed) callbacks.onError(error)
      }
      return false
    }
  }

  function dispose() {
    if (disposed) return
    disposed = true

    for (const note of pressedNotes.keys()) releaseNote(note)

    const context = audioContext
    audioContext = undefined
    pianoWave = undefined

    if (context && context.state !== 'closed') {
      void context.close().catch((error: unknown) => {
        console.error(error)
      })
    }
  }

  return { startNote, releaseNote, setTone, setVolume, dispose }
}
