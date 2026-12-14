import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import TasksView from '../views/TasksView.vue'
import CoursesView from '../views/CoursesView.vue'

const router = createRouter({
  // Hash history keeps direct links working on GitHub Pages without server rewrites.
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView, meta: { title: 'Dashboard', subtitle: 'A clear view of your study week.' } },
    { path: '/tasks', name: 'tasks', component: TasksView, meta: { title: 'My tasks', subtitle: 'Keep every assignment and deadline under control.' } },
    { path: '/courses', name: 'courses', component: CoursesView, meta: { title: 'My courses', subtitle: 'Your subjects, progress and next steps.' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior() { return { top: 0 } },
})

export default router
