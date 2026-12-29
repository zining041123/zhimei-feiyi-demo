<template>
  <div>
    <div class="head">
      <h2 class="zm-serif">商品管理</h2>
      <el-button type="primary" @click="open = true">新增</el-button>
    </div>
    <el-table :data="rows" class="zm-card" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="category" label="分类" width="120" />
      <el-table-column prop="price" label="价格" width="100" />
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <el-button text type="primary" @click="edit(row)">编辑</el-button>
          <el-button text type="danger" @click="remove(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="open" :title="form.id ? '编辑商品' : '新增商品'" width="640px">
      <el-form label-width="90px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
        <el-form-item label="价格"><el-input v-model.number="form.price" type="number" /></el-form-item>
        <el-form-item label="图片URL"><el-input v-model="form.imageUrl" /></el-form-item>
        <el-form-item label="简介"><el-input v-model="form.description" /></el-form-item>
        <el-form-item label="详情"><el-input v-model="form.detail" type="textarea" :rows="5" /></el-form-item>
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
const form = reactive({ id: null, name: '', category: '', price: 59, imageUrl: '', description: '', detail: '', sortOrder: 0, isActive: true })

async function load() {
  const data = await api.get('/api/products', { params: { page: 0, size: 200 } })
  rows.value = data.list || []
}

onMounted(load)

function edit(row) {
  Object.assign(form, row)
  open.value = true
}

async function remove(id) {
  await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
  await api.delete(`/api/admin/products/${id}`)
  ElMessage.success('已删除')
  await load()
}

async function save() {
  const payload = { ...form, price: Number(form.price), sortOrder: Number(form.sortOrder) }
  if (form.id) {
    await api.put(`/api/admin/products/${form.id}`, payload)
  } else {
    await api.post('/api/admin/products', payload)
  }
  ElMessage.success('已保存')
  open.value = false
  Object.assign(form, { id: null, name: '', category: '', price: 59, imageUrl: '', description: '', detail: '', sortOrder: 0, isActive: true })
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
