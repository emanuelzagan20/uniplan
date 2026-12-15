<script setup>
import { useRoute, useRouter } from 'vue-router'
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'
import { useTasks } from './composables/useTasks'
import { useAuth } from './composables/useAuth'

const route = useRoute()
const router = useRouter()
const { activeTasks } = useTasks()
const { logout } = useAuth()

function handleSearch(query) {
  if (query) window.alert(`Search is a prototype feature. You searched for: ${query}`)
}

function handleLogout() {
  logout()
  router.replace({ name: 'login' })
}
</script>

<template>
  <RouterView v-if="route.meta.layout === 'auth'" />
  <div v-else class="min-h-screen bg-canvas lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
    <div class="hidden lg:fixed lg:inset-y-0 lg:block lg:w-[250px]"><AppSidebar :current-path="route.path" :task-count="activeTasks.length" /></div>
    <div class="lg:col-start-2">
      <div class="border-b border-line bg-white px-4 py-3 lg:hidden">
        <div class="mb-3 flex items-center gap-2">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white"><i class="bi bi-mortarboard-fill"></i></span>
          <span class="text-lg font-extrabold tracking-tight text-ink">Uni<span class="text-brand-600">Plan</span></span>
        </div>
        <nav class="flex gap-2 overflow-x-auto pb-1">
          <RouterLink to="/" class="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold" :class="route.path === '/' ? 'bg-brand-50 text-brand-700' : 'bg-slate-50 text-slate-500'">Dashboard</RouterLink>
          <RouterLink to="/tasks" class="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold" :class="route.path === '/tasks' ? 'bg-brand-50 text-brand-700' : 'bg-slate-50 text-slate-500'">My tasks</RouterLink>
          <RouterLink to="/courses" class="whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold" :class="route.path === '/courses' ? 'bg-brand-50 text-brand-700' : 'bg-slate-50 text-slate-500'">My courses</RouterLink>
        </nav>
      </div>
      <AppHeader :title="route.meta.title || 'UniPlan'" :subtitle="route.meta.subtitle || ''" @search="handleSearch" @logout="handleLogout" />
      <main class="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <RouterView />
      </main>
      <footer class="px-6 pb-6 text-center text-xs text-slate-400">UniPlan · A student productivity project</footer>
    </div>
  </div>
</template>
