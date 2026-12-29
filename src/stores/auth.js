import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api/index'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  const isLogin = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'ADMIN')

  function persist() {
    if (token.value) localStorage.setItem('token', token.value)
    else localStorage.removeItem('token')
    if (user.value) localStorage.setItem('user', JSON.stringify(user.value))
    else localStorage.removeItem('user')
  }

  async function login(payload) {
    const data = await api.post('/api/auth/login', payload)
    token.value = data.token
    user.value = data.user
    persist()
    return data
  }

  async function register(payload) {
    const data = await api.post('/api/auth/register', payload)
    token.value = data.token
    user.value = data.user
    persist()
    return data
  }

  function logout() {
    token.value = ''
    user.value = null
    persist()
  }

  async function fetchMe() {
    const me = await api.get('/api/auth/me')
    user.value = me
    persist()
    return me
  }

  return { token, user, isLogin, isAdmin, login, register, logout, fetchMe, persist }
})
