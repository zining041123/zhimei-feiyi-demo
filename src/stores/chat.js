import { defineStore } from 'pinia'
import { ref } from 'vue'

function genId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `s-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useChatStore = defineStore('chat', () => {
  const isOpen = ref(false)
  const sessionId = ref(genId())
  const messages = ref([])
  const loading = ref(false)

  function toggle() {
    isOpen.value = !isOpen.value
  }

  function open() {
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  function resetSession() {
    sessionId.value = genId()
    messages.value = []
  }

  return { isOpen, sessionId, messages, loading, toggle, open, close, resetSession, genId }
})
