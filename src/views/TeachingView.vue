<template>
  <div>
    <PageBanner title="教学课堂" subtitle="视频课程 · 随时回看" background-image="/banners/banner-teaching.png" />
    <div class="container">
      <el-skeleton v-if="loading" animated :rows="4" />
      <div v-else class="grid">
        <div v-for="v in videos" :key="v.id" class="card zm-card" @click="open(v)">
          <div class="thumb">
            <video
              v-if="v.videoUrl && v.videoUrl.startsWith('/videos/')"
              :src="v.videoUrl + '#t=0.001'"
              preload="metadata"
              muted
              playsinline
              class="thumb-video"
            />
            <div
              v-else
              class="thumb-bg"
              :style="{ backgroundImage: `url(${v.thumbnailUrl || 'https://picsum.photos/seed/v' + v.id + '/640/360'})` }"
            />
          </div>
          <div class="meta">
            <h3>{{ v.title }}</h3>
            <p>{{ v.description }}</p>
            <span class="dur">{{ v.duration }}</span>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="visible" width="800px" destroy-on-close title="视频播放">
      <video v-if="current" controls style="width: 100%; border-radius: 8px" :src="current.videoUrl" />
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'

const videos = ref([])
const loading = ref(true)
const visible = ref(false)
const current = ref(null)

onMounted(async () => {
  try {
    videos.value = await api.get('/api/videos')
  } finally {
    loading.value = false
  }
})

function open(v) {
  current.value = v
  visible.value = true
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
.card {
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
.thumb {
  height: 160px;
  overflow: hidden;
  background: #111;
}
.thumb-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}
.thumb-bg {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}
.meta {
  padding: 14px;
  color: var(--zm-text);
}
.meta h3 {
  margin: 0 0 8px;
  color: var(--zm-gold-light);
}
.meta p {
  margin: 0;
  color: var(--zm-text-dim);
  font-size: 13px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.dur {
  display: inline-block;
  margin-top: 10px;
  font-size: 12px;
  color: var(--zm-gold);
}
</style>
