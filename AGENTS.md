# Project instructions

- Read the relevant Vue components, views, styles, router/store code, and tests before changing them.
- Follow existing Vue 3, TypeScript, and Composition API patterns. Keep component-specific behavior in the appropriate component or view.
- Preserve semantic HTML, keyboard access, visible focus, responsive layouts, and reduced-motion behavior when changing the UI.
- Keep styles scoped or colocated according to the existing component patterns; avoid introducing a new styling system for a small change.
- Keep Vue Router routes and navigation links aligned. Use Pinia for shared state when appropriate and follow existing store patterns.
- Add or update focused tests in the existing Vitest and Vue Test Utils setup for behavior changes.
- Run `npm run test:unit -- --run`, `npm run build`, and `npm run lint` from `project-vue/` when relevant to the change.
- Consult `.opencode/skills/project-workflows/SKILL.md` for task-specific workflows.
- Do not commit, push, or deploy without the user's explicit approval.
- Keep documentation concise, actionable, and specific to verified project behavior.
