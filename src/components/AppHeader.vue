<script setup>
import { ref } from 'vue'
defineProps({ title: { type: String, required: true }, subtitle: { type: String, default: '' } })
const emit = defineEmits(['search', 'logout'])
const query = ref('')
function submitSearch() { emit('search', query.value.trim()) }
</script>

<template>
  <header class="flex flex-col gap-4 border-b border-line bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
    <div><p class="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Your academic space</p><h1 class="mt-1 text-2xl font-extrabold tracking-tight text-ink">{{ title }}</h1><p class="mt-1 text-sm text-muted">{{ subtitle }}</p></div>
    <div class="flex w-full items-center gap-2 sm:w-auto">
      <form class="flex min-w-0 flex-1 items-center gap-2 sm:w-auto sm:flex-none" @submit.prevent="submitSearch">
        <label class="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-slate-50 px-3 py-2.5 sm:w-64 sm:flex-none">
          <i class="bi bi-search text-slate-400"></i><input v-model="query" class="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search your workspace" aria-label="Search your workspace" />
        </label>
        <button type="submit" class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-slate-500 hover:bg-slate-50" aria-label="Search"><i class="bi bi-arrow-return-left"></i></button>
        <button type="button" class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-slate-500 hover:bg-slate-50" aria-label="Notifications"><i class="bi bi-bell"></i></button>
      </form>
      <button type="button" class="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-line px-2 text-sm font-semibold text-slate-500 hover:bg-slate-50 sm:px-3" aria-label="Log out" @click="emit('logout')">
        <i class="bi bi-box-arrow-right" aria-hidden="true"></i><span class="hidden sm:inline">Log out</span>
      </button>
    </div>
  </header>
</template>
