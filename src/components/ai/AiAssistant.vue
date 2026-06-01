<template>
  <div class="bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col h-[525px] fade-in">
    <!-- Header -->
    <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-primary/5 to-indigo-50/5 rounded-t-2xl">
      <div class="flex items-center gap-2">
        <div class="h-6.5 w-6.5 bg-primary/10 text-primary flex items-center justify-center rounded-lg">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 class="text-xs font-bold text-slate-900 uppercase tracking-wider">AI Assistant</h3>
          <p class="text-[10px] text-emerald-500 font-semibold flex items-center gap-1 mt-0.5">
            <span class="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            Online
          </p>
        </div>
      </div>
      
      <!-- Clear chat -->
      <button @click="clearChat" class="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-50 rounded-lg cursor-pointer" title="Reset chat">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" />
        </svg>
      </button>
    </div>

    <!-- Messages Container -->
    <div
      ref="chatBoxRef"
      class="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-slate-50/20"
    >
      <div
        v-for="msg in aiStore.messages"
        :key="msg.id"
        :class="['flex flex-col max-w-[85%] rounded-2xl p-3.5 text-xs shadow-sm leading-relaxed', msg.sender === 'user' ? 'ml-auto bg-primary text-white rounded-br-none' : 'bg-white border border-slate-100 text-slate-800 rounded-bl-none']"
      >
        <!-- Formatted message text -->
        <div class="space-y-1.5 break-words" v-html="formatMessage(msg.text)"></div>
        <!-- Time stamp -->
        <span :class="['text-[9px] mt-1.5 block font-semibold text-right', msg.sender === 'user' ? 'text-primary-100' : 'text-slate-400']">
          {{ msg.time }}
        </span>
      </div>

      <!-- Typing Indicator -->
      <div v-if="aiStore.isTyping" class="flex flex-col max-w-[85%] bg-white border border-slate-100 rounded-2xl rounded-bl-none p-3.5 shadow-sm mr-auto">
        <div class="flex items-center gap-1.5 py-1">
          <span class="h-2 w-2 bg-slate-300 rounded-full animate-bounce"></span>
          <span class="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
          <span class="h-2 w-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
        </div>
      </div>
    </div>

    <!-- Quick Action Suggestions -->
    <div class="px-4 py-2 border-t border-slate-100 bg-white">
      <div class="flex gap-2 overflow-x-auto no-scrollbar py-1">
        <SuggestionCard
          v-for="sug in aiStore.suggestions"
          :key="sug.value"
          :label="sug.label"
          @click="handleSuggestion(sug.value)"
          class="shrink-0"
        />
      </div>
    </div>

    <!-- Input Footer -->
    <div class="p-4 border-t border-slate-100 bg-white rounded-b-2xl">
      <ChatInput :disabled="aiStore.isTyping" @send="handleSend" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { useAiStore } from '@/stores/aiStore'
import SuggestionCard from './SuggestionCard.vue'
import ChatInput from './ChatInput.vue'

const aiStore = useAiStore()
const chatBoxRef = ref(null)

const scrollToBottom = async () => {
  await nextTick()
  if (chatBoxRef.value) {
    chatBoxRef.value.scrollTo({
      top: chatBoxRef.value.scrollHeight,
      behavior: 'smooth'
    })
  }
}

// Watch messages and typing state to auto-scroll
watch(() => aiStore.messages.length, scrollToBottom)
watch(() => aiStore.isTyping, scrollToBottom)

const handleSend = (text) => {
  aiStore.sendMessage(text)
}

const handleSuggestion = (val) => {
  aiStore.sendMessage(val)
}

const clearChat = () => {
  aiStore.messages = [
    {
      id: Date.now(),
      sender: 'ai',
      text: "Chat history cleared. How can I help you next?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]
}

// Simple parser to format AI response (supporting bullet points and bold formatting)
const formatMessage = (text) => {
  if (!text) return ''
  
  // Escape HTML to prevent XSS
  let escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Match bold syntax: **text**
  escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
  
  // Match markdown headers: ### Header
  escaped = escaped.replace(/### (.*?)\n/g, '<h5 class="text-xs font-bold text-primary uppercase tracking-wider mb-2">$1</h5>')

  // Match italic syntax: *text*
  escaped = escaped.replace(/\*(.*?)\*/g, '<em class="italic text-slate-700">$1</em>')

  // Match linebreaks
  escaped = escaped.replace(/\n/g, '<br />')

  // Match bullet points: • or - at line start
  // Note: we do this after linebreaks so we can handle it line-by-line
  const lines = escaped.split('<br />')
  const formattedLines = lines.map(line => {
    const trimmed = line.trim()
    if (trimmed.startsWith('•') || trimmed.startsWith('&bull;') || trimmed.startsWith('-')) {
      const content = trimmed.substring(1).trim()
      return `<div class="flex items-start gap-1.5 my-1"><span class="text-primary font-bold">•</span><span>${content}</span></div>`
    }
    return line
  })
  
  return formattedLines.join('')
}

onMounted(() => {
  scrollToBottom()
})
</script>
