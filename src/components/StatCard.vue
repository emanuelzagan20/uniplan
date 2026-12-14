<script setup>
defineProps({ label: { type: String, required: true }, value: { type: [String, Number], required: true }, note: { type: String, default: '' }, icon: { type: String, default: 'bi-graph-up' }, tone: { type: String, default: 'brand' } })
const emit = defineEmits(['select'])
const tones = { brand: 'bg-brand-50 text-brand-700', amber: 'bg-amber-50 text-amber-700', emerald: 'bg-emerald-50 text-emerald-700', sky: 'bg-sky-50 text-sky-700' }
</script>

<template>
  <button type="button" class="card-shadow w-full rounded-2xl border border-line bg-white p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md" @click="emit('select', label)">
    <div class="flex items-start justify-between"><span class="text-sm font-medium text-slate-500">{{ label }}</span><span class="grid h-10 w-10 place-items-center rounded-xl" :class="tones[tone] || tones.brand"><i class="bi text-lg" :class="icon"></i></span></div>
    <p class="mt-4 text-3xl font-extrabold tracking-tight text-ink">{{ value }}</p><p class="mt-1 text-xs text-slate-400">{{ note }}</p>
  </button>
</template>
