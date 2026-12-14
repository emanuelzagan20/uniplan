# Feature specification: My courses

## Goal
Show the student's subjects and a simple progress overview.

## Behavior
- Given the student opens `/courses`, when the page loads, then course cards are displayed with name, code, progress and instructor/context.
- Given the student selects a course card, when it is clicked, then an overview panel for that course appears.
- Given the overview panel is open, when the student clicks Close, then the panel disappears.

## Acceptance criteria
- [ ] Course cards are rendered from a `ref` array using `v-for` and stable IDs.
- [ ] Each course card is a reusable component receiving its course through props.
- [ ] The selected course overview can be opened and closed.
- [ ] The layout works at 375px and 1280px.

## Out of scope
Editing official course records, grade integrations, real progress calculations and shared teacher/student accounts.
