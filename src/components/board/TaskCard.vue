<template>
  <div
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
    @click="$emit('edit', task)"
    :class="[
      'bg-white border border-slate-100 rounded-2xl p-4.5 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all duration-200 group select-none relative',
      isDragging ? 'opacity-40 border-dashed border-primary/40 bg-primary/5' : ''
    ]"
  >
    <!-- Priority Badge -->
    <div class="flex items-center justify-between mb-3">
      <span
        :class="[
          'text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wide uppercase',
          priorityClasses[task.priority] || 'bg-slate-50 text-slate-600'
        ]"
      >
        {{ task.priority }}
      </span>
      
      <!-- Option Dots (Visual indicator) -->
      <button class="text-slate-400 group-hover:text-slate-600 p-0.5 rounded hover:bg-slate-50 transition-colors cursor-pointer" title="Edit task">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </div>

    <!-- Task Title -->
    <h4 class="text-sm font-semibold text-slate-800 leading-snug group-hover:text-primary transition-colors duration-200 mb-3.5">
      {{ task.title }}
    </h4>

    <!-- Footer: Due Date & Assignee -->
    <div class="flex items-center justify-between border-t border-slate-50 pt-3">
      <!-- Date -->
      <div class="flex items-center gap-1.5 text-slate-400">
        <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span class="text-[11px] font-medium tracking-wide" :class="isOverdue ? 'text-red-500 font-semibold' : ''">
          {{ formattedDate }}
        </span>
      </div>

      <!-- Assignee Avatar bubble -->
      <div
        :title="'Assigned to ' + task.assignee"
        class="h-6 w-6 rounded-lg bg-gradient-to-br from-primary/10 to-indigo-600/10 border border-slate-100 flex items-center justify-center text-primary font-bold text-[10px]"
      >
        {{ assigneeInitials }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  }
})

const emit = defineEmits(['edit'])

const isDragging = ref(false)

const priorityClasses = {
  High: 'bg-red-50 text-red-700 border border-red-100/50',
  Medium: 'bg-amber-50 text-amber-700 border border-amber-100/50',
  Low: 'bg-slate-50 text-slate-600 border border-slate-100/50',
}

const assigneeInitials = computed(() => {
  if (!props.task.assignee) return '?'
  return props.task.assignee.substring(0, 2).toUpperCase()
})

const formattedDate = computed(() => {
  if (!props.task.dueDate) return ''
  const dateObj = new Date(props.task.dueDate)
  return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
})

// Today is June 1, 2026 based on metadata
const isOverdue = computed(() => {
  if (props.task.status === 'Done') return false
  const today = new Date('2026-06-01')
  const dueDate = new Date(props.task.dueDate)
  return dueDate < today
})

const handleDragStart = (e) => {
  isDragging.value = true
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', props.task.id.toString())
}

const handleDragEnd = () => {
  isDragging.value = false
}
</script>
