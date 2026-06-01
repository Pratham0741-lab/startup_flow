<template>
  <form @submit.prevent="handleSend" class="relative flex items-center">
    <input
      type="text"
      v-model="text"
      placeholder="Ask TaskFlow AI..."
      :disabled="disabled"
      class="block w-full pl-4 pr-12 py-3 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200 disabled:opacity-50 disabled:bg-slate-50"
    />
    <button
      type="submit"
      :disabled="!text.trim() || disabled"
      class="absolute right-2 p-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-all duration-200 disabled:opacity-30 disabled:bg-primary shadow-sm shadow-primary/20 cursor-pointer"
      title="Send message"
    >
      <svg class="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  disabled: {
    type: Boolean,
    default: false,
  }
})

const emit = defineEmits(['send'])

const text = ref('')

const handleSend = () => {
  const messageText = text.value.trim()
  if (!messageText) return
  
  emit('send', messageText)
  text.value = ''
}
</script>
