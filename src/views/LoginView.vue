<template>
  <div class="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 fade-in">
    <div class="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
      <!-- Logo -->
      <div class="flex items-center gap-2.5 mb-6">
        <div class="h-10 w-10 bg-primary flex items-center justify-center rounded-xl shadow-lg shadow-primary/20">
          <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span class="text-2xl font-bold text-slate-900 tracking-tight">TaskFlow</span>
      </div>

      <!-- Welcome Card -->
      <div class="bg-white py-8 px-4 border border-slate-100 shadow-sm rounded-2xl sm:px-10 w-full">
        <div class="mb-6 text-center">
          <h2 class="text-xl font-bold text-slate-900 tracking-tight">Welcome Back!</h2>
          <p class="text-xs text-slate-400 font-semibold mt-1">Please sign in to access your dashboard</p>
        </div>

        <LoginForm />

        <!-- Footer link -->
        <div class="mt-6 text-center border-t border-slate-50 pt-5">
          <p class="text-xs text-slate-500 font-medium">
            Don't have an account?
            <RouterLink
              to="/register"
              class="text-primary hover:text-primary-hover font-bold transition-colors ml-1 hover:underline"
            >
              Create Account
            </RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import LoginForm from '@/components/auth/LoginForm.vue'
</script>
