<template>
  <div class="float-wrap">
    <transition name="zoom">
      <div v-if="chat.isOpen" class="panel zm-card">
        <div class="panel-head">
          <span class="zm-serif">小绣助手</span>
          <el-button text @click="chat.close">
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
        <div ref="scrollRef" class="msgs">
          <div v-for="(m, i) in chat.messages" :key="i" :class="['msg', m.role]">
            <div class="bubble-stack">
              <div class="bubble">{{ m.content }}</div>
              <div v-if="m.knowledgeHint" class="meta-hint">{{ m.knowledgeHint }}</div>
            </div>
          </div>
        </div>
        <div class="panel-foot">
          <el-input
            v-model="input"
            type="textarea"
            :rows="2"
            placeholder="向小绣提问…"
            @keydown.enter.exact.prevent="send"
          />
          <el-button type="primary" :loading="chat.loading" class="send" @click="send">发送</el-button>
        </div>
      </div>
    </transition>
    <button type="button" class="fab" aria-label="打开小绣助手" @click="onFabClick">
      <img class="fab-img" src="/ai-character.png" alt="小绣" />
    </button>
  </div>
</template>

<script setup>
import { nextTick, ref, watch } from 'vue'
import { Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import api from '@/api/index'
import { formatKnowledgeAugmentationHint } from '@/utils/aiKnowledgeHint'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'

const chat = useChatStore()
const auth = useAuthStore()
const input = ref('')
const scrollRef = ref(null)

watch(
  () => chat.messages.length,
  async () => {
    await nextTick()
    if (scrollRef.value) scrollRef.value.scrollTop = scrollRef.value.scrollHeight
  }
)

function onFabClick() {
  chat.toggle()
}

async function send() {
  const text = input.value.trim()
  if (!text) return
  if (!auth.isLogin) {
    ElMessage.warning('请先登录后体验AI功能')
    return
  }
  chat.messages.push({ role: 'user', content: text })
  input.value = ''
  chat.loading = true
  try {
    const res = await api.post('/api/ai/chat', {
      sessionId: chat.sessionId,
      message: text,
      convType: 'GENERAL',
    })
    chat.messages.push({
      role: 'assistant',
      content: res.reply,
      knowledgeHint: formatKnowledgeAugmentationHint(res),
    })
  } finally {
    chat.loading = false
  }
}
</script>

<style scoped>
.float-wrap {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 100;
}
.fab {
  width: 72px;
  height: 72px;
  padding: 0;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 10px 36px rgba(110, 20, 25, 0.35);
  cursor: pointer;
  overflow: hidden;
  background: #fff;
  animation: bob 3s ease-in-out infinite;
}
.fab:focus-visible {
  outline: 3px solid var(--zm-gold);
  outline-offset: 2px;
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}
.fab-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}
.panel {
  position: absolute;
  right: 0;
  bottom: 88px;
  width: 380px;
  max-width: calc(100vw - 32px);
  height: 520px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid var(--zm-border);
  color: var(--zm-header-bg);
  font-size: 1.1rem;
  font-weight: 600;
}
.msgs {
  flex: 1;
  overflow: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--zm-bg-2);
}
.msg.user {
  align-self: flex-end;
}
.msg.assistant {
  align-self: flex-start;
}
.bubble-stack {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
  max-width: 300px;
}
.msg.assistant .bubble-stack {
  align-items: flex-start;
}
.meta-hint {
  font-size: 11px;
  line-height: 1.35;
  color: var(--zm-text-dim);
  opacity: 0.92;
}
.bubble {
  max-width: 300px;
  padding: 11px 14px;
  border-radius: 12px;
  line-height: 1.55;
  font-size: 1rem;
}
.msg.user .bubble {
  background: rgba(184, 134, 11, 0.18);
  border: 1px solid var(--zm-border);
  color: var(--zm-text);
}
.msg.assistant .bubble {
  background: #fff;
  border: 1px solid var(--zm-border);
  color: var(--zm-text);
}
.panel-foot {
  padding: 12px;
  border-top: 1px solid var(--zm-border);
  display: flex;
  gap: 10px;
  align-items: flex-end;
  background: var(--zm-bg);
}
.send {
  flex-shrink: 0;
}
.zoom-enter-active,
.zoom-leave-active {
  transition: all 0.2s ease;
}
.zoom-enter-from,
.zoom-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.96);
}
</style>
