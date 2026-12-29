<template>
  <header class="header">
    <div class="inner">
      <router-link to="/" class="brand">
        <span class="name zm-serif">智美非遗</span>
      </router-link>
      <nav class="nav">
        <router-link to="/history">锦绣历史</router-link>
        <router-link to="/teaching">教学课堂</router-link>
        <router-link to="/workshop">创意工坊</router-link>
        <router-link to="/community">互动社群</router-link>
        <router-link to="/collections">数字藏品</router-link>
        <router-link to="/shop">文创商城</router-link>
        <router-link to="/feedback">意见反馈</router-link>
      </nav>
      <div class="right">
        <template v-if="auth.isLogin">
          <el-dropdown>
            <span class="user-chip">
              <el-avatar :size="34" :src="auth.user?.avatarUrl">{{ auth.user?.nickname?.[0] }}</el-avatar>
              <span class="nick">{{ auth.user?.nickname }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/profile')">个人中心</el-dropdown-item>
                <el-dropdown-item v-if="auth.isAdmin" @click="$router.push('/admin')">管理后台</el-dropdown-item>
                <el-dropdown-item divided @click="logout">退出</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <el-button class="btn-login" round @click="$router.push('/login')">登录</el-button>
          <el-button class="btn-reg" round @click="$router.push('/register')">注册</el-button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/')
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--zm-header-bg);
  border-bottom: 2px solid rgba(255, 215, 120, 0.35);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
}
.inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 10px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}
.name {
  font-size: 1.35rem;
  color: #ffe9a8;
  letter-spacing: 0.06em;
}
.nav {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  justify-content: center;
}
.nav a {
  color: rgba(255, 248, 232, 0.88);
  font-size: 1rem;
  font-weight: 500;
}
.nav a:hover {
  color: #ffd873;
}
.nav a.router-link-active {
  color: #ffd873;
  font-weight: 700;
}
.right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.btn-login {
  --el-button-bg-color: transparent;
  --el-button-border-color: rgba(255, 232, 168, 0.85);
  --el-button-text-color: #fff8e8;
  --el-button-hover-bg-color: rgba(255, 255, 255, 0.12);
  --el-button-hover-border-color: #ffd873;
  --el-button-hover-text-color: #ffd873;
}
.btn-reg {
  --el-button-bg-color: #ffd873;
  --el-button-border-color: #ffd873;
  --el-button-text-color: #4a1518;
  --el-button-hover-bg-color: #ffe9a8;
}
.user-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #fff8e8;
}
.nick {
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 1rem;
}
</style>
