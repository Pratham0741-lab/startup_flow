<template>
  <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col h-full fade-in">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent Activity</h3>
      <span class="text-[10px] bg-slate-50 border border-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded-full">Live Feed</span>
    </div>

    <!-- Feed Container -->
    <div class="flex-1 overflow-y-auto max-h-[295px] pr-1 space-y-4 no-scrollbar">
      <div v-if="taskStore.activities.length === 0" class="text-center py-6 text-slate-400 text-xs font-medium">
        No recent activities yet.
      </div>
      
      <div
        v-for="activity in taskStore.activities"
        :key="activity.id"
        class="flex gap-3 text-xs leading-relaxed"
      >
        <!-- Icon Container -->
        <div :class="['h-7 w-7 rounded-lg shrink-0 flex items-center justify-center', iconBgMap[activity.action] || 'bg-slate-50 text-slate-500']">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              :d="iconPathMap[activity.action] || 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'"
            />
          </svg>
        </div>

        <!-- Description -->
        <div class="flex-1 min-w-0">
          <p class="text-slate-700">
            <span class="font-semibold text-slate-900">{{ activity.user }}</span>
            <span class="text-slate-500"> {{ activity.action }} </span>
            <span class="font-semibold text-slate-800">"{{ activity.target }}"</span>
            <span v-if="activity.detail" class="text-slate-400 font-medium"> {{ activity.detail }}</span>
          </p>
          <span class="text-[10px] text-slate-400 mt-0.5 block font-medium">{{ activity.time }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTaskStore } from '@/stores/taskStore'

const taskStore = useTaskStore()

const iconBgMap = {
  created: 'bg-primary/10 text-primary',
  completed: 'bg-emerald-50 text-emerald-500',
  moved: 'bg-blue-50 text-blue-500',
  deleted: 'bg-red-50 text-red-500',
  updated: 'bg-amber-50 text-amber-500',
  renamed: 'bg-amber-50 text-amber-500',
}

const iconPathMap = {
  created: 'M12 4v16m8-8H4',
  completed: 'M5 13l4 4L19 7',
  moved: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
  deleted: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  updated: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  renamed: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
}
</script>
