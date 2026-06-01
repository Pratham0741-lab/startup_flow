import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('taskflow_user') || 'null'))
  const isAuthenticated = ref(!!user.value)

  const login = (email, password) => {
    // Simulated authentication. Accept any credentials for now.
    const name = email.split('@')[0]
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1)
    
    user.value = {
      name: formattedName || 'Pratham',
      email: email,
    }
    isAuthenticated.value = true
    localStorage.setItem('taskflow_user', JSON.stringify(user.value))
    return true
  }

  const register = (name, email, password) => {
    // Simulated registration.
    user.value = {
      name: name,
      email: email,
    }
    isAuthenticated.value = true
    localStorage.setItem('taskflow_user', JSON.stringify(user.value))
    return true
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('taskflow_user')
  }

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout,
  }
})
