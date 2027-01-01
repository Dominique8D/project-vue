<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { PIANO_SYNTH_CONFIG } from '../audio/pianoSynthConfig'
import { usePianoTool } from '../composables/usePianoTool'
import { PIANO_NOTES } from '../data/pianoNotes'
import PianoAudioError from './PianoAudioError.vue'

const { t } = useI18n()
const {
  activeNotes,
  audioError,
  tone,
  setTone,
  volume,
  setVolume,
  pressNote,
  releaseNote,
  playButtonNote,
} = usePianoTool(() => t('piano.unsupported'), () => t('piano.audioError'))
const previewAudioError =
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get('previewPianoAudioError') === 'true'
    ? t('piano.previewError')
    : ''

function handleToneInput(event: Event) {
  const input = event.currentTarget
  if (input instanceof HTMLInputElement) setTone(Number(input.value))
}

function handleVolumeInput(event: Event) {
  const input = event.currentTarget
  if (input instanceof HTMLInputElement) setVolume(Number(input.value))
}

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
  <section class="piano-tool">
    <div class="piano-settings">
      <div class="piano-setting piano-setting--tone">
        <div class="piano-setting__header">
          <label class="piano-setting__label" for="piano-tone">
            <span class="piano-setting__indicator" aria-hidden="true"></span>
            {{ t('piano.tone.label') }}
          </label>
          <output class="piano-setting__value" for="piano-tone">{{ tone }}</output>
        </div>
        <div class="piano-setting__control">
          <span class="piano-setting__endpoint">{{ t('piano.tone.warm') }}</span>
          <input
            id="piano-tone"
            class="piano-setting__slider"
            type="range"
            :min="PIANO_SYNTH_CONFIG.tone.minimum"
            :max="PIANO_SYNTH_CONFIG.tone.maximum"
            :value="tone"
            @input="handleToneInput"
          />
          <span class="piano-setting__endpoint">{{ t('piano.tone.bright') }}</span>
        </div>
      </div>
      <div class="piano-setting piano-setting--volume">
        <div class="piano-setting__header">
          <label class="piano-setting__label" for="piano-volume">
            <span class="piano-setting__indicator" aria-hidden="true"></span>
            {{ t('piano.volume.label') }}
          </label>
          <output class="piano-setting__value" for="piano-volume">{{ volume }}</output>
        </div>
        <div class="piano-setting__control">
          <span class="piano-setting__endpoint">{{ t('piano.volume.quiet') }}</span>
          <input
            id="piano-volume"
            class="piano-setting__slider"
            type="range"
            :min="PIANO_SYNTH_CONFIG.volume.minimum"
            :max="PIANO_SYNTH_CONFIG.volume.maximum"
            :value="volume"
            @input="handleVolumeInput"
          />
          <span class="piano-setting__endpoint">{{ t('piano.volume.loud') }}</span>
        </div>
      </div>
    </div>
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
    <PianoAudioError
      v-if="previewAudioError || audioError"
      :message="previewAudioError || audioError"
    />
  </section>
</template>
