<template>
  <div class="wrap">
    <div class="card zm-card">
      <h2 class="zm-serif title">注册</h2>
      <el-form :model="form" @submit.prevent="submit">
        <el-form-item>
          <el-input v-model="form.username" placeholder="用户名（3-50位）" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码（至少6位）" show-password />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.nickname" placeholder="昵称（可选）" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.email" placeholder="邮箱（可选）" />
        </el-form-item>
        <el-button type="primary" native-type="submit" class="full" :loading="loading">注册并登录</el-button>
        <div class="sub">
          已有账号？
          <router-link to="/login">去登录</router-link>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const loading = ref(false)
const form = reactive({ username: '', password: '', nickname: '', email: '' })

async function submit() {
  loading.value = true
  try {
    await auth.register({ ...form })
    router.push('/')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.wrap {
  min-height: calc(100vh - 120px);
  display: grid;
  place-items: center;
  padding: 24px 16px;
  background:
    linear-gradient(rgba(10, 10, 18, 0.75), rgba(10, 10, 18, 0.92)),
    url('https://picsum.photos/seed/register/1920/1080') center/cover no-repeat fixed;
}
.card {
  width: min(420px, 100%);
  padding: 22px;
}
.title {
  margin: 0 0 16px;
  text-align: center;
  color: var(--zm-gold-light);
}
.full {
  width: 100%;
}
.sub {
  margin-top: 12px;
  text-align: center;
  color: var(--zm-text-dim);
  font-size: 13px;
}
</style>
