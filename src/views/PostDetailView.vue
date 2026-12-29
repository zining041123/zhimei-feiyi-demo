<template>
  <div>
    <PageBanner title="帖子详情" subtitle="交流与共鸣" />
    <div class="container">
      <el-skeleton v-if="loading" animated :rows="6" />
      <template v-else-if="post">
        <el-card class="zm-card main" shadow="never">
          <div class="head">
            <el-avatar :size="44" :src="post.authorAvatar">{{ post.authorNickname?.[0] }}</el-avatar>
            <div>
              <div class="nick">{{ post.authorNickname }}</div>
              <div class="time">{{ format(post.createdAt) }}</div>
            </div>
            <div style="flex: 1" />
            <el-button v-if="auth.isLogin" :type="post.likedByMe ? 'primary' : 'default'" @click="toggleLike">
              {{ post.likedByMe ? '已赞' : '点赞' }} {{ post.likeCount }}
            </el-button>
          </div>
          <h2>{{ post.title }}</h2>
          <p class="content">{{ post.content }}</p>
          <div v-if="post.images?.length" class="imgs">
            <img v-for="(im, i) in post.images" :key="i" :src="im" />
          </div>
        </el-card>

        <el-card class="zm-card" shadow="never" style="margin-top: 16px">
          <h3 class="zm-serif">评论</h3>
          <div v-if="auth.isLogin" class="composer">
            <el-input v-model="comment" type="textarea" :rows="3" placeholder="写下你的看法…" />
            <el-button type="primary" style="margin-top: 8px" @click="sendComment">发送</el-button>
          </div>
          <el-empty v-if="!comments.length" description="暂无评论" />
          <div v-for="c in comments" :key="c.id" class="cmt">
            <div class="chead">
              <strong>{{ c.nickname }}</strong>
              <span class="t">{{ format(c.createdAt) }}</span>
            </div>
            <div>{{ c.content }}</div>
          </div>
        </el-card>
      </template>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const auth = useAuthStore()
const loading = ref(true)
const post = ref(null)
const comments = ref([])
const comment = ref('')

async function load() {
  loading.value = true
  try {
    post.value = await api.get(`/api/posts/${route.params.id}`)
    comments.value = await api.get(`/api/posts/${route.params.id}/comments`)
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function toggleLike() {
  if (!auth.isLogin) return
  if (post.value.likedByMe) {
    await api.delete(`/api/posts/${post.value.id}/like`)
    post.value.likedByMe = false
    post.value.likeCount = Math.max(0, post.value.likeCount - 1)
  } else {
    await api.post(`/api/posts/${post.value.id}/like`)
    post.value.likedByMe = true
    post.value.likeCount += 1
  }
}

async function sendComment() {
  if (!comment.value.trim()) return
  await api.post(`/api/posts/${route.params.id}/comments`, { content: comment.value.trim() })
  ElMessage.success('已发送')
  comment.value = ''
  comments.value = await api.get(`/api/posts/${route.params.id}/comments`)
  post.value.commentCount += 1
}

function format(t) {
  return t ? new Date(t).toLocaleString() : ''
}
</script>

<style scoped>
.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.main {
  padding: 18px;
}
.head {
  display: flex;
  gap: 12px;
  align-items: center;
}
.nick {
  color: var(--zm-gold-light);
  font-weight: 600;
}
.time {
  font-size: 12px;
  color: var(--zm-text-dim);
}
h2 {
  margin: 16px 0 10px;
  color: var(--zm-text);
}
.content {
  white-space: pre-wrap;
  line-height: 1.8;
  color: var(--zm-text);
}
.imgs {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
}
.imgs img {
  width: 100%;
  border-radius: 10px;
  object-fit: cover;
}
.composer {
  margin-bottom: 16px;
}
.cmt {
  padding: 12px 0;
  border-top: 1px solid var(--zm-border);
  color: var(--zm-text);
}
.chead {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}
.t {
  font-size: 12px;
  color: var(--zm-text-dim);
}
</style>
