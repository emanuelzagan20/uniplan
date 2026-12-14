# Feature specification: My tasks

## Goal
Allow a student to view and manage assignment tasks in a single list.

## Behavior
- Given the student opens `/tasks`, when the page loads, then the current tasks are shown with course, due date and priority.
- Given the title field is empty, when the student submits the form, then an error message appears and no task is added.
- Given a valid title and due date, when the student submits the form, then a new task appears at the top of the list and the title field is cleared.
- Given a task is active, when the student clicks its completion control, then it is marked complete.
- Given a task is visible, when the student clicks Delete, then that task is removed from the list.
- Given the student selects All, Active or Completed, when the filter changes, then only matching tasks are displayed.

## Acceptance criteria
- [ ] The form uses `v-model`.
- [ ] Validation feedback is displayed with `v-if`.
- [ ] The task list is rendered using `v-for` from a `ref` array with stable IDs.
- [ ] Adding, completing and deleting tasks visibly update the interface.
- [ ] The layout works at 375px and 1280px.

## Out of scope
Server persistence, multiple user accounts, recurring tasks, email reminders and calendar synchronization.
