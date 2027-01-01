---
name: project-workflows
description: Use when changing this Vue project's UI, localization, routing, state, tests, documentation, or agent setup.
---

## UI and styling

1. Read the relevant Vue components, views, router/store code, styles, and tests before editing.
2. Follow Vue 3 Composition API patterns and keep styles outside views and components in `project-vue/src/styles/`.
3. Keep color values and all concrete CSS lengths in `src/styles/tokens.css`; use semantic custom properties elsewhere. Use semantic palette names such as `ink`, `paper`, `wood`, `primary`, and `secondary` rather than naming tokens by hue. Do not write raw `rem` or pixel values in feature styles, including for spacing, typography, borders, radii, shadows, or responsive sizes.
4. Preserve semantic HTML, keyboard access, visible focus, contrast, responsive layouts, and reduced-motion behavior.
5. Support light and dark themes. Theme selection follows the system initially and stores a manual choice; keep the intro message as its own `/intro` route.
6. Use original SVG or CSS graphics; do not add dependencies for icons or simple presentation.
7. Add focused Vitest and Vue Test Utils coverage for behavior changes.
8. Define test inputs and expected values as named `const`s at the top of each test file, including text, selectors, fixtures, and numbers. This includes error and console-log text; use the constants in test cases instead of repeating inline literals.

## Translation and localization

1. Invoke the `translation` skill before translating UI copy or bilingual documentation.
2. Add matching UI keys to `project-vue/src/i18n/locales/en.ts` and `nl.ts`.
3. Use `useI18n().t()` or `$t` for visible UI copy, accessible labels, and the brand name; do not hardcode rendered text in templates.
4. Keep supported locales, the language selector, `document.documentElement.lang`, and the document title synchronized.

## Routing and state

1. Check `project-vue/src/router/index.ts` and related navigation before changing routes.
2. Keep route definitions and navigation links consistent.
3. Use Pinia and existing store patterns for state shared across components; keep component state local.

## Documentation and agent files

1. Inspect the relevant app, scripts, configuration, and current documentation before describing behavior.
2. Keep instructions concise, actionable, and specific to verified project behavior.
3. When changing agent definitions, skills, prompts, or workflows, update corresponding files in both `.opencode/` and `.github/`.
4. Treat the repository root README as the canonical project guide; use `npm run setup` to install dependencies and run npm scripts from the repository root.

## Bundle size

1. Consider and communicate production bundle-size impact before implementing delivered-asset changes.
2. Prefer lightweight solutions and avoid dependencies when they are not needed.
3. Measure raw and gzip JavaScript/CSS sizes before and after when feasible, and report the actual delta.
4. Use 10 KB gzip of additional JavaScript and CSS per feature as a soft review threshold.

## OpenCode

1. Run `npm run opencode` from the repository root.
2. Use `/connect` to configure a provider and `/models` to choose an available model.
3. Never add provider credentials to project files; review provider privacy, pricing, and usage terms.
4. OpenCode reads the repository-level `AGENTS.md` and this workflow skill.

## Validation

- Run `npm run test:unit -- --run`, `npm run build`, and `npm run lint` from the repository root when relevant.
- Do not commit, deploy, or publish without explicit user approval.
