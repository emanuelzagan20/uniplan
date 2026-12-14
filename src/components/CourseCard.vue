<script setup>
defineProps({ course: { type: Object, required: true } })
const emit = defineEmits(['open'])
</script>

<template>
  <button type="button" class="card-shadow rounded-2xl border border-line bg-white p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md" @click="emit('open', course.id)">
    <div class="flex items-center justify-between"><span class="grid h-11 w-11 place-items-center rounded-xl text-lg" :class="course.color"><i class="bi" :class="course.icon"></i></span><i class="bi bi-arrow-up-right text-slate-300"></i></div>
    <p class="mt-4 text-base font-bold text-ink">{{ course.name }}</p><p class="mt-1 text-xs text-slate-400">{{ course.code }} · {{ course.instructor }}</p>
    <div class="mt-5 flex items-center justify-between text-xs"><span class="font-semibold text-slate-500">Course progress</span><span class="font-bold text-ink">{{ course.progress }}%</span></div>
    <div class="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-brand-500" :style="{ width: `${course.progress}%` }"></div></div>
  </button>
</template>
