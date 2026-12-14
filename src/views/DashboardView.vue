<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import StatCard from '../components/StatCard.vue'
import TaskItem from '../components/TaskItem.vue'
import CourseCard from '../components/CourseCard.vue'

const router = useRouter()
const tasks = ref([
  { id: 1, title: 'Finish the web technologies project outline', course: 'Web Technologies', due: 'Today', priority: 'High', done: false },
  { id: 2, title: 'Review database normalization notes', course: 'Databases', due: 'Tomorrow', priority: 'Medium', done: false },
  { id: 3, title: 'Prepare economics seminar questions', course: 'Economics', due: 'Friday', priority: 'Low', done: true },
])
const courses = ref([
  { id: 1, name: 'Web Technologies', code: 'TAW 2026', instructor: 'Course project', progress: 68, icon: 'bi-code-slash', color: 'bg-indigo-50 text-indigo-700' },
  { id: 2, name: 'Databases', code: 'DB 2026', instructor: 'Lecture notes', progress: 42, icon: 'bi-database', color: 'bg-emerald-50 text-emerald-700' },
  { id: 3, name: 'Business Economics', code: 'BE 2026', instructor: 'Seminar work', progress: 81, icon: 'bi-graph-up-arrow', color: 'bg-amber-50 text-amber-700' },
])
function toggleTask(id) { const task = tasks.value.find(item => item.id === id); if (task) task.done = !task.done }
function removeTask(id) { tasks.value = tasks.value.filter(item => item.id !== id) }
function openCourse() { router.push('/courses') }
</script>

<template>
  <section class="space-y-7">
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p class="text-sm text-slate-500">Monday, December 14, 2026</p><h2 class="mt-1 text-xl font-bold text-ink">Welcome back, Manu <span aria-hidden="true">👋</span></h2><p class="mt-1 text-sm text-slate-500">Here is what is happening with your studies.</p></div><RouterLink to="/tasks" class="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-700"><i class="bi bi-plus-lg"></i> Add a task</RouterLink></div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Tasks to do" value="8" note="Across all courses" icon="bi-list-check" tone="brand" @select="router.push('/tasks')" />
      <StatCard label="Completed this week" value="12" note="Great progress so far" icon="bi-check2-circle" tone="emerald" @select="router.push('/tasks')" />
      <StatCard label="Upcoming deadlines" value="4" note="Next 7 days" icon="bi-calendar-event" tone="amber" @select="router.push('/tasks')" />
      <StatCard label="Study time" value="9.5h" note="This week" icon="bi-clock-history" tone="sky" @select="router.push('/courses')" />
    </div>

    <div class="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
      <section class="card-shadow rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div class="mb-5 flex items-center justify-between"><div><h3 class="font-bold text-ink">Upcoming tasks</h3><p class="mt-1 text-xs text-slate-400">Your next priorities</p></div><RouterLink to="/tasks" class="text-xs font-bold text-brand-600 hover:text-brand-700">View all <i class="bi bi-arrow-right"></i></RouterLink></div>
        <div class="space-y-3"><TaskItem v-for="task in tasks" :key="task.id" :task="task" @toggle="toggleTask" @remove="removeTask" /></div>
        <p v-if="tasks.length === 0" class="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">You're all caught up. Nice work!</p>
      </section>
      <section class="card-shadow rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div class="mb-5"><h3 class="font-bold text-ink">Study focus</h3><p class="mt-1 text-xs text-slate-400">A simple weekly overview</p></div>
        <div class="flex h-44 items-end justify-between gap-2 border-b border-line pb-2">
          <div v-for="bar in [{d:'M',h:42},{d:'T',h:68},{d:'W',h:54},{d:'T',h:86},{d:'F',h:60},{d:'S',h:34},{d:'S',h:22}]" :key="bar.d + bar.h" class="flex flex-1 flex-col items-center gap-2"><div class="w-full max-w-8 rounded-t-lg bg-brand-100" :style="{height: `${bar.h}%`}"></div><span class="text-[10px] text-slate-400">{{ bar.d }}</span></div>
        </div>
        <div class="mt-5 rounded-xl bg-brand-50 p-4"><p class="text-xs font-semibold text-brand-700">This week's goal</p><p class="mt-1 text-2xl font-extrabold text-ink">12 / 15 hours</p><div class="mt-3 h-2 overflow-hidden rounded-full bg-white"><div class="h-full w-4/5 rounded-full bg-brand-500"></div></div></div>
      </section>
    </div>

    <section><div class="mb-4 flex items-center justify-between"><div><h3 class="font-bold text-ink">Your courses</h3><p class="mt-1 text-xs text-slate-400">Continue where you left off</p></div><RouterLink to="/courses" class="text-xs font-bold text-brand-600">All courses <i class="bi bi-arrow-right"></i></RouterLink></div><div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3"><CourseCard v-for="course in courses" :key="course.id" :course="course" @open="openCourse" /></div></section>
  </section>
</template>
