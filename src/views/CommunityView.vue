<template>
  <div>
    <PageBanner title="互动社群" subtitle="发帖交流 · 标签挑战" background-image="/banners/banner-community.png" />
    <div class="container layout">
      <main>
        <div class="toolbar zm-card">
          <el-button type="primary" @click="open = true">发帖</el-button>
          <el-input v-model="tag" placeholder="#标签过滤" clearable style="max-width: 220px" @keyup.enter="reload" />
          <el-button @click="reload">筛选</el-button>
        </div>
        <el-skeleton v-if="loading" animated :rows="4" />
        <div v-else class="list">
          <router-link v-for="p in page.list" :key="p.id" :to="`/community/${p.id}`" class="post zm-card">
            <div class="head">
              <el-avatar :size="36" :src="p.authorAvatar">{{ p.authorNickname?.[0] }}</el-avatar>
              <div>
                <div class="nick">{{ p.authorNickname }}</div>
                <div class="time">{{ format(p.createdAt) }}</div>
              </div>
            </div>
            <h3>{{ p.title }}</h3>
            <p class="excerpt">{{ p.content }}</p>
            <div v-if="p.images?.length" class="imgs">
              <img v-for="(im, i) in p.images.slice(0, 3)" :key="i" :src="im" />
            </div>
            <div class="foot">
              <span>❤ {{ p.likeCount }}</span>
              <span>💬 {{ p.commentCount }}</span>
              <span>👁 {{ p.viewCount }}</span>
            </div>
          </router-link>
        </div>
        <el-pagination
          v-model:current-page="curPage"
          background
          layout="prev, pager, next"
          :total="page.total"
          :page-size="page.size"
          @current-change="reload"
        />
      </main>
      <aside class="zm-card aside">
        <h3 class="zm-serif">进行中活动</h3>
        <el-skeleton v-if="aLoading" :rows="3" animated />
        <div v-else>
          <div v-for="a in acts" :key="a.id" class="act">
            <div class="t">{{ a.title }}</div>
            <el-tag size="small">#{{ a.hashtag }}</el-tag>
          </div>
        </div>
      </aside>
    </div>

    <el-dialog v-model="open" title="发布帖子" width="640px">
      <el-form label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="5" />
        </el-form-item>
        <el-form-item label="标签">
          <el-input v-model="form.tags" placeholder="逗号分隔，如：非遗新造物,学习笔记" />
        </el-form-item>
        <el-form-item label="图片">
          <el-upload :http-request="doUpload" list-type="picture-card" :on-remove="onRemove" :file-list="fileList">
            <el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="open = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submit">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'
import { useAuthStore } from '@/stores/auth'

const loading = ref(true)
const aLoading = ref(true)
const page = reactive({ list: [], total: 0, size: 10 })
const curPage = ref(1)
const tag = ref('')
const acts = ref([])
const open = ref(false)
const submitting = ref(false)
const form = reactive({ title: '', content: '', tags: '' })
const images = ref([])
const fileList = ref([])
const auth = useAuthStore()

async function reload() {
  loading.value = true
  try {
    const data = await api.get('/api/posts', {
      params: { page: curPage.value - 1, size: 10, tag: tag.value || undefined },
    })
    page.list = data.list || []
    page.total = data.total || 0
    page.size = data.size || 10
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await reload()
  try {
    acts.value = await api.get('/api/activities')
  } finally {
    aLoading.value = false
  }
})

async function doUpload(opt) {
  const fd = new FormData()
  fd.append('file', opt.file)
  const token = auth.token
  const res = await axios.post('/api/files/upload?type=IMAGE', fd, {
    headers: { Authorization: token ? `Bearer ${token}` : undefined },
  })
  const body = res.data
  if (body.code !== 200) throw new Error(body.message)
  const url = body.data.url
  images.value.push(url)
  opt.onSuccess({ url })
}

function onRemove(file) {
  const url = file.response?.url || file.url
  images.value = images.value.filter((u) => u !== url)
}

async function submit() {
  if (!form.title.trim() || !form.content.trim()) {
    ElMessage.warning('请填写标题和内容')
    return
  }
  submitting.value = true
  try {
    await api.post('/api/posts', {
      title: form.title.trim(),
      content: form.content.trim(),
      tags: form.tags.trim(),
      images: images.value,
    })
    ElMessage.success('发布成功')
    open.value = false
    form.title = ''
    form.content = ''
    form.tags = ''
    images.value = []
    fileList.value = []
    await reload()
  } finally {
    submitting.value = false
  }
}

function format(t) {
  return t ? new Date(t).toLocaleString() : ''
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 16px;
}
.toolbar {
  padding: 12px;
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}
.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.post {
  display: block;
  padding: 16px;
  color: inherit;
}
.head {
  display: flex;
  gap: 10px;
  align-items: center;
}
.nick {
  color: var(--zm-gold-light);
}
.time {
  font-size: 12px;
  color: var(--zm-text-dim);
}
.post h3 {
  margin: 10px 0 6px;
  color: var(--zm-text);
}
.excerpt {
  margin: 0;
  color: var(--zm-text-dim);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.imgs {
  margin-top: 10px;
  display: flex;
  gap: 8px;
}
.imgs img {
  width: 96px;
  height: 72px;
  object-fit: cover;
  border-radius: 8px;
}
.foot {
  margin-top: 10px;
  display: flex;
  gap: 16px;
  color: var(--zm-text-dim);
  font-size: 13px;
}
.aside {
  padding: 16px;
  align-self: start;
}
.act {
  padding: 10px 0;
  border-bottom: 1px solid var(--zm-border);
}
.act .t {
  font-weight: 600;
  margin-bottom: 6px;
}
@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
