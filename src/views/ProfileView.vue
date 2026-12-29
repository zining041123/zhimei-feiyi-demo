<template>
  <div>
    <PageBanner title="个人中心" subtitle="成长轨迹 · 学习报告" />
    <div class="container layout">
      <aside class="zm-card menu">
        <div class="who">
          <el-avatar :size="56" :src="auth.user?.avatarUrl">{{ auth.user?.nickname?.[0] }}</el-avatar>
          <div>
            <div class="nick">{{ auth.user?.nickname }}</div>
            <div class="sub">积分 {{ auth.user?.points }}</div>
          </div>
        </div>
        <el-menu :default-active="tab" @select="(k) => (tab = k)">
          <el-menu-item index="home">我的主页</el-menu-item>
          <el-menu-item index="works">我的作品</el-menu-item>
          <el-menu-item index="posts">我的帖子</el-menu-item>
          <el-menu-item index="badges">我的徽章</el-menu-item>
          <el-menu-item index="report">学习报告</el-menu-item>
        </el-menu>
      </aside>
      <main class="zm-card main">
        <div v-if="tab === 'home'">
          <h3 class="zm-serif">欢迎回来</h3>
          <p class="muted">在个人中心管理你的创作与社群动态。</p>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="用户名">{{ auth.user?.username }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ auth.user?.email || '-' }}</el-descriptions-item>
            <el-descriptions-item label="手机">{{ auth.user?.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="简介">{{ auth.user?.bio || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <div v-else-if="tab === 'works'">
          <el-skeleton v-if="wLoading" animated />
          <div v-else class="works">
            <el-card v-for="w in works.list" :key="w.id" class="mini zm-card" shadow="never">
              <img :src="w.imageUrl" />
              <p>{{ w.prompt }}</p>
            </el-card>
          </div>
        </div>

        <div v-else-if="tab === 'posts'">
          <el-skeleton v-if="pLoading" animated />
          <div v-else class="posts">
            <router-link v-for="x in posts.list" :key="x.id" :to="`/community/${x.id}`" class="postline">
              {{ x.title }}
            </router-link>
          </div>
        </div>

        <div v-else-if="tab === 'badges'">
          <el-empty v-if="!badges.length" description="还没有徽章，去发帖或生成作品吧" />
          <div v-else class="badges">
            <el-tag v-for="b in badges" :key="b.id" size="large" effect="dark" type="warning">{{ b.badgeName }}</el-tag>
          </div>
        </div>

        <div v-else-if="tab === 'report'">
          <el-row :gutter="12">
            <el-col :span="6"><el-statistic title="积分" :value="report.points" /></el-col>
            <el-col :span="6"><el-statistic title="徽章" :value="report.badgeCount" /></el-col>
            <el-col :span="6"><el-statistic title="帖子" :value="report.postCount" /></el-col>
            <el-col :span="6"><el-statistic title="作品" :value="report.workCount" /></el-col>
          </el-row>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const tab = ref('home')
const works = ref({ list: [] })
const posts = ref({ list: [] })
const badges = ref([])
const report = ref({ points: 0, badgeCount: 0, postCount: 0, workCount: 0 })
const wLoading = ref(false)
const pLoading = ref(false)

async function loadWorks() {
  wLoading.value = true
  try {
    works.value = await api.get('/api/users/my/works', { params: { page: 0, size: 24 } })
  } finally {
    wLoading.value = false
  }
}

async function loadPosts() {
  pLoading.value = true
  try {
    posts.value = await api.get('/api/users/my/posts', { params: { page: 0, size: 24 } })
  } finally {
    pLoading.value = false
  }
}

async function loadBadges() {
  if (!auth.user?.id) return
  badges.value = await api.get(`/api/users/${auth.user.id}/badges`)
}

async function loadReport() {
  report.value = await api.get('/api/users/my/reports')
}

onMounted(async () => {
  await auth.fetchMe()
  await Promise.all([loadWorks(), loadPosts(), loadBadges(), loadReport()])
})

watch(tab, async (v) => {
  if (v === 'works') await loadWorks()
  if (v === 'posts') await loadPosts()
  if (v === 'badges') await loadBadges()
  if (v === 'report') await loadReport()
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 16px;
}
.menu {
  padding: 12px;
  align-self: start;
}
.who {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 10px 8px 16px;
}
.nick {
  font-weight: 700;
  color: var(--zm-gold-light);
}
.sub {
  font-size: 12px;
  color: var(--zm-text-dim);
}
.main {
  padding: 16px;
}
.muted {
  color: var(--zm-text-dim);
}
.works {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
}
.mini img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
}
.posts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.postline {
  color: var(--zm-text);
}
.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
