# Project decisions

## D-001 — Project topic: student academic planner
**Decision:** Build UniPlan, an application that helps university students organize courses, assignments, deadlines and study time.

**Reason:** The domain naturally supports forms, lists, repeated cards, deadlines and multiple screens. It can later grow to support accounts and shared data.

## D-002 — Vue 3 Composition API only
**Decision:** Use Vue 3 Single-File Components with `<script setup>` and disable Options API.

**Reason:** This matches the course conventions and the Status 1 requirements.

## D-003 — Front-end-only data for Status 1
**Decision:** Use sample data and Vue `ref()` state; do not add a server or database yet.

**Reason:** The current stage assesses the front-end interface and reactive behavior. Server and database requirements belong to a later stage.

## D-004 — Hash-based routing
**Decision:** Use Vue Router with `createWebHashHistory()`.

**Reason:** Hash URLs work on GitHub Pages without requiring server-side route rewrites.

## D-005 — Responsive layout
**Decision:** Design for a 375px mobile viewport and a 1280px desktop viewport.

**Reason:** Both viewport widths are explicitly included in the Status 1 evaluation criteria.
