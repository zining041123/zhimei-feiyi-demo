<template>
  <div>
    <PageBanner title="商品详情" subtitle="官方文创" />
    <div class="container" v-if="p">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/shop' }">文创商城</el-breadcrumb-item>
        <el-breadcrumb-item>{{ p.category }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ p.name }}</el-breadcrumb-item>
      </el-breadcrumb>

      <div class="layout zm-card">
        <img class="big" :src="p.imageUrl" :alt="p.name" />
        <div>
          <h1 class="zm-serif">{{ p.name }}</h1>
          <div class="price">¥ {{ Number(p.price).toFixed(2) }}</div>
          <el-tag type="warning" effect="dark">{{ p.category }}</el-tag>
          <p class="desc">{{ p.description }}</p>
          <div class="actions">
            <el-button type="primary" size="large" @click="buy">立即购买</el-button>
            <el-button size="large" @click="contact">联系小绣</el-button>
          </div>
        </div>
      </div>

      <el-card class="zm-card" shadow="never" style="margin-top: 16px">
        <h3 class="zm-serif">详细介绍</h3>
        <div class="detail">{{ p.detail }}</div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'
import { useChatStore } from '@/stores/chat'

const route = useRoute()
const p = ref(null)
const chat = useChatStore()

onMounted(async () => {
  p.value = await api.get(`/api/products/${route.params.id}`)
})

function buy() {
  ElMessage.success('感谢您的购买意向！目前正在接受预订中。')
}

function contact() {
  chat.open()
  ElMessage.info('已在右下角打开小绣助手')
}
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.layout {
  margin-top: 16px;
  padding: 18px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 18px;
}
.big {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  max-height: 520px;
}
h1 {
  margin: 0 0 10px;
  color: var(--zm-gold-light);
}
.price {
  font-size: 28px;
  color: var(--zm-gold);
  font-weight: 800;
  margin: 10px 0;
}
.desc {
  margin-top: 14px;
  color: var(--zm-text);
  line-height: 1.7;
}
.actions {
  margin-top: 18px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.detail {
  margin-top: 10px;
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
