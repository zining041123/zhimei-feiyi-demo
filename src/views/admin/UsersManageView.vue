<template>
  <div>
    <h2 class="zm-serif">用户管理</h2>
    <el-table :data="rows" stripe style="margin-top: 12px">
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="role" label="角色" width="120" />
      <el-table-column label="操作" width="200">
        <template #default="{ row }">
          <el-button text type="primary" @click="setRole(row.id, 'ADMIN')">设为管理员</el-button>
          <el-button text @click="setRole(row.id, 'USER')">设为普通用户</el-button>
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
  const data = await api.get('/api/admin/users', { params: { page: page.value - 1, size: 10 } })
  rows.value = data.list || []
  total.value = data.total || 0
}

onMounted(load)

async function setRole(id, role) {
  await api.put(`/api/admin/users/${id}/role`, { role })
  ElMessage.success('已更新')
  await load()
}
</script>
