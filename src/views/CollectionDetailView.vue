<template>
  <div>
    <PageBanner title="数字藏品详情" subtitle="数字美学空间" />
    <div class="container" v-if="c">
      <div class="layout zm-card">
        <img class="cover" :src="c.imageUrl" :alt="c.name" />
        <div class="info">
          <div class="series">{{ c.series }}</div>
          <h1 class="zm-serif">{{ c.name }}</h1>
          <p class="author">创作者：{{ c.author }}</p>
          <div class="detail">{{ c.detail }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'

const route = useRoute()
const c = ref(null)

onMounted(async () => {
  c.value = await api.get(`/api/collections/${route.params.id}`)
})
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  padding: 18px;
}
.cover {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  max-height: 640px;
}
.series {
  color: var(--zm-gold);
}
h1 {
  margin: 8px 0;
  color: var(--zm-gold-light);
}
.author {
  color: var(--zm-text-dim);
}
.detail {
  margin-top: 16px;
  line-height: 1.9;
  color: var(--zm-text);
  white-space: pre-wrap;
}
@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
