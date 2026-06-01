<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 fade-in">
    <!-- Card 1: Total Tasks -->
    <StatCard
      title="Total Tasks"
      :value="taskStore.stats.total"
      growth="+12%"
      :growth-is-positive="true"
      icon-class="bg-primary/10 text-primary"
    >
      <template #icon>
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </template>
    </StatCard>

    <!-- Card 2: In Progress -->
    <StatCard
      title="In Progress"
      :value="taskStore.stats.inProgress"
      growth="+5%"
      :growth-is-positive="true"
      icon-class="bg-amber-50 text-amber-500"
    >
      <template #icon>
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </template>
    </StatCard>

    <!-- Card 3: Completed -->
    <StatCard
      title="Completed"
      :value="taskStore.stats.completed"
      growth="+18%"
      :growth-is-positive="true"
      icon-class="bg-emerald-50 text-emerald-500"
    >
      <template #icon>
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </template>
    </StatCard>

    <!-- Card 4: Team Members -->
    <StatCard
      title="Team Members"
      :value="taskStore.stats.teamMembers"
      growth="Active"
      :growth-is-positive="true"
      icon-class="bg-blue-50 text-blue-500"
    >
      <template #icon>
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </template>
    </StatCard>
  </div>
</template>

<script setup>
import { useTaskStore } from '@/stores/taskStore'
import StatCard from './StatCard.vue'

const taskStore = useTaskStore()
</script>
