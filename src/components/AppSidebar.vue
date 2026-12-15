<script setup>
defineProps({
  currentPath: { type: String, default: '/' },
  taskCount: { type: Number, default: 0 },
})
const emit = defineEmits(['navigate'])
const links = [
  { label: 'Dashboard', to: '/', icon: 'bi-grid-1x2' },
  { label: 'My tasks', to: '/tasks', icon: 'bi-check2-square', showTaskCount: true },
  { label: 'My courses', to: '/courses', icon: 'bi-journals' },
]
</script>

<template>
  <aside class="flex h-full w-full flex-col border-r border-line bg-white px-5 py-6">
    <RouterLink to="/" class="mb-10 flex items-center gap-3" @click="emit('navigate', '/')">
      <span class="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 text-lg text-white"><i class="bi bi-mortarboard-fill"></i></span>
      <span class="text-xl font-extrabold tracking-tight text-ink">Uni<span class="text-brand-600">Plan</span></span>
    </RouterLink>
    <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
    <nav class="space-y-1">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to"
        class="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition"
        :class="currentPath === link.to ? 'bg-brand-50 text-brand-700' : 'text-slate-500 hover:bg-slate-50 hover:text-ink'"
        @click="emit('navigate', link.to)">
        <span class="flex items-center gap-3"><i class="bi text-base" :class="link.icon"></i>{{ link.label }}</span>
        <span v-if="link.showTaskCount" class="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500">{{ taskCount }}</span>
      </RouterLink>
    </nav>
    <div class="mt-auto rounded-2xl bg-brand-50 p-4">
      <div class="mb-2 grid h-8 w-8 place-items-center rounded-xl bg-white text-brand-600"><i class="bi bi-lightbulb"></i></div>
      <p class="text-sm font-bold text-ink">Small steps add up.</p>
      <p class="mt-1 text-xs leading-5 text-slate-500">Plan your week, then focus on one task at a time.</p>
    </div>
    <div class="mt-5 flex items-center gap-3 border-t border-line pt-5">
      <div class="grid h-9 w-9 place-items-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">MZ</div>
      <div><p class="text-sm font-bold text-ink">Student account</p><p class="text-xs text-slate-400">Personal workspace</p></div>
    </div>
  </aside>
</template>
