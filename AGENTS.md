# Project instructions

## Development and UI

- Read the relevant Vue components, views, styles, router/store code, localization files, and tests before changing them.
- Follow existing Vue 3, TypeScript, and Composition API patterns. Keep component-specific behavior in the appropriate component or view.
- Preserve semantic HTML, keyboard access, visible focus, responsive layouts, contrast, and reduced-motion behavior when changing the UI.
- Keep styles scoped or colocated according to existing component patterns; avoid introducing a new styling system for a small change.
- Keep Vue Router routes and navigation links aligned. Use Pinia for shared state when appropriate and follow existing store patterns.
- Add or update focused tests in the existing Vitest and Vue Test Utils setup for behavior changes.

## Translation and localization

- Add matching visible copy to `project-vue/src/i18n/locales/en.ts` and `project-vue/src/i18n/locales/nl.ts`.
- When translating UI copy or bilingual documentation, invoke the `translation` skill and follow its manual or automatic review workflow. Use `.opencode/skills/translation/SKILL.md` in OpenCode and `.github/skills/translation/SKILL.md` in GitHub Copilot.
- Use Vue I18n's `useI18n().t()` or template `$t` for visible copy. Keep the supported locale list, locale switcher, and `document.documentElement.lang` synchronized.

## Agent workflow

- The default implementation mode is **Guide me** because this repository is intended to teach Vue. This is a recommendation, not an automatic selection: when a request does not specify a mode, ask the user to choose **Handle it**, **Collaborate**, or **Guide me**, and suggest **Guide me**.
- Use consistent colored markers when presenting or confirming implementation modes: 🔵 **Handle it**, 🟣 **Collaborate**, and 🟢 **Guide me**.
- After a selection, acknowledge it as `🔵 Handle it selected`, `🟣 Collaborate selected`, or `🟢 Guide me selected`.
- Consult `.opencode/skills/project-workflows/SKILL.md` for task-specific workflows.
- When adding or changing agent-related files, including agent definitions, skills, prompts, or workflows, update matching files in `.opencode/` and `.github/`.

## Bundle size

- For each feature that changes delivered site assets, consider and communicate the expected production bundle-size impact before implementation.
- Prefer lightweight Vue solutions and avoid dependencies when they are not needed.
- Measure the production JavaScript and CSS before and after a feature (raw and gzip) when feasible, and report the actual delta.
- Use 10 KB gzip of additional JavaScript and CSS per feature as a soft review threshold: discuss an expected increase above it, but do not treat it as a hard cap.

## Validation and publishing

- Run `npm run test:unit -- --run`, `npm run build`, and `npm run lint` from `project-vue/` when relevant to the change.
- Keep documentation concise, actionable, and specific to verified project behavior.
- Never commit, push, or deploy without the user's explicit approval.
