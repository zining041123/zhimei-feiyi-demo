<template>
  <div class="admin">
    <aside class="side zm-card">
      <div class="brand zm-serif">管理后台</div>
      <el-menu router :default-active="$route.path">
        <el-menu-item index="/admin">概览</el-menu-item>
        <el-menu-item index="/admin/products">商品</el-menu-item>
        <el-menu-item index="/admin/videos">视频</el-menu-item>
        <el-menu-item index="/admin/collections">数字藏品</el-menu-item>
        <el-menu-item index="/admin/posts">帖子</el-menu-item>
        <el-menu-item index="/admin/users">用户</el-menu-item>
        <el-menu-item index="/admin/feedback">意见反馈</el-menu-item>
        <el-menu-item index="/admin/activities">活动</el-menu-item>
      </el-menu>
      <el-button class="back" @click="$router.push('/')">返回前台</el-button>
    </aside>
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.admin {
  display: grid;
  grid-template-columns: 220px 1fr;
  min-height: 100vh;
}
.side {
  padding: 12px;
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-bottom: none;
}
.brand {
  padding: 10px 12px 14px;
  color: var(--zm-gold-light);
  font-size: 18px;
}
.back {
  width: calc(100% - 16px);
  margin: 12px 8px;
}
.main {
  padding: 16px;
}
@media (max-width: 900px) {
  .admin {
    grid-template-columns: 1fr;
  }
  .side {
    border-right: none;
  }
}
</style>
