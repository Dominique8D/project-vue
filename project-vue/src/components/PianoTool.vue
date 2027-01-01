<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePianoTool } from '../composables/usePianoTool'
import { PIANO_NOTES } from '../data/pianoNotes'

const { t } = useI18n()
const { activeNotes, audioError, pressNote, releaseNote, playButtonNote } = usePianoTool(() =>
  t('piano.unsupported'),
)

function handlePointerDown(event: PointerEvent, note: number) {
  const button = event.currentTarget
  if (button instanceof HTMLButtonElement && typeof button.setPointerCapture === 'function') {
    button.setPointerCapture(event.pointerId)
  }
  void pressNote(note)
}

function handleClick(note: number, event: MouseEvent) {
  if (event.detail === 0) void playButtonNote(note)
}
</script>

<template>
  <section class="piano-tool" aria-labelledby="piano-tool-title">
    <h2 id="piano-tool-title" class="piano-tool__title">{{ t('piano.title') }}</h2>
    <p class="piano-tool__instruction">{{ t('piano.instruction') }}</p>
    <div class="piano-tool__frame">
      <div class="piano-tool__keyboard">
        <button
          v-for="note in PIANO_NOTES"
          :key="note.midi"
          type="button"
          class="piano-tool__key"
          :class="{
            'piano-tool__key--black': note.isBlack,
            'piano-tool__key--active': activeNotes.has(note.midi),
          }"
          :style="{ gridColumn: `${note.column} / span ${note.span}` }"
          :aria-label="t('piano.keyLabel', { note: note.label })"
          @pointerdown="handlePointerDown($event, note.midi)"
          @pointerup="releaseNote(note.midi)"
          @pointercancel="releaseNote(note.midi)"
          @lostpointercapture="releaseNote(note.midi)"
          @click="handleClick(note.midi, $event)"
        >
          <span class="piano-tool__key-label" aria-hidden="true">{{ note.label }}</span>
        </button>
      </div>
    </div>
    <p v-if="audioError" class="piano-tool__error" role="alert">{{ audioError }}</p>
  </section>
</template>
