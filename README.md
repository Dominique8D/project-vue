# project-vue

A Vue 3 and TypeScript application built with Vite. The application and its npm
package are in [`project-vue/`](./project-vue/).

## Set up the project

Run these commands from the repository root:

```sh
cd project-vue
npm install
npm run dev
```

Vite prints the local development URL when the server starts.

## Use OpenCode in Codespaces

From the `project-vue/` directory, run:

```sh
npm run opencode
```

The launcher uses an OpenCode executable already on `PATH`, or installs it in
the Codespace user environment on first use. In OpenCode, use `/connect` to
configure a provider and `/models` to select a model. Review the provider's
privacy, usage, and pricing terms; do not put credentials in the repository.

OpenCode uses the repository's [AGENTS.md](./AGENTS.md) instructions and the
project workflow skill at
[.opencode/skills/project-workflows/SKILL.md](./.opencode/skills/project-workflows/SKILL.md).
The repository also provides `implementation-modes` agents and a `translation`
skill for OpenCode and GitHub Copilot in `.opencode/` and `.github/`.

Because this repository teaches Vue, **Guide me** is the default
implementation-mode suggestion. It explains repository-specific Vue concepts
and provides an ordered plan without editing or changing project state.
**Handle it** implements directly, while **Collaborate** implements with pauses
for significant decisions.

## Checks

Run from `project-vue/`:

```sh
npm run test:unit -- --run
npm run build
npm run lint
```

## Bundle size

For each feature that changes delivered site assets, consider and communicate
the expected production bundle-size impact before implementation. Prefer
lightweight Vue solutions and avoid dependencies when they are not needed.
Measure the production JavaScript and CSS before and after a feature (raw and
gzip) when feasible, and report the actual delta. Use 10 KB gzip of additional
JavaScript and CSS per feature as a soft review threshold: discuss an expected
increase above it, but do not treat it as a hard cap.

## Deployment

`npm run deploy` builds the app and publishes `dist/` to GitHub Pages. Do not
deploy without explicit approval.
