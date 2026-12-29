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

## Checks

Run from `project-vue/`:

```sh
npm run test:unit -- --run
npm run build
npm run lint
```

## Deployment

`npm run deploy` builds the app and publishes `dist/` to GitHub Pages. Do not
deploy without explicit approval.
