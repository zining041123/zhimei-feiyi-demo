<template>
  <div>
    <div class="head">
      <h2 class="zm-serif">活动管理</h2>
      <el-button type="primary" @click="openNew">新增</el-button>
    </div>
    <el-table :data="rows" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="hashtag" label="标签" width="140" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <el-button text type="primary" @click="edit(row)">编辑</el-button>
          <el-button text type="danger" @click="remove(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="open" :title="form.id ? '编辑活动' : '新增活动'" width="720px">
      <el-form label-width="100px">
        <el-form-item label="标题"><el-input v-model="form.title" /></el-form-item>
        <el-form-item label="标签"><el-input v-model="form.hashtag" placeholder="不带#号" /></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description" type="textarea" :rows="4" /></el-form-item>
        <el-form-item label="封面URL"><el-input v-model="form.coverImage" /></el-form-item>
        <el-form-item label="开始日期"><el-date-picker v-model="form.startDate" type="date" value-format="YYYY-MM-DD" /></el-form-item>
        <el-form-item label="结束日期"><el-date-picker v-model="form.endDate" type="date" value-format="YYYY-MM-DD" /></el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="进行中" value="ACTIVE" />
            <el-option label="未开始" value="UPCOMING" />
            <el-option label="已结束" value="ENDED" />
          </el-select>
        </el-form-item>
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
const form = reactive({
  id: null,
  title: '',
  hashtag: '',
  description: '',
  coverImage: '',
  startDate: '',
  endDate: '',
  status: 'UPCOMING',
})

async function load() {
  rows.value = await api.get('/api/activities')
}

onMounted(load)

function openNew() {
  Object.assign(form, { id: null, title: '', hashtag: '', description: '', coverImage: '', startDate: '', endDate: '', status: 'UPCOMING' })
  open.value = true
}

function edit(row) {
  Object.assign(form, {
    id: row.id,
    title: row.title,
    hashtag: row.hashtag,
    description: row.description,
    coverImage: row.coverImage,
    startDate: row.startDate,
    endDate: row.endDate,
    status: row.status,
  })
  open.value = true
}

async function remove(id) {
  await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
  await api.delete(`/api/admin/activities/${id}`)
  ElMessage.success('已删除')
  await load()
}

async function save() {
  if (form.id) await api.put(`/api/admin/activities/${form.id}`, { ...form })
  else await api.post('/api/admin/activities', { ...form })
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
