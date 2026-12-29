<template>
  <div>
    <PageBanner title="意见反馈" subtitle="你的声音，帮助我们做得更好" background-image="/banners/banner-feedback.png" />
    <div class="container">
      <el-card class="zm-card" shadow="never">
        <el-form label-width="100px" @submit.prevent="submit">
          <el-form-item label="类型">
            <el-select v-model="form.type" placeholder="请选择">
              <el-option label="功能建议" value="功能建议" />
              <el-option label="内容评价" value="内容评价" />
              <el-option label="使用问题" value="使用问题" />
              <el-option label="其他" value="其他" />
            </el-select>
          </el-form-item>
          <el-form-item label="反馈内容" required>
            <el-input v-model="form.content" type="textarea" :rows="6" placeholder="请描述你的建议或问题" />
          </el-form-item>
          <el-form-item label="联系方式">
            <el-input v-model="form.contact" placeholder="选填：邮箱或手机" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="loading" native-type="submit">提交</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import PageBanner from '@/components/common/PageBanner.vue'
import api from '@/api/index'

const loading = ref(false)
const form = reactive({ type: '功能建议', content: '', contact: '' })

async function submit() {
  if (!form.content.trim()) {
    ElMessage.warning('请填写反馈内容')
    return
  }
  loading.value = true
  try {
    await api.post('/api/feedback', { ...form })
    ElMessage.success('感谢反馈！')
    form.content = ''
    form.contact = ''
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.container {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.el-card {
  padding: 12px;
}
</style>
