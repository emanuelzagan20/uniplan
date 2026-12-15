import { ref } from 'vue'

const demoEmail = 'student@uniplan.demo'
const demoPassword = 'UniPlan123!'
const storageKey = 'uniplan-demo-authenticated'
const isAuthenticated = ref(sessionStorage.getItem(storageKey) === 'true')

function login(email, password) {
  if (email !== demoEmail || password !== demoPassword) {
    return false
  }

  sessionStorage.setItem(storageKey, 'true')
  isAuthenticated.value = true
  return true
}

function logout() {
  sessionStorage.removeItem(storageKey)
  isAuthenticated.value = false
}

export function useAuth() {
  return { isAuthenticated, login, logout }
}
