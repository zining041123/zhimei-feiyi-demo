<template>
  <div>
    <div class="head">
      <h2 class="zm-serif">数字藏品管理</h2>
      <el-button type="primary" @click="openNew">新增</el-button>
    </div>
    <el-table :data="rows" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="series" label="系列" width="140" />
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <el-button text type="primary" @click="edit(row)">编辑</el-button>
          <el-button text type="danger" @click="remove(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="open" :title="form.id ? '编辑数字藏品' : '新增数字藏品'" width="700px">
      <el-form label-width="90px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="系列"><el-input v-model="form.series" /></el-form-item>
        <el-form-item label="简介"><el-input v-model="form.description" /></el-form-item>
        <el-form-item label="图片URL"><el-input v-model="form.imageUrl" /></el-form-item>
        <el-form-item label="详情"><el-input v-model="form.detail" type="textarea" :rows="6" /></el-form-item>
        <el-form-item label="作者"><el-input v-model="form.author" /></el-form-item>
        <el-form-item label="排序"><el-input v-model.number="form.sortOrder" type="number" /></el-form-item>
        <el-form-item label="上架"><el-switch v-model="form.isActive" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="open = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/api/index'

const rows = ref([])
const open = ref(false)
const form = reactive({ id: null, name: '', series: '', description: '', imageUrl: '', detail: '', author: '', sortOrder: 0, isActive: true })

async function load() {
  rows.value = await api.get('/api/collections')
}

onMounted(load)

function openNew() {
  Object.assign(form, { id: null, name: '', series: '', description: '', imageUrl: '', detail: '', author: '', sortOrder: 0, isActive: true })
  open.value = true
}

function edit(row) {
  Object.assign(form, row)
  open.value = true
}

async function remove(id) {
  await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
  await api.delete(`/api/admin/collections/${id}`)
  ElMessage.success('已删除')
  await load()
}

async function save() {
  const payload = { ...form, sortOrder: Number(form.sortOrder) }
  if (form.id) await api.put(`/api/admin/collections/${form.id}`, payload)
  else await api.post('/api/admin/collections', payload)
  ElMessage.success('已保存')
  open.value = false
  await load()
}
</script>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
</style>
