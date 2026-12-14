# UniPlan — Student Planner

UniPlan is a Vue 3 student planner for organizing university courses, assignments, deadlines and study time.

## Current project stage

Status 1 focuses on the front-end interface. The app currently includes Dashboard, My tasks and My courses routes, responsive layouts, reusable Vue components and reactive task interactions. Data is sample/in-memory data; there is no server or database in this stage.

## Run the project

Prerequisite: Docker Desktop with Docker Compose. Node.js and Yarn are run inside the course container.

```sh
docker compose up -d
```

Open http://localhost:5173.

Run a production build:

```sh
docker compose exec app yarn build
```

Stop the container:

```sh
docker compose down
```

See [docs/dev-environment.md](docs/dev-environment.md) for details.

## GitHub Pages

After creating a public GitHub repository and pushing the `main` branch, enable **Settings → Pages → GitHub Actions**. The workflow in `.github/workflows/deploy-pages.yml` builds and publishes `dist/`.

Published URL: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/` (replace both placeholders after deployment).

## Project documentation

- `docs/state.md` — current state and next tasks.
- `docs/decisions.md` — architectural decisions.
- `docs/specs/` — approved feature specifications.
- `docs/mockups/` — screen mockups for the project.
- `docs/ai-log.md` — complete honestly as work is done; do not claim manual verification or passing tests that you have not performed.
