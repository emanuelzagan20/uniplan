<script setup>
import { ref } from 'vue'
import CourseCard from '../components/CourseCard.vue'

const courses = ref([
  { id: 1, name: 'Web Technologies', code: 'TAW 2026', instructor: 'Course project', progress: 68, icon: 'bi-code-slash', color: 'bg-indigo-50 text-indigo-700', next: 'Complete UniPlan project interface' },
  { id: 2, name: 'Databases', code: 'DB 2026', instructor: 'Lecture notes', progress: 42, icon: 'bi-database', color: 'bg-emerald-50 text-emerald-700', next: 'Review relational model' },
  { id: 3, name: 'Business Economics', code: 'BE 2026', instructor: 'Seminar work', progress: 81, icon: 'bi-graph-up-arrow', color: 'bg-amber-50 text-amber-700', next: 'Prepare seminar questions' },
  { id: 4, name: 'Mathematics', code: 'MATH 2026', instructor: 'Practice', progress: 55, icon: 'bi-calculator', color: 'bg-sky-50 text-sky-700', next: 'Solve exercise set 3' },
])
const selectedCourse = ref(null)
function openCourse(id) { selectedCourse.value = courses.value.find(course => course.id === id) || null }
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3"><div><h2 class="font-bold text-ink">Your semester</h2><p class="mt-1 text-xs text-slate-400">A quick overview of the subjects you are studying.</p></div><span class="rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-500 ring-1 ring-line">Semester 1 · 2026/27</span></div>
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><CourseCard v-for="course in courses" :key="course.id" :course="course" @open="openCourse" /></div>
    <section v-if="selectedCourse" class="card-shadow rounded-2xl border border-brand-100 bg-white p-5 sm:p-6">
      <div class="flex flex-wrap items-start justify-between gap-3"><div><p class="text-xs font-bold uppercase tracking-wider text-brand-600">Course overview</p><h3 class="mt-1 text-lg font-bold text-ink">{{ selectedCourse.name }}</h3><p class="mt-1 text-xs text-slate-400">{{ selectedCourse.code }} · {{ selectedCourse.instructor }}</p></div><button type="button" class="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100" @click="selectedCourse = null">Close <i class="bi bi-x-lg ml-1"></i></button></div>
      <div class="mt-5 grid gap-4 sm:grid-cols-2"><div class="rounded-xl bg-slate-50 p-4"><p class="text-xs text-slate-400">Course progress</p><p class="mt-1 text-2xl font-extrabold text-ink">{{ selectedCourse.progress }}%</p></div><div class="rounded-xl bg-slate-50 p-4"><p class="text-xs text-slate-400">Next step</p><p class="mt-2 text-sm font-semibold text-ink">{{ selectedCourse.next }}</p></div></div>
    </section>
    <div class="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 text-sm text-slate-500"><i class="bi bi-info-circle mr-2 text-brand-600"></i>Course information is sample data for the first front-end version. A database and user accounts are planned for a later project stage.</div>
  </section>
</template>
