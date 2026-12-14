# Testing and verification

## Build check

Start the Docker service first, then run:

```sh
bin/check
```

The check runs `yarn build` inside the `app` container.

## Manual browser checks

1. Open the dashboard and use the sidebar to reach My tasks and My courses.
2. On My tasks, submit an empty title and confirm that a validation message appears.
3. Add a task and confirm it appears in the list.
4. Mark a task complete and confirm its appearance changes.
5. Delete a task and confirm it disappears.
6. On My courses, select a course and confirm the overview panel appears; close it again.
7. At 375px, confirm navigation and forms fit the viewport without horizontal scrolling.
8. At 1280px, confirm the sidebar and multi-column layouts appear correctly.
9. After deployment, open the GitHub Pages URL and test the three routes.

Record only checks that were actually performed in `docs/ai-log.md`.
