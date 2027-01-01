const MIDI_C4 = 60
const FIRST_NOTE_OCTAVE = 4
const PITCH_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'] as const
const PITCHES_PER_OCTAVE = PITCH_NAMES.length
const WHITE_PITCHES_PER_OCTAVE = PITCH_NAMES.filter((pitch) => !pitch.includes('♯')).length
const WHITE_KEY_GRID_COLUMNS = 3
const BLACK_KEY_GRID_COLUMNS = 2
const BLACK_KEY_COLUMN_OFFSET = 0
const WHITE_KEY_COLUMN_OFFSET = 1
const NOTE_COUNT = PITCHES_PER_OCTAVE + 1

export type PianoNote = {
  midi: number
  label: string
  column: number
  span: number
  isBlack: boolean
}

export const PIANO_NOTES: readonly PianoNote[] = Array.from({ length: NOTE_COUNT }, (_, offset) => {
  const pitchIndex = offset % PITCHES_PER_OCTAVE
  const pitchName = PITCH_NAMES[pitchIndex]!
  const octaveOffset = Math.floor(offset / PITCHES_PER_OCTAVE)
  const octave = octaveOffset + FIRST_NOTE_OCTAVE
  const isBlack = pitchName.includes('♯')
  const whiteKeysBefore =
    octaveOffset * WHITE_PITCHES_PER_OCTAVE +
    PITCH_NAMES.slice(0, pitchIndex).filter((pitch) => !pitch.includes('♯')).length

  return {
    midi: MIDI_C4 + offset,
    label: `${pitchName}${octave}`,
    column:
      whiteKeysBefore * WHITE_KEY_GRID_COLUMNS +
      (isBlack ? BLACK_KEY_COLUMN_OFFSET : WHITE_KEY_COLUMN_OFFSET),
    span: isBlack ? BLACK_KEY_GRID_COLUMNS : WHITE_KEY_GRID_COLUMNS,
    isBlack,
  }
})
