<template>
  <div>
    <div class="head">
      <h2 class="zm-serif">视频管理</h2>
      <el-button type="primary" @click="open = true">新增</el-button>
    </div>
    <el-table :data="rows" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="duration" label="时长" width="90" />
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button text type="danger" @click="remove(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="open" title="新增视频" width="640px">
      <el-form label-width="100px">
        <el-form-item label="标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="简介"><el-input v-model="form.description" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="视频URL"><el-input v-model="form.videoUrl" placeholder="mp4/webm 直链" /></el-form-item>
        <el-form-item label="封面URL"><el-input v-model="form.thumbnailUrl" /></el-form-item>
        <el-form-item label="时长"><el-input v-model="form.duration" placeholder="如 08:32" /></el-form-item>
        <el-form-item label="排序"><el-input v-model.number="form.sortOrder" type="number" /></el-form-item>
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
const form = reactive({ title: '', description: '', videoUrl: '', thumbnailUrl: '', duration: '00:00', sortOrder: 0, isActive: true })

async function load() {
  rows.value = await api.get('/api/videos')
}

onMounted(load)

async function remove(id) {
  await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
  await api.delete(`/api/admin/videos/${id}`)
  ElMessage.success('已删除')
  await load()
}

async function save() {
  await api.post('/api/admin/videos', { ...form, sortOrder: Number(form.sortOrder) })
  ElMessage.success('已保存')
  open.value = false
  Object.assign(form, { title: '', description: '', videoUrl: '', thumbnailUrl: '', duration: '00:00', sortOrder: 0, isActive: true })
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
