<template>
  <form @submit.prevent="handleSubmit" class="space-y-5">
    <!-- Error Alert -->
    <div
      v-if="errorMessage"
      class="p-3.5 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 flex items-center gap-2"
    >
      <svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span>{{ errorMessage }}</span>
    </div>

    <!-- Email -->
    <div>
      <label for="email" class="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Email Address</label>
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
          </svg>
        </div>
        <input
          id="email"
          type="email"
          v-model="email"
          placeholder="name@company.com"
          :class="[
            'block w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200',
            errors.email ? 'border-red-300 bg-red-50/10 focus:border-red-500 focus:ring-red-100' : 'border-slate-200 bg-slate-50/50'
          ]"
        />
      </div>
      <p v-if="errors.email" class="mt-1 text-xs text-red-500">{{ errors.email }}</p>
    </div>

    <!-- Password -->
    <div>
      <div class="flex items-center justify-between mb-1.5">
        <label for="password" class="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Password</label>
        <a
          href="#"
          @click.prevent="mockForgotPassword"
          class="text-xs text-primary hover:text-primary-hover font-medium transition-colors"
        >
          Forgot password?
        </a>
      </div>
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <input
          id="password"
          type="password"
          v-model="password"
          placeholder="••••••••"
          :class="[
            'block w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200',
            errors.password ? 'border-red-300 bg-red-50/10 focus:border-red-500 focus:ring-red-100' : 'border-slate-200 bg-slate-50/50'
          ]"
        />
      </div>
      <p v-if="errors.password" class="mt-1 text-xs text-red-500">{{ errors.password }}</p>
    </div>

    <!-- Submit Button -->
    <Button
      type="submit"
      variant="primary"
      size="md"
      :loading="isLoading"
      custom-class="w-full font-semibold shadow-md shadow-primary/20 hover:-translate-y-0.5"
    >
      Sign In
    </Button>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import Button from '@/components/common/Button.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const errorMessage = ref('')

const errors = reactive({
  email: '',
  password: '',
})

const validateForm = () => {
  let isValid = true
  errors.email = ''
  errors.password = ''

  if (!email.value) {
    errors.email = 'Email address is required'
    isValid = false
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    errors.email = 'Please enter a valid email address'
    isValid = false
  }

  if (!password.value) {
    errors.password = 'Password is required'
    isValid = false
  } else if (password.value.length < 6) {
    errors.password = 'Password must be at least 6 characters long'
    isValid = false
  }

  return isValid
}

const handleSubmit = () => {
  errorMessage.value = ''
  if (!validateForm()) return

  isLoading.value = true

  // Simulate networking delay
  setTimeout(() => {
    try {
      const success = authStore.login(email.value, password.value)
      if (success) {
        router.push('/dashboard')
      } else {
        errorMessage.value = 'Invalid email or password'
      }
    } catch (e) {
      errorMessage.value = 'An unexpected error occurred. Please try again.'
    } finally {
      isLoading.value = false
    }
  }, 1000)
}

const mockForgotPassword = () => {
  alert('Password reset link sent! (Mock Demo: Check console or type anything as password to login)')
}
</script>
