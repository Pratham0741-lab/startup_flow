<template>
  <div class="relative" ref="dropdownRef">
    <!-- Trigger Button -->
    <button
      @click="toggleDropdown"
      class="flex items-center gap-2.5 p-1 hover:bg-slate-50 rounded-xl transition-all duration-200 focus:outline-none cursor-pointer"
    >
      <!-- Avatar with Gradient -->
      <div class="h-8 w-8 bg-gradient-to-br from-primary to-indigo-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm shadow-sm">
        {{ userInitial }}
      </div>
      
      <!-- Name (Hidden on Mobile) -->
      <div class="hidden sm:block text-left">
        <p class="text-xs font-semibold text-slate-800 leading-none mb-0.5">{{ authStore.user?.name || 'Pratham' }}</p>
        <p class="text-[10px] text-slate-400 font-medium leading-none">Owner</p>
      </div>

      <!-- Chevron -->
      <svg
        :class="['h-4 w-4 text-slate-400 transition-transform duration-200', dropdownOpen ? 'rotate-180' : '']"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <!-- Dropdown Menu -->
    <transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="dropdownOpen"
        class="absolute right-0 mt-2.5 w-52 bg-white rounded-2xl border border-slate-100 shadow-lg py-2 z-50 origin-top-right focus:outline-none"
      >
        <!-- Info Header -->
        <div class="px-4 py-2 border-b border-slate-50">
          <p class="text-xs font-bold text-slate-800">{{ authStore.user?.name || 'Pratham' }}</p>
          <p class="text-[11px] text-slate-500 truncate mt-0.5">{{ authStore.user?.email || 'pratham@example.com' }}</p>
        </div>

        <!-- Links -->
        <div class="p-1">
          <a
            href="#"
            @click.prevent="mockSettings"
            class="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </a>
        </div>

        <!-- Logout -->
        <div class="p-1 border-t border-slate-50 mt-1">
          <button
            @click="handleLogout"
            class="flex w-full items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 rounded-xl hover:bg-red-50 transition-colors text-left cursor-pointer"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const dropdownOpen = ref(false)
const dropdownRef = ref(null)

const userInitial = computed(() => {
  const name = authStore.user?.name || 'Pratham'
  return name.charAt(0).toUpperCase()
})

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}

const handleLogout = () => {
  authStore.logout()
  dropdownOpen.value = false
  router.push('/')
}

const mockSettings = () => {
  alert('Settings panel - Demo feature only!')
  dropdownOpen.value = false
}

// Close dropdown when clicking outside
const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
