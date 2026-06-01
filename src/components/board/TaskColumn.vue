<template>
  <div
    class="flex flex-col bg-slate-50/50 border border-slate-100 rounded-2xl p-4.5 min-h-[500px] h-full transition-colors duration-200"
    :class="isDragOver ? 'bg-primary/5 border-dashed border-primary/20' : ''"
    @dragover.prevent
    @dragenter.prevent="handleDragEnter"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <!-- Column Header -->
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <!-- Status Indicator Dot -->
        <span :class="['h-2 w-2 rounded-full shrink-0', dotColorMap[status]]"></span>
        
        <!-- Status Title -->
        <h3 class="text-sm font-bold text-slate-800 tracking-tight">{{ status }}</h3>
        
        <!-- Task Count Pill -->
        <span class="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
          {{ tasks.length }}
        </span>
      </div>

      <!-- Add Task Button -->
      <button
        @click="$emit('addTask', status)"
        class="text-slate-400 hover:text-primary p-1 rounded-lg hover:bg-white border border-transparent hover:border-slate-100 shadow-sm hover:shadow-sm transition-all duration-200 cursor-pointer"
        title="Add task to this column"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>

    <!-- Task Cards List -->
    <div class="flex-1 space-y-3.5 overflow-y-auto no-scrollbar max-h-[70vh]">
      <div v-if="tasks.length === 0" class="flex flex-col items-center justify-center py-10 border border-dashed border-slate-200 rounded-2xl bg-white/40">
        <span class="text-xs font-semibold text-slate-400">No tasks</span>
      </div>
      
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @edit="$emit('editTask', $event)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import TaskCard from './TaskCard.vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
  },
  tasks: {
    type: Array,
    required: true,
  }
})

const emit = defineEmits(['addTask', 'editTask'])

const taskStore = useTaskStore()
const isDragOver = ref(false)

const dotColorMap = {
  'To Do': 'bg-slate-400',
  'In Progress': 'bg-amber-500',
  'Done': 'bg-emerald-500',
}

const handleDragEnter = () => {
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const handleDrop = (e) => {
  isDragOver.value = false
  const taskIdStr = e.dataTransfer.getData('text/plain')
  if (!taskIdStr) return
  
  const taskId = parseInt(taskIdStr, 10)
  if (!isNaN(taskId)) {
    taskStore.updateTaskStatus(taskId, props.status)
  }
}
</script>
