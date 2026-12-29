<template>
  <div>
    <PageBanner title="数字藏品馆" subtitle="云上绣韵 · 数字活化" background-image="/banners/collection-card-2.png" />
    <div class="container">
      <el-skeleton v-if="loading" animated :rows="4" />
      <div v-else class="grid">
        <router-link v-for="c in list" :key="c.id" :to="`/collections/${c.id}`" class="card zm-card">
          <img :src="c.imageUrl" :alt="c.name" />
          <div class="meta">
            <div class="series">{{ c.series }}</div>
            <h3>{{ c.name }}</h3>
            <p>{{ c.description }}</p>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'

const list = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    list.value = await api.get('/api/collections')
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}
.card {
  overflow: hidden;
  color: inherit;
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
}
img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
}
.meta {
  padding: 14px;
}
.series {
  font-size: 12px;
  color: var(--zm-gold);
}
h3 {
  margin: 6px 0;
  color: var(--zm-gold-light);
}
p {
  margin: 0;
  color: var(--zm-text-dim);
  font-size: 13px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
