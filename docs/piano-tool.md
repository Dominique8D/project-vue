# Piano tool technical notes

## Scope and limits

The home-page instrument renders one chromatic octave, C4 through C5. It
synthesizes sound with the browser's Web Audio API; it does not load sample
files or external audio libraries. It currently has no physical MIDI input,
MIDI output, or MIDI file playback.

## Module responsibilities

- [`pianoNotes.ts`](../project-vue/src/data/pianoNotes.ts) generates note
  names, MIDI note numbers, and white/black key grid positions from one
  chromatic pitch list.
- [`pianoSynthConfig.ts`](../project-vue/src/audio/pianoSynthConfig.ts) holds
  the waveform harmonics, frequency reference, filter settings, envelope
  values, and tone/volume ranges.
- [`pianoSynth.ts`](../project-vue/src/audio/pianoSynth.ts) owns the Web Audio
  context, voice graph, note-on/note-off behavior, and cleanup. It does not
  depend on Vue.
- [`usePianoTool.ts`](../project-vue/src/composables/usePianoTool.ts) adapts
  the synth to Vue state, manages active-key presentation and keyboard-click
  release timers, and exposes errors to the view.
- [`PianoTool.vue`](../project-vue/src/components/PianoTool.vue) renders the
  localized, accessible buttons and forwards pointer and button-activation
  events. [`home.css`](../project-vue/src/styles/home.css) contains its
  presentation rules.

## Audio signal flow

The first note interaction creates an `AudioContext`; later notes reuse it
until the tool is unmounted. A single `PeriodicWave` is created from the
configured harmonic amplitudes and reused for all notes. Each active note has
this signal path:

```text
OscillatorNode -> BiquadFilterNode -> Envelope GainNode -> Volume GainNode -> audio destination
```

Frequency uses the equal-tempered MIDI mapping relative to A4 (MIDI note 69 at
440 Hz). The low-pass filter moves from its configured starting frequency to
its ending frequency while the gain envelope attacks and decays. The Warm–Bright
tone slider scales both filter frequencies exponentially around its default
midpoint, preserving the existing sound at the default. Changing it also eases
currently sounding notes toward the selected tone. Releasing a key cancels the
decay schedule, applies the configured release, and schedules the oscillator to
stop. The Quiet–Loud slider applies a per-voice output gain; its midpoint
preserves the original level and its minimum silences notes. Both controls ease
their changes into currently sounding notes and apply the selected values to
future notes. Tuning these values belongs in `pianoSynthConfig.ts`, not in the
view.

The control panels, indicator lights, numeric readouts, and beveled piano keys
carry the site's 1980s/1990s synthesizer visual direction. Their color and size
values come from the shared theme tokens.

The context starts or resumes inside a user-initiated key event, as browsers
may suspend audio until user interaction. Unmounting clears pending UI timers,
releases active voices, and closes the context.

## Input and errors

Pointer down starts a note and pointer up, cancellation, or lost capture
releases it. Because the keys are native buttons, Tab, Enter, and Space remain
available to keyboard users; a keyboard-generated button click plays a short
note and releases it on a timer.

If Web Audio is unavailable, the composable supplies the localized support
message. If audio startup throws, a localized generic error is rendered in an
alert and the underlying exception is logged to the console. In development, adding
`?previewPianoAudioError=true` to the URL renders a dedicated simulated error
component. The query-driven preview is not included in production behavior.

## Tests

[`PianoTool.spec.ts`](../project-vue/src/__tests__/PianoTool.spec.ts) covers
the generated octave, localized accessible keys and settings, note playback
and cleanup, tone and volume changes on active and future notes, unsupported
Web Audio, and surfaced startup errors. Run it with the unit suite from the
repository root:

```sh
npm run test:unit -- --run
```
