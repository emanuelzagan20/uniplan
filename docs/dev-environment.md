# Development environment

## Prerequisites
- Docker Desktop installed and running.
- Git installed on the host machine.
- A browser.

Node.js and Yarn run inside the Docker `app` container, not directly on the host machine.

## Start the application

From the project root:

```sh
docker compose up -d
```

Open `http://localhost:5173` in your browser.

## Run a command inside the container

```sh
docker compose exec app sh
```

Inside the container:

```sh
node --version
yarn --version
yarn build
```

Or run the build directly from the host terminal:

```sh
docker compose exec app yarn build
```

## Stop the application

```sh
docker compose down
```

## Common problems

- **Docker is not running:** start Docker Desktop, wait until it is ready, then retry `docker compose up -d`.
- **Port 5173 is already allocated:** stop the other process using the port, or change the host side of the mapping in `compose.yaml` to `5174:5173` and open `http://localhost:5174`.
- **Changes do not appear in the browser:** confirm the `app` service is running with `docker compose ps`; the compose file enables polling for file changes.
- **Build fails after a dependency change:** inspect the terminal output, then run `docker compose exec app yarn install` and retry `docker compose exec app yarn build`.
