import { onBeforeUnmount, ref } from 'vue'
import { createPianoSynth } from '../audio/pianoSynth'
import { PIANO_SYNTH_CONFIG } from '../audio/pianoSynthConfig'

const KEYBOARD_NOTE_DURATION_MS = 250

export function usePianoTool(
  getUnsupportedMessage: () => string,
  getAudioErrorMessage: () => string,
) {
  const activeNotes = ref(new Set<number>())
  const tone = ref<number>(PIANO_SYNTH_CONFIG.tone.default)
  const volume = ref<number>(PIANO_SYNTH_CONFIG.volume.default)
  const audioError = ref('')
  const releaseTimers = new Map<number, number>()
  const synth = createPianoSynth({
    onUnsupported: () => {
      audioError.value = getUnsupportedMessage()
    },
    onError: (error) => {
      audioError.value = getAudioErrorMessage()
      console.error(error)
    },
  })

  function setNoteActive(note: number, active: boolean) {
    const updated = new Set(activeNotes.value)
    if (active) updated.add(note)
    else updated.delete(note)
    activeNotes.value = updated
  }

  function clearReleaseTimer(note: number) {
    const timer = releaseTimers.get(note)
    if (timer !== undefined) {
      window.clearTimeout(timer)
      releaseTimers.delete(note)
    }
  }

  async function pressNote(note: number) {
    clearReleaseTimer(note)
    audioError.value = ''

    const started = await synth.startNote(note)
    if (started) setNoteActive(note, true)
    return started
  }

  function releaseNote(note: number) {
    clearReleaseTimer(note)
    synth.releaseNote(note)
    setNoteActive(note, false)
  }

  function setTone(value: number) {
    tone.value = Math.min(
      PIANO_SYNTH_CONFIG.tone.maximum,
      Math.max(PIANO_SYNTH_CONFIG.tone.minimum, value),
    )
    synth.setTone(tone.value)
  }

  function setVolume(value: number) {
    volume.value = Math.min(
      PIANO_SYNTH_CONFIG.volume.maximum,
      Math.max(PIANO_SYNTH_CONFIG.volume.minimum, value),
    )
    synth.setVolume(volume.value)
  }

  async function playButtonNote(note: number) {
    if (!(await pressNote(note))) return

    const timer = window.setTimeout(() => {
      releaseTimers.delete(note)
      releaseNote(note)
    }, KEYBOARD_NOTE_DURATION_MS)
    releaseTimers.set(note, timer)
  }

  onBeforeUnmount(() => {
    for (const timer of releaseTimers.values()) window.clearTimeout(timer)
    releaseTimers.clear()
    synth.dispose()
  })

  return {
    activeNotes,
    audioError,
    tone,
    setTone,
    volume,
    setVolume,
    pressNote,
    releaseNote,
    playButtonNote,
  }
}
