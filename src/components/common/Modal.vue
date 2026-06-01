<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="show"
        class="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        @click.self="closeOnBackdrop"
      >
        <!-- Modal Panel -->
        <Transition
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          enter-to-class="opacity-100 translate-y-0 sm:scale-100"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-y-0 sm:scale-100"
          leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
        >
          <div
            v-if="show"
            :class="[
              'w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col',
              maxWidthClasses[maxWidth]
            ]"
            role="dialog"
            aria-modal="true"
          >
            <!-- Header -->
            <div class="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between">
              <h3 class="text-lg font-semibold text-slate-900">
                <slot name="title">Modal Title</slot>
              </h3>
              <button
                @click="close"
                class="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                title="Close"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Content Body -->
            <div class="px-6 py-5 flex-1 overflow-y-auto max-h-[70vh]">
              <slot name="body"></slot>
            </div>

            <!-- Footer -->
            <div v-if="$slots.footer" class="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  show: {
    type: Boolean,
    required: true,
  },
  maxWidth: {
    type: String,
    default: 'md', // sm, md, lg, xl
  },
  closeable: {
    type: Boolean,
    default: true,
  }
})

const emit = defineEmits(['close'])

const maxWidthClasses = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

const close = () => {
  if (props.closeable) {
    emit('close')
  }
}

const closeOnBackdrop = () => {
  close()
}

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && props.show) {
    close()
  }
}

// Watch modal state to manage body scroll
watch(() => props.show, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
  document.body.style.overflow = ''
})
</script>
