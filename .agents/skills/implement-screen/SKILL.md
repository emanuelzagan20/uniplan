---
name: implement-screen
description: Implements one approved UniPlan screen from its specification and mockup. Use when building or revising a route-level screen or a reusable component so the implementation remains within the agreed Status 1 scope.
---

# Implement one screen

Do not start by editing files immediately. First inspect the project context.

- [ ] 1. Read `AGENTS.md`, `docs/state.md`, `docs/decisions.md`, and the relevant file in `docs/specs/`.
- [ ] 2. Inspect the matching image in `docs/mockups/` and identify reusable blocks.
- [ ] 3. State a short implementation plan and list the files that will change.
- [ ] 4. Implement only the approved behavior; use Vue `<script setup>`, `ref`, `v-model`, `v-if`, `v-for`, props and emits as appropriate.
- [ ] 5. Keep the screen responsive at 375px and 1280px.
- [ ] 6. Run `bin/check` when the Docker app container is available.
- [ ] 7. Report what changed, what checks ran, and what still needs human verification.

Do not add backend services, databases, authentication, new dependencies or unapproved features.
