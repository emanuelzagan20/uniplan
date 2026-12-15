<script setup>
const props = defineProps({
  task: { type: Object, required: true },
  relativeDueDate: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle', 'remove'])
const priorityClass = { High: 'bg-rose-50 text-rose-700', Medium: 'bg-amber-50 text-amber-700', Low: 'bg-emerald-50 text-emerald-700' }

function formatDueDate(date) {
  const dueDate = new Date(`${date}T12:00:00`)
  if (!props.relativeDueDate) return dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })

  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const daysUntilDue = Math.round((dueDate - today) / (24 * 60 * 60 * 1000))

  if (daysUntilDue === 0) return 'Today'
  if (daysUntilDue === 1) return 'Tomorrow'
  if (daysUntilDue === -1) return 'Yesterday'
  if (daysUntilDue > 1 && daysUntilDue < 7) return dueDate.toLocaleDateString('en-GB', { weekday: 'long' })
  return dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}
</script>

<template>
  <article class="flex items-start gap-3 rounded-xl border border-line bg-white p-4">
    <button type="button" class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border" :class="task.done ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 text-transparent'" :aria-label="task.done ? 'Mark as not done' : 'Mark as done'" @click="emit('toggle', task.id)"><i class="bi bi-check text-sm"></i></button>
    <div class="min-w-0 flex-1"><p class="text-sm font-semibold" :class="task.done ? 'text-slate-400 line-through' : 'text-ink'">{{ task.title }}</p><p class="mt-1 text-xs text-slate-400">{{ task.course }} · Due {{ formatDueDate(task.date) }}</p></div>
    <span class="rounded-full px-2.5 py-1 text-[10px] font-bold" :class="priorityClass[task.priority] || priorityClass.Medium">{{ task.priority }}</span>
    <button type="button" class="ml-1 text-slate-300 transition hover:text-rose-500" aria-label="Delete task" @click="emit('remove', task.id)"><i class="bi bi-trash3"></i></button>
  </article>
</template>
