<template>
  <button
    @click="$emit('click')"
    class="inline-flex items-center text-left text-xs bg-slate-50 hover:bg-primary/5 text-slate-600 hover:text-primary border border-slate-200 hover:border-primary/20 px-3.5 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-sm cursor-pointer"
  >
    <svg class="h-3.5 w-3.5 mr-2 text-primary/60 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
    <span>{{ label }}</span>
  </button>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  }
})

defineEmits(['click'])
</script>
