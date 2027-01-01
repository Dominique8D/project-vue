# HumblePiano

HumblePiano is a small Vue 3 and TypeScript website built with Vite. It has a
piano-inspired home page and a separate intro-message page, with light and dark
themes.

The application lives in [`project-vue/`](./project-vue/). Root npm scripts
forward commands to the app so setup and development run from the repository
root without an npm workspace. Its styling is external to Vue views and
components, with shared theme tokens in
[`src/styles/`](./project-vue/src/styles/). The theme follows the system setting
until a visitor selects a mode; that choice is saved in the browser.

## Architecture and conventions

- The home page is `/`; the intro message is a separate `/intro` page.
- Visible copy, accessible labels, the brand name, and the document title come
  from the English and Dutch Vue I18n files.
- Color values and every concrete CSS size live in `project-vue/src/styles/tokens.css`.
  Semantic palette tokens include `ink`, `paper`, `wood`, `primary`, and `secondary`; feature styles contain no raw `rem` or pixel values.
- Backgrounds use solid theme surfaces; piano-key navigation and original SVG
  graphics provide the visual identity without added packages.
- The theme follows the system setting until a visitor chooses a mode, then
  saves that choice in the browser.
- This is the single project README. Root npm scripts forward to the app, and
  app dependencies stay under `project-vue/node_modules`.

## Piano tool

The home page includes a playable chromatic octave, from C4 to C5. The keys are
buttons that work with pointer and touch input, as well as normal button
keyboard activation (Tab, Enter, and Space). The interface and accessible key
labels are available in English and Dutch.

Notes are synthesized with the browser's Web Audio API. The tool builds a
harmonic waveform and shapes it with a filter and gain envelope; it does not
download piano samples or add an audio dependency. The audio context is created
after the visitor interacts with a key, reused while the tool is mounted, and
closed when it is removed.

The virtual keyboard does not currently connect to a physical MIDI controller
or import/export MIDI files. When audio is unsupported or fails to start, the
tool renders an alert with the browser error and logs the error to the console.
A dedicated way to preview that error state is tracked in [TODO.md](./TODO.md).

The note data and key positions are generated in
[pianoNotes.ts](./project-vue/src/data/pianoNotes.ts). Audio settings and the
Web Audio engine are separated into
[pianoSynthConfig.ts](./project-vue/src/audio/pianoSynthConfig.ts) and
[pianoSynth.ts](./project-vue/src/audio/pianoSynth.ts); interaction state and
cleanup live in [usePianoTool.ts](./project-vue/src/composables/usePianoTool.ts).
The Vue markup is in [PianoTool.vue](./project-vue/src/components/PianoTool.vue),
with presentation in [home.css](./project-vue/src/styles/home.css) and size
tokens in [tokens.css](./project-vue/src/styles/tokens.css).

For signal-flow, note-layout, and lifecycle details, see the
[Piano tool technical notes](./docs/piano-tool.md).

## Set up the project

Run all commands from the repository root:

```sh
npm run setup
npm run dev
```

Vite prints the local development URL when the server starts.

Do not run `npm install` in the repository root: root dependencies do not
exist, and root `preinstall` and `.npmrc` (`package-lock=false`) settings
block it. Use `npm run setup` (or `npm install` inside `project-vue/`) instead.

## Use OpenCode in Codespaces

```sh
npm run opencode
```

The launcher uses an OpenCode executable already on `PATH`, or installs it in
the Codespace user environment on first use. In OpenCode, use `/connect` to
configure a provider and `/models` to select a model. Review the provider's
privacy, usage, and pricing terms; do not put credentials in the repository.

OpenCode uses the repository's [AGENTS.md](./AGENTS.md) instructions and its
project workflow skill. This repository also provides implementation-mode
guidance and a translation skill for OpenCode and GitHub Copilot in `.opencode/`
and `.github/`.

Because this repository teaches Vue, **Guide me** is the suggested default
implementation mode. **Handle it** implements directly, while **Collaborate**
pauses for significant decisions.

## Checks

```sh
npm run test:unit -- --run
npm run build
npm run lint
```

## Styling and dependencies

Use the existing Vue and TypeScript dependencies; do not add packages for
icons, styling, or simple UI behavior. Put shared styles in `src/styles/`,
centralize colors and all concrete CSS sizes in `tokens.css`, and keep both
light and dark themes accessible. Do not write raw `rem` or pixel values in
feature styles.

## Deployment

`npm run deploy` builds the app and publishes `dist/` to GitHub Pages. Do not
deploy without explicit approval.
