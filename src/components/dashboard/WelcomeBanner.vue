<template>
  <div class="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 fade-in">
    <div>
      <h1 class="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
        Welcome back, {{ authStore.user?.name || 'Pratham' }} 👋
      </h1>
      <p class="text-sm md:text-base text-slate-500 font-medium mt-1">
        Here's what's happening with your team today.
      </p>
    </div>
    
    <!-- Quick Date Badge -->
    <div class="bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-100 self-start md:self-auto flex items-center gap-2">
      <svg class="h-4.5 w-4.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <span class="text-xs font-semibold text-slate-700 tracking-wide">{{ currentDate }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

const currentDate = computed(() => {
  const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }
  return new Date().toLocaleDateString('en-US', options)
})
</script>
