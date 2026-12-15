<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

function submitLogin() {
  errorMessage.value = ''

  if (!login(email.value, password.value)) {
    errorMessage.value = 'The email or password is incorrect. Please try again.'
    return
  }

  router.replace({ name: 'dashboard' })
}
</script>

<template>
  <main class="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-8">
    <div class="pointer-events-none absolute -left-24 -top-28 -z-10 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl" aria-hidden="true"></div>
    <div class="pointer-events-none absolute -bottom-32 -right-24 -z-10 h-96 w-96 rounded-full bg-sky-100/60 blur-3xl" aria-hidden="true"></div>

    <section class="relative w-full max-w-[432px] rounded-3xl border border-white/80 bg-white/95 px-6 py-8 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 sm:px-9 sm:py-10">
      <div class="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-2xl font-extrabold text-white shadow-lg shadow-brand-600/20" aria-hidden="true">U</div>
      <div class="mb-7 text-center">
        <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">Your academic space</p>
        <h1 class="text-2xl font-extrabold tracking-tight text-ink sm:text-[27px]">Welcome to UniPlan</h1>
        <p class="mt-2 text-sm leading-6 text-muted">Sign in to organize your semester.</p>
      </div>

      <form class="space-y-5" @submit.prevent="submitLogin">
        <div>
          <label for="login-email" class="mb-2 block text-sm font-semibold text-ink">Email address</label>
          <div class="relative">
            <i class="bi bi-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
            <input
              id="login-email"
              v-model="email"
              type="email"
              autocomplete="username"
              required
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'login-error' : undefined"
              class="h-12 w-full rounded-xl border border-line bg-slate-50/70 pl-10 pr-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100/70"
            />
          </div>
        </div>

        <div>
          <label for="login-password" class="mb-2 block text-sm font-semibold text-ink">Password</label>
          <div class="relative">
            <i class="bi bi-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true"></i>
            <input
              id="login-password"
              v-model="password"
              type="password"
              autocomplete="current-password"
              required
              :aria-invalid="Boolean(errorMessage)"
              :aria-describedby="errorMessage ? 'login-error' : undefined"
              class="h-12 w-full rounded-xl border border-line bg-slate-50/70 pl-10 pr-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100/70"
            />
          </div>
        </div>

        <p v-if="errorMessage" id="login-error" role="alert" class="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {{ errorMessage }}
        </p>

        <button type="submit" class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white shadow-sm shadow-brand-600/20 transition hover:bg-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-100">
          Sign in <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </form>
    </section>
  </main>
</template>
