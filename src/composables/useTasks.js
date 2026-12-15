import { computed, ref } from 'vue'

const tasks = ref([
  { id: 1, title: 'Finish the web technologies project outline', course: 'Web Technologies', date: '2026-12-14', priority: 'High', done: false },
  { id: 2, title: 'Review database normalization notes', course: 'Databases', date: '2026-12-15', priority: 'Medium', done: false },
  { id: 3, title: 'Prepare economics seminar questions', course: 'Economics', date: '2026-12-18', priority: 'Low', done: true },
])

const activeTasks = computed(() => tasks.value.filter(task => !task.done))
const completedTasks = computed(() => tasks.value.filter(task => task.done))
const upcomingDeadlineCount = computed(() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const lastDay = new Date(today)
  lastDay.setDate(lastDay.getDate() + 7)

  return activeTasks.value.filter(task => {
    const dueDate = new Date(`${task.date}T00:00:00`)
    return dueDate >= today && dueDate <= lastDay
  }).length
})

function addTask(task) {
  tasks.value.unshift({ ...task, id: Date.now(), done: false })
}

function toggleTask(id) {
  const task = tasks.value.find(item => item.id === id)
  if (task) task.done = !task.done
}

function removeTask(id) {
  tasks.value = tasks.value.filter(task => task.id !== id)
}

export function useTasks() {
  return { tasks, activeTasks, completedTasks, upcomingDeadlineCount, addTask, toggleTask, removeTask }
}
