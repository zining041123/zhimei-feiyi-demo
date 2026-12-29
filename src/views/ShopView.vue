<template>
  <div>
    <PageBanner
      title="文创商城"
      subtitle="官方精选 · 创意定制（AI）"
      background-image="/banners/banner-wenchuang.png"
      variant="light"
    />
    <div class="container">
      <el-tabs v-model="tab" class="tabs">
        <el-tab-pane label="官方精选" name="official">
          <div class="filters">
            <el-radio-group v-model="cat" size="small" @change="loadProducts">
              <el-radio-button label="">全部</el-radio-button>
              <el-radio-button label="服饰">服饰</el-radio-button>
              <el-radio-button label="首饰">首饰</el-radio-button>
              <el-radio-button label="文具">文具</el-radio-button>
              <el-radio-button label="家居">家居</el-radio-button>
              <el-radio-button label="玩具">玩具</el-radio-button>
              <el-radio-button label="包包">包包</el-radio-button>
              <el-radio-button label="配件">配件</el-radio-button>
              <el-radio-button label="文创摆件">文创摆件</el-radio-button>
              <el-radio-button label="DIY材料包">DIY材料包</el-radio-button>
            </el-radio-group>
          </div>
          <el-skeleton v-if="pLoading" animated :rows="4" />
          <div v-else class="grid">
            <router-link v-for="p in products.list" :key="p.id" :to="`/shop/${p.id}`" class="card zm-card">
              <img :src="p.imageUrl" :alt="p.name" />
              <div class="meta">
                <h3>{{ p.name }}</h3>
                <p>{{ p.description }}</p>
                <div class="price">¥ {{ Number(p.price).toFixed(2) }}</div>
                <el-button type="primary" size="small" round @click.prevent="goBuy(p.id)">立即购买</el-button>
              </div>
            </router-link>
          </div>
          <el-pagination
            v-model:current-page="page"
            background
            layout="prev, pager, next"
            :total="products.total"
            :page-size="products.size"
            @current-change="loadProducts"
          />
        </el-tab-pane>

        <el-tab-pane label="创意定制（AI）" name="creative">
          <div class="creative">
            <el-card class="zm-card chat" shadow="never">
              <h3 class="zm-serif">与 AI 设计顾问对话</h3>
              <p class="hint">描述你想要的纹样、配色与文创形态，AI 将在对话中给出设计方案（不生成真实商品）。</p>
              <div ref="cScroll" class="msgs">
                <div v-for="(m, i) in cMsgs" :key="i" :class="['row', m.role]">
                  <div class="bubble-stack">
                    <div class="bubble">{{ m.content }}</div>
                    <div v-if="m.knowledgeHint" class="meta-hint">{{ m.knowledgeHint }}</div>
                  </div>
                </div>
              </div>
              <div class="input-row">
                <el-input v-model="cInput" type="textarea" :rows="3" placeholder="例如：想要一个蓝金配色的海水江崖纹帆布包…" />
                <el-button type="primary" :loading="cLoading" @click="sendCreative">发送</el-button>
              </div>
            </el-card>
            <el-card class="zm-card tips" shadow="never">
              <h3 class="zm-serif">如何使用</h3>
              <ol>
                <li>用自然语言描述想要的非遗文创感觉。</li>
                <li>AI 会给出纹样、色彩、工艺与器型建议。</li>
              </ol>
              <el-alert title="提示" type="info" show-icon :closable="false">
                本区域为 AI 问答体验，对话内容会随账号保存于服务端会话记录。
              </el-alert>
            </el-card>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'
import { formatKnowledgeAugmentationHint } from '@/utils/aiKnowledgeHint'
import { useAuthStore } from '@/stores/auth'
import { useChatStore } from '@/stores/chat'

const router = useRouter()
const auth = useAuthStore()
const chatStore = useChatStore()

const tab = ref('official')
const cat = ref('')
const page = ref(1)
const pLoading = ref(true)
const products = reactive({ list: [], total: 0, size: 12 })

const cMsgs = ref([
  {
    role: 'assistant',
    content:
      '你好！我是智美非遗的 AI 设计顾问。告诉我你想要什么样的非遗文创产品，我来为你设计——可以描述纹样、颜色、产品类型，我们一起创造专属于你的非遗美学！',
  },
])
const cInput = ref('')
const cLoading = ref(false)
const cSession = ref(chatStore.genId())
const cScroll = ref(null)

async function loadProducts() {
  pLoading.value = true
  try {
    const data = await api.get('/api/products', {
      params: { page: page.value - 1, size: 12, category: cat.value || undefined },
    })
    products.list = data.list || []
    products.total = data.total || 0
    products.size = data.size || 12
  } finally {
    pLoading.value = false
  }
}

onMounted(loadProducts)

function goBuy(id) {
  router.push(`/shop/${id}`)
}

watch(
  () => cMsgs.value.length,
  async () => {
    await nextTick()
    if (cScroll.value) cScroll.value.scrollTop = cScroll.value.scrollHeight
  }
)

async function sendCreative() {
  const text = cInput.value.trim()
  if (!text) return
  if (!auth.isLogin) {
    ElMessage.warning('请先登录')
    return
  }
  cMsgs.value.push({ role: 'user', content: text })
  cInput.value = ''
  cLoading.value = true
  try {
    const res = await api.post('/api/ai/creative-chat', { sessionId: cSession.value, message: text, convType: 'CREATIVE' })
    cMsgs.value.push({
      role: 'assistant',
      content: res.reply,
      knowledgeHint: formatKnowledgeAugmentationHint(res),
    })
  } finally {
    cLoading.value = false
  }
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.filters {
  margin-bottom: 12px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}
.card {
  display: block;
  overflow: hidden;
  color: inherit;
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
}
.meta {
  padding: 12px;
}
h3 {
  margin: 0 0 6px;
  color: var(--zm-gold-light);
  font-size: 16px;
}
p {
  margin: 0;
  color: var(--zm-text-dim);
  font-size: 13px;
  min-height: 36px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.price {
  margin: 10px 0;
  color: var(--zm-gold);
  font-weight: 700;
  font-size: 18px;
}
.creative {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 16px;
}
.chat,
.tips {
  padding: 14px;
}
.hint {
  color: var(--zm-text-dim);
  font-size: 13px;
}
.msgs {
  margin-top: 12px;
  height: 420px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--zm-border);
  border-radius: 12px;
  background: #e8eaed;
}
.row.user {
  align-self: flex-end;
}
.row.assistant {
  align-self: flex-start;
}
.bubble-stack {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
  max-width: 520px;
}
.row.assistant .bubble-stack {
  align-items: flex-start;
}
.meta-hint {
  font-size: 11px;
  line-height: 1.35;
  color: var(--zm-text-dim);
}
.bubble {
  max-width: 520px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  line-height: 1.6;
  color: var(--zm-text);
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.row.user .bubble {
  background: #f5edd8;
  border-color: rgba(200, 151, 42, 0.35);
}
.input-row {
  margin-top: 10px;
  display: flex;
  gap: 10px;
  align-items: flex-end;
}
.tips ol {
  color: var(--zm-text);
  line-height: 1.8;
}
@media (max-width: 960px) {
  .creative {
    grid-template-columns: 1fr;
  }
}
</style>
