<template>
  <div>
    <h2 class="zm-serif">反馈管理</h2>
    <el-table :data="rows" stripe style="margin-top: 12px">
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="type" label="类型" width="120" />
      <el-table-column prop="content" label="内容" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <el-button text type="primary" @click="set(row.id, 'PROCESSED')">标记已处理</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="page" background layout="prev, pager, next" :total="total" :page-size="10" @current-change="load" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import api from '@/api/index'

const rows = ref([])
const page = ref(1)
const total = ref(0)

async function load() {
  const data = await api.get('/api/admin/feedback', { params: { page: page.value - 1, size: 10 } })
  rows.value = data.list || []
  total.value = data.total || 0
}

onMounted(load)

async function set(id, status) {
  await api.put(`/api/admin/feedback/${id}/status`, { status })
  ElMessage.success('已更新')
  await load()
}
</script>
