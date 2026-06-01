<template>
  <div class="min-h-screen bg-slate-50/50 flex flex-col">
    <!-- Header Navbar -->
    <TopNavbar />

    <!-- Main Content Workspace -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6">
      <!-- Welcome Greeting -->
      <WelcomeBanner />

      <!-- Mobile Search Bar (Only visible on screens smaller than md) -->
      <div class="block md:hidden bg-white p-4 border border-slate-100 rounded-2xl shadow-sm">
        <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Search Workspace</label>
        <SearchBar />
      </div>

      <!-- KPI Statistics Grid -->
      <StatsGrid />

      <!-- Workspace Dashboard Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Kanban Board Area (Left Section) -->
        <section class="lg:col-span-8 space-y-6">
          <TaskBoard />
        </section>

        <!-- Sidebar Section (Right Section) -->
        <aside class="lg:col-span-4 space-y-6">
          <!-- AI Assistant Panel -->
          <AiAssistant />
          
          <!-- Activity Feed -->
          <ActivityFeed />
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import TopNavbar from '@/components/layout/TopNavbar.vue'
import WelcomeBanner from '@/components/dashboard/WelcomeBanner.vue'
import StatsGrid from '@/components/dashboard/StatsGrid.vue'
import TaskBoard from '@/components/board/TaskBoard.vue'
import AiAssistant from '@/components/ai/AiAssistant.vue'
import ActivityFeed from '@/components/dashboard/ActivityFeed.vue'
import SearchBar from '@/components/common/SearchBar.vue'
</script>
