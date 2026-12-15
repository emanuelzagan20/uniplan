import { createRouter, createWebHashHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import TasksView from '../views/TasksView.vue'
import CoursesView from '../views/CoursesView.vue'
import { useAuth } from '../composables/useAuth'

const router = createRouter({
  // Hash history keeps direct links working on GitHub Pages without server rewrites.
  history: createWebHashHistory(),
  routes: [
    { path: '/login', name: 'login', component: LoginView, meta: { layout: 'auth' } },
    { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true, title: 'Dashboard', subtitle: 'A clear view of your study week.' } },
    { path: '/tasks', name: 'tasks', component: TasksView, meta: { requiresAuth: true, title: 'My tasks', subtitle: 'Keep every assignment and deadline under control.' } },
    { path: '/courses', name: 'courses', component: CoursesView, meta: { requiresAuth: true, title: 'My courses', subtitle: 'Your subjects, progress and next steps.' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior() { return { top: 0 } },
})

router.beforeEach(to => {
  const { isAuthenticated } = useAuth()

  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login' }
  }

  if (to.name === 'login' && isAuthenticated.value) {
    return { name: 'dashboard' }
  }
})

export default router
