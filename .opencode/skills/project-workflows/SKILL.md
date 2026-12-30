---
name: project-workflows
description: Use when changing this Vue project's UI, localization, routing, state, tests, documentation, or OpenCode setup.
---

## Changing the UI

1. Read the relevant Vue single-file components and views before editing.
2. Follow the local Composition API and scoped-style patterns.
3. Keep markup semantic and layouts responsive; preserve keyboard access, visible focus, and reduced-motion behavior.
4. Update or add focused Vitest and Vue Test Utils coverage for behavior changes.
5. Keep styles colocated with the component unless this project's existing global assets already define the relevant behavior.

## Adding or changing translations

1. Update matching keys in `project-vue/src/i18n/locales/en.ts` and `project-vue/src/i18n/locales/nl.ts`.
2. Use `useI18n().t()` or the existing `$t` template helper instead of hardcoded visible copy.
3. Keep `SUPPORTED_LOCALES` and the language selector in sync, and synchronize `document.documentElement.lang` when locale behavior is changed.
4. Invoke the `translation` skill before translating UI copy or bilingual documentation.

## Routing and state

1. Check `project-vue/src/router/index.ts` and related navigation before changing routes.
2. Keep route definitions and navigation links consistent.
3. Use Pinia and existing store patterns for state shared across components; keep component state local.

## Bundle size

1. For each feature that changes delivered assets, consider and communicate the expected production bundle-size impact before implementation.
2. Prefer lightweight solutions and avoid dependencies when they are not needed.
3. Measure production JavaScript and CSS before and after a feature (raw and gzip) when feasible, and report the actual delta.
4. Use 10 KB gzip of additional JavaScript and CSS per feature as a soft review threshold: discuss an expected increase above it, but do not treat it as a hard cap.

## Writing documentation or blog content

1. Inspect the relevant Vue components, configuration, scripts, tests, and current documentation before describing implementation behavior.
2. Distinguish current behavior from historical attempts or GitHub settings that cannot be confirmed from the repository.
3. For a repository feature, explain the need, design decisions, implementation, usage steps, and next step or takeaway.
4. Keep actionable steps in the order the reader will perform them and explain commands before referring to them.
5. Include gotchas only when supported by the project or a verified source.
6. Keep localized documentation aligned and natural; do not invent results, configuration, or user experiences.

## OpenCode

1. Run `npm run opencode` from `project-vue/`. The launcher reuses an existing executable or installs OpenCode in the Codespace user environment when needed.
2. In OpenCode, use `/connect` to configure a provider and `/models` to choose an available model.
3. Never add provider credentials to project files. Check the provider's privacy, pricing, and usage limits.
4. OpenCode reads the repository-level `AGENTS.md` and this skill file for project guidance.
5. When changing agent definitions, skills, prompts, or workflows, update matching files in `.opencode/` and `.github/`.

## Validation

- Run unit tests with `npm run test:unit -- --run`.
- Run the production type-check and build with `npm run build`.
- Run lint with `npm run lint`.
- Run commands from `project-vue/`.
- Publish with `npm run deploy` only after explicit user approval.
