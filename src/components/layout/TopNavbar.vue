<template>
  <nav class="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-3.5 flex items-center justify-between">
    <!-- Left: Logo -->
    <div class="flex items-center gap-2.5">
      <div class="h-9 w-9 bg-primary flex items-center justify-center rounded-xl shadow-md shadow-primary/20">
        <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <span class="text-xl font-bold text-slate-900 tracking-tight">TaskFlow</span>
    </div>

    <!-- Center: Search Bar (Hidden on Mobile) -->
    <div class="hidden md:flex flex-1 justify-center px-8">
      <SearchBar />
    </div>

    <!-- Right: User Profile & Quick Actions -->
    <div class="flex items-center gap-4">
      <UserProfile />
    </div>
  </nav>
</template>

<script setup>
import SearchBar from '@/components/common/SearchBar.vue'
import UserProfile from './UserProfile.vue'
</script>
