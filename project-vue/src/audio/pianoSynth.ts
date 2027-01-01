import { PIANO_SYNTH_CONFIG } from './pianoSynthConfig'

type PianoVoice = {
  oscillator: OscillatorNode
  filter: BiquadFilterNode
  gain: GainNode
}

export type PianoSynthCallbacks = {
  onUnsupported: () => void
  onError: (error: unknown) => void
}

export function createPianoSynth(callbacks: PianoSynthCallbacks) {
  let audioContext: AudioContext | undefined
  let pianoWave: PeriodicWave | undefined
  let disposed = false
  const pressedNotes = new Map<number, symbol>()
  const voices = new Map<number, PianoVoice>()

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
      const now = context.currentTime
      const { envelope, filter: filterConfig, reference } = PIANO_SYNTH_CONFIG

      oscillator.setPeriodicWave(waveform)
      oscillator.frequency.setValueAtTime(
        reference.frequencyHz *
          2 ** ((note - reference.midiNote) / reference.semitonesPerOctave),
        now,
      )
      filter.type = filterConfig.type
      filter.frequency.setValueAtTime(filterConfig.initialFrequencyHz, now)
      filter.frequency.exponentialRampToValueAtTime(
        filterConfig.finalFrequencyHz,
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
      gain.connect(context.destination)
      oscillator.onended = () => {
        if (voices.get(note)?.oscillator === oscillator) voices.delete(note)
        oscillator.disconnect()
        filter.disconnect()
        gain.disconnect()
      }

      voices.set(note, { oscillator, filter, gain })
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
        console.error('Piano audio context failed to close:', error)
      })
    }
  }

  return { startNote, releaseNote, dispose }
}
