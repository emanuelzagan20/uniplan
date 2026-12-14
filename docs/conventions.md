# Code and Git conventions

- Use clear component names in PascalCase and view names ending in `View.vue`.
- Keep route-level screens in `src/views/` and reusable pieces in `src/components/`.
- Use Composition API and `<script setup>` only.
- Use stable IDs as `:key` values in `v-for` lists.
- Keep user-visible text clear and concise.
- Use Tailwind utility classes; keep global CSS in `src/assets/main.css`.
- Commit in small steps with messages such as `Add task form validation` or `Add courses view`.
