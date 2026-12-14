# Feature specification: Dashboard

## Goal
Give a student a quick overview of current tasks, upcoming deadlines, study focus and courses.

## Behavior
- Given the student opens `/`, when the dashboard loads, then summary cards, upcoming tasks and course cards are visible.
- Given a task appears in Upcoming tasks, when the student clicks its checkbox, then the task's completed appearance changes.
- Given the student clicks View all or Add a task, when navigation completes, then the My tasks route is displayed.
- Given the student clicks a course card, when navigation completes, then the My courses route is displayed.

## Acceptance criteria
- [ ] The dashboard matches `docs/mockups/03-dashboard.png` in overall structure.
- [ ] Repeated task and course blocks are rendered from arrays.
- [ ] The layout works at 375px and 1280px.

## Out of scope
Real user accounts, live synchronization, server-side data, notifications and analytics.
