<template>
  <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-start gap-4">
    <!-- Icon Container -->
    <div :class="['p-3 rounded-xl flex items-center justify-center shrink-0', iconClass]">
      <!-- Slot for custom SVG icons -->
      <slot name="icon">
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </slot>
    </div>

    <!-- Details -->
    <div class="flex-1 min-w-0">
      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider truncate mb-1">
        {{ title }}
      </p>
      <h3 class="text-2xl font-bold text-slate-900 tracking-tight leading-none mb-2">
        {{ value }}
      </h3>
      
      <!-- Growth Indicator -->
      <div v-if="growth" class="flex items-center gap-1">
        <span
          :class="[
            'inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md leading-none',
            growthIsPositive ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 bg-slate-50'
          ]"
        >
          <!-- Up arrow icon -->
          <svg v-if="growthIsPositive" class="h-3 w-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          {{ growth }}
        </span>
        <span class="text-[10px] text-slate-400 font-medium whitespace-nowrap">from last week</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [Number, String],
    required: true,
  },
  growth: {
    type: String,
    default: '',
  },
  growthIsPositive: {
    type: Boolean,
    default: true,
  },
  iconClass: {
    type: String,
    default: 'bg-primary/10 text-primary',
  }
})
</script>
