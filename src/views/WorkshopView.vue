<template>
  <div>
    <PageBanner
      title="创意工坊"
      subtitle="AI 文生图 · 记录你的满族刺绣灵感"
      background-image="/banners/banner-workshop.png"
      height="320px"
    />
    <div class="container layout">
      <el-card class="zm-card left" shadow="never">
        <h3 class="zm-serif">生成满族刺绣风格画面</h3>
        <el-input v-model="prompt" type="textarea" :rows="6" placeholder="描述你想创作的满族刺绣风格图案…" />
        <div class="tags">
          <el-tag v-for="t in quick" :key="t" @click="prompt += t">+ {{ t }}</el-tag>
        </div>
        <el-button type="primary" class="btn" :loading="loading" @click="generate">生成</el-button>
      </el-card>

      <el-card class="zm-card right" shadow="never">
        <template v-if="result">
          <img :src="result.imageUrl" class="out-img" alt="生成结果" />
          <p class="desc">{{ result.aiDesc }}</p>
          <div class="row">
            <el-button @click="download">下载图片</el-button>
            <el-button type="primary" plain @click="publish">发布到社群</el-button>
          </div>
        </template>
        <template v-else>
          <div class="placeholder">
            <p>在左侧输入描述，点击生成。</p>
            <p class="sub">生成结果将保存到「我的作品」。</p>
          </div>
        </template>
      </el-card>
    </div>

    <div class="container">
      <h3 class="zm-serif sec-title">我的作品</h3>
      <el-skeleton v-if="wLoading" :rows="2" animated />
      <div v-else class="works">
        <el-card v-for="w in works.list" :key="w.id" class="zm-card wcard" shadow="never">
          <img :src="w.imageUrl" class="wimg" />
          <p class="wp">{{ w.prompt }}</p>
          <div class="wrow">
            <span class="t">{{ format(w.createdAt) }}</span>
            <el-button text type="danger" @click="remove(w.id)">删除</el-button>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'

const prompt = ref('')
const quick = ['牡丹纹样', '凤凰吉祥', '云纹山水', '几何回纹', '蝴蝶花卉']
const loading = ref(false)
const result = ref(null)
const works = reactive({ list: [] })
const wLoading = ref(true)

async function loadWorks() {
  wLoading.value = true
  try {
    const page = await api.get('/api/workshop/works', { params: { page: 0, size: 12 } })
    works.list = page.list || []
  } finally {
    wLoading.value = false
  }
}

onMounted(loadWorks)

async function generate() {
  if (!prompt.value.trim()) {
    ElMessage.warning('请输入描述')
    return
  }
  loading.value = true
  try {
    result.value = await api.post('/api/workshop/generate', { prompt: prompt.value.trim() })
    ElMessage.success('生成成功')
    await loadWorks()
  } finally {
    loading.value = false
  }
}

async function publish() {
  if (!result.value?.workId) return
  await ElMessageBox.confirm('将以此作品发布一条社群帖子，是否继续？', '发布', { type: 'info' })
  await api.post(`/api/workshop/works/${result.value.workId}/publish`)
  ElMessage.success('已发布到社群')
}

function download() {
  if (!result.value?.imageUrl) return
  window.open(result.value.imageUrl, '_blank')
}

async function remove(id) {
  await ElMessageBox.confirm('确定删除该作品？', '提示', { type: 'warning' })
  await api.delete(`/api/workshop/works/${id}`)
  ElMessage.success('已删除')
  await loadWorks()
}

function format(t) {
  if (!t) return ''
  return new Date(t).toLocaleString()
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
}
.layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 16px;
}
.left,
.right {
  padding: 18px;
}
.tags {
  margin: 12px 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.btn {
  width: 100%;
  margin-top: 8px;
}
.out-img {
  width: 100%;
  border-radius: 12px;
  border: 1px solid var(--zm-border);
}
.desc {
  margin-top: 12px;
  line-height: 1.7;
  color: var(--zm-text);
}
.row {
  margin-top: 12px;
  display: flex;
  gap: 10px;
}
.placeholder {
  min-height: 260px;
  display: grid;
  place-items: center;
  color: var(--zm-text-dim);
  text-align: center;
}
.sub {
  font-size: 13px;
}
.sec-title {
  margin: 8px 0 16px;
  color: var(--zm-gold-light);
}
.works {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  padding-bottom: 48px;
}
.wcard {
  padding: 10px;
}
.wimg {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
}
.wp {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--zm-text-dim);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.wrow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.t {
  font-size: 12px;
  color: var(--zm-text-dim);
}
@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
