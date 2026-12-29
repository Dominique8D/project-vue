---
name: project-workflows
description: Use when changing this Vue project's UI, routing, state, tests, or OpenCode setup.
---

## Changing the UI

1. Read the relevant Vue single-file components and views before editing.
2. Follow the local Composition API and scoped-style patterns.
3. Keep markup semantic and layouts responsive; preserve keyboard access, visible focus, and reduced-motion behavior.
4. Update or add focused Vitest and Vue Test Utils coverage for behavior changes.

## Routing and state

1. Check `src/router/index.ts` and related navigation before changing routes.
2. Keep route definitions and navigation links consistent.
3. Use Pinia and existing store patterns for state shared across components; keep local state local.

## OpenCode

1. Run `npm run opencode` from `project-vue/`. The launcher reuses an existing executable or installs OpenCode in the Codespace user environment when needed.
2. In OpenCode, use `/connect` to configure a provider and `/models` to choose an available model.
3. Never add provider credentials to project files. Check the provider's privacy, pricing, and usage limits.
4. OpenCode reads the repository-level `AGENTS.md` and this skill file for project guidance.

## Validation

- Run unit tests with `npm run test:unit -- --run`.
- Run the production type-check and build with `npm run build`.
- Run lint with `npm run lint`.
- Run commands from `project-vue/`.
- Publish with `npm run deploy` only after explicit user approval.
