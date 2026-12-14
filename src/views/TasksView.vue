<script setup>
import { ref } from 'vue'
import TaskItem from '../components/TaskItem.vue'

const tasks = ref([
  { id: 1, title: 'Finish the web technologies project outline', course: 'Web Technologies', due: 'Dec 14', date: '2026-12-14', priority: 'High', done: false },
  { id: 2, title: 'Review database normalization notes', course: 'Databases', due: 'Dec 15', date: '2026-12-15', priority: 'Medium', done: false },
  { id: 3, title: 'Prepare economics seminar questions', course: 'Economics', due: 'Dec 18', date: '2026-12-18', priority: 'Low', done: true },
])
const title = ref('')
const course = ref('Web Technologies')
const dueDate = ref('2026-12-20')
const priority = ref('Medium')
const error = ref('')
const filter = ref('All')
function filteredTasks() { return tasks.value.filter(task => filter.value === 'All' || (filter.value === 'Completed' ? task.done : !task.done)) }
function addTask() {
  if (!title.value.trim()) { error.value = 'Please enter a task title.'; return }
  if (!dueDate.value) { error.value = 'Please choose a due date.'; return }
  const date = new Date(`${dueDate.value}T12:00:00`)
  const formatted = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
  tasks.value.unshift({ id: Date.now(), title: title.value.trim(), course: course.value, due: formatted, date: dueDate.value, priority: priority.value, done: false })
  title.value = ''; error.value = ''
}
function toggleTask(id) { const task = tasks.value.find(item => item.id === id); if (task) task.done = !task.done }
function removeTask(id) { tasks.value = tasks.value.filter(item => item.id !== id) }
</script>

<template>
  <section class="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
    <div class="card-shadow rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 class="font-bold text-ink">Assignment list</h2><p class="mt-1 text-xs text-slate-400">Add, complete or remove your tasks.</p></div><span class="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">{{ tasks.filter(t => !t.done).length }} remaining</span></div>
      <div class="mb-4 flex flex-wrap gap-2"><button v-for="option in ['All','Active','Completed']" :key="option" type="button" class="rounded-lg px-3 py-2 text-xs font-bold" :class="filter === option ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'" @click="filter = option">{{ option }}</button></div>
      <div class="space-y-3"><TaskItem v-for="task in filteredTasks()" :key="task.id" :task="task" @toggle="toggleTask" @remove="removeTask" /></div>
      <p v-if="filteredTasks().length === 0" class="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">No tasks in this view.</p>
    </div>

    <aside class="card-shadow rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div class="mb-5"><span class="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700"><i class="bi bi-plus-lg text-lg"></i></span><h2 class="mt-3 font-bold text-ink">Create a task</h2><p class="mt-1 text-xs text-slate-400">Keep the next step small and clear.</p></div>
      <form class="space-y-4" @submit.prevent="addTask">
        <div><label for="task-title" class="mb-1.5 block text-xs font-bold text-slate-600">Task title</label><input id="task-title" v-model="title" class="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="e.g. Read chapter 4" /></div>
        <div><label for="task-course" class="mb-1.5 block text-xs font-bold text-slate-600">Course</label><select id="task-course" v-model="course" class="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand-500"><option>Web Technologies</option><option>Databases</option><option>Economics</option><option>Mathematics</option></select></div>
        <div><label for="task-date" class="mb-1.5 block text-xs font-bold text-slate-600">Due date</label><input id="task-date" v-model="dueDate" type="date" class="w-full rounded-xl border border-line px-3 py-3 text-sm outline-none focus:border-brand-500" /></div>
        <div><label for="task-priority" class="mb-1.5 block text-xs font-bold text-slate-600">Priority</label><select id="task-priority" v-model="priority" class="w-full rounded-xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-brand-500"><option>Low</option><option>Medium</option><option>High</option></select></div>
        <p v-if="error" class="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">{{ error }}</p>
        <button type="submit" class="w-full rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white hover:bg-brand-700">Add task <i class="bi bi-arrow-right ml-1"></i></button>
      </form>
    </aside>
  </section>
</template>
