<template>
  <div>
    <h2 class="zm-serif">概览</h2>
    <el-row :gutter="12" class="row">
      <el-col :span="6"><el-card class="zm-card kpi" shadow="never"><div class="n">{{ kpi.products }}</div><div class="t">商品</div></el-card></el-col>
      <el-col :span="6"><el-card class="zm-card kpi" shadow="never"><div class="n">{{ kpi.videos }}</div><div class="t">视频</div></el-card></el-col>
      <el-col :span="6"><el-card class="zm-card kpi" shadow="never"><div class="n">{{ kpi.posts }}</div><div class="t">帖子（前台）</div></el-card></el-col>
      <el-col :span="6"><el-card class="zm-card kpi" shadow="never"><div class="n">{{ kpi.collections }}</div><div class="t">数字藏品</div></el-card></el-col>
    </el-row>
  </div>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import api from '@/api/index'

const kpi = reactive({ products: 0, videos: 0, posts: 0, collections: 0 })

onMounted(async () => {
  const [pv, vd, ps, cs] = await Promise.all([
    api.get('/api/products', { params: { page: 0, size: 1 } }),
    api.get('/api/videos'),
    api.get('/api/posts', { params: { page: 0, size: 1 } }),
    api.get('/api/collections'),
  ])
  kpi.products = pv.total || 0
  kpi.videos = vd.length || 0
  kpi.posts = ps.total || 0
  kpi.collections = cs.length || 0
})
</script>

<style scoped>
.row {
  margin-top: 12px;
}
.kpi {
  padding: 14px;
}
.n {
  font-size: 28px;
  font-weight: 800;
  color: var(--zm-gold);
}
.t {
  margin-top: 6px;
  color: var(--zm-text-dim);
}
</style>
