# Login

## Goal
Let a student enter the UniPlan prototype with the fictional demonstration credentials.

## Behavior
- When a signed-out visitor opens Dashboard, Tasks or Courses, redirect them to Login.
- When the correct email and password are submitted, store a simple session marker in `sessionStorage` and redirect to Dashboard.
- When incorrect credentials are submitted, show an error message.
- When a signed-in user selects Log out, clear the session marker and return to Login.
- Keep the signed-in state after a page refresh in the same browser tab session.
- Redirect an already signed-in visitor from Login to Dashboard.

## Demonstration credentials
- Email: `student@uniplan.demo`
- Password: `UniPlan123!`

## Acceptance criteria
- [ ] Uses Vue 3 Composition API with `<script setup>` and Tailwind CSS.
- [ ] Email and password fields use `v-model`.
- [ ] Invalid credentials display an error with `v-if`.
- [ ] Dashboard, Tasks and Courses require the demonstration session.
- [ ] Successful login opens Dashboard; logout removes the session marker.
- [ ] The screen and shared application header fit 375px and 1280px viewports.

## Limitations
This is client-side demonstration logic only. Credentials are visible in the application code, and the `sessionStorage` marker can be inspected or changed by the user. It does not provide real authentication or protect real user data.

## Out of scope
- Backend authentication, a database, account registration and password recovery.
- Pinia or additional dependencies.
