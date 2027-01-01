# Project instructions

## Application

- The HumblePiano Vue 3 and TypeScript app lives in `project-vue/`.
- The repository root contains the sole README and npm scripts that forward to
  the app. Run `npm run setup` to install dependencies under
  `project-vue/node_modules`; run project scripts from the repository root.
- Use the existing Vue, Vue Router, Pinia, and Vue I18n patterns. Do not add a
  dependency for icons, styling, or simple UI behavior.
- Remove starter-template code when replacing it; keep the project setup and
  teaching guidance useful and aligned with the actual app.

## UI and styling

- Follow Vue 3 Composition API patterns and keep behavior with the relevant
  component, view, router, or Pinia store.
- Keep CSS out of Vue views and components. Put global and feature styles in
  `project-vue/src/styles/`.
- Define color values and concrete CSS sizes in `src/styles/tokens.css`; use
  semantic custom properties everywhere else. This includes spacing,
  typography, borders, radii, shadows, and responsive size ranges. Do not write
  literal `rem` or pixel values in feature styles.
- Use semantic palette names such as `ink`, `paper`, `wood`, `primary`, and
  `secondary`, rather than naming tokens by hue. Keep color values centralized
  in `src/styles/tokens.css`.
- Support both light and dark modes, preserve responsive layouts, visible
  keyboard focus, readable contrast, and reduced-motion preferences.
- Keep the intro message as its own `/intro` route alongside the home route.
  Theme selection follows the system initially and persists a visitor's manual
  choice.
- Use original inline SVGs or CSS for simple graphics. Do not add icon or
  illustration packages.

## Translation and localization

- Add matching visible UI copy to
  `project-vue/src/i18n/locales/en.ts` and `nl.ts`.
- Do not hardcode visible copy or the brand name in Vue templates; use Vue I18n
  for rendered text, accessible labels, and the document title.
- Use Vue I18n in components, keep the locale selector and
  `document.documentElement.lang` synchronized, and retain the supported locale
  list unless the user asks to change it.
- When translating UI copy or bilingual documentation, use the translation
  skill and follow its review workflow.

## Tests

- At the top of each test file, define test inputs and expected values as named
  `const`s, including text, selectors, fixtures, and numbers. This includes
  error messages and console-log text; reference the constants in test cases
  instead of repeating inline literals.

## Agent workflow

- When no mode is specified, ask the user to choose **Handle it**,
  **Collaborate**, or **Guide me**; suggest **Guide me** for this Vue teaching
  repository.
- Use 🔵 **Handle it**, 🟣 **Collaborate**, and 🟢 **Guide me** consistently when
  presenting and confirming modes.
- Consult `.opencode/skills/project-workflows/SKILL.md` for task-specific
  guidance.
- When changing agent definitions, skills, prompts, or workflows, update the
  matching OpenCode and GitHub Copilot files.

## Validation and publishing

- Run relevant checks from the repository root: `npm run test:unit -- --run`,
  `npm run build`, and `npm run lint`.
- For delivered asset changes, measure raw and gzip JavaScript/CSS sizes when
  feasible; treat 10 KB gzip of additional JS and CSS per feature as a soft
  review threshold.
- Never commit, push, deploy, or publish without the user's explicit approval.
