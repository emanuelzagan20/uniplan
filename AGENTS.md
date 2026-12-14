# UniPlan

A Vue 3 student planner for organizing courses, assignments, deadlines and study time. The current Status 1 scope is a responsive front-end prototype; it has no backend, database or real authentication.

## Non-standard rules

- Use Vue 3 Single-File Components with `<script setup>` and the Composition API only.
- Options API is disabled in `vite.config.js`; never write `data()`, `methods` or `export default { ... }` component options.
- Use Tailwind CSS 4 for styling and Bootstrap Icons for icons.
- Run Node.js and Yarn inside the Docker `app` container. Do not instruct the user to install or run Node/Yarn on the host machine.
- Use Vue Router with hash history because the app is published on GitHub Pages.
- Keep sample data local to the front end for Status 1. Do not add a backend, database, authentication service or extra library without approval.
- Components should be small and reusable. Use props to pass data down and emits to send user actions up.
- Do not claim a feature, deployment or test works until it has actually been checked.

## Project structure

- `src/views/` — route-level screens.
- `src/components/` — reusable interface components.
- `src/router/` — Vue Router configuration.
- `src/assets/` — global CSS.
- `docs/state.md` — read at the beginning of each session.
- `docs/decisions.md` — read before proposing changes to architecture or scope.
- `docs/specs/` — read the relevant feature specification before implementing it.
- `docs/dev-environment.md` — commands and development environment.
- `docs/testing.md` — required verification steps.
- `docs/ai-log.md` — human-owned record. Draft suggestions are allowed, but never invent the user's verification.
- `.agents/skills/` — repeatable project procedures.

## Before finishing a task

1. Compare the changes with the relevant specification.
2. Run `bin/check` after the Docker app container is running.
3. Inspect the application at 375px and 1280px for interface changes.
4. Summarize changed files, checks run, and anything not verified.
