import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: '智美非遗' } },
  { path: '/intro', name: 'intro', component: () => import('@/views/IntroView.vue'), meta: { title: '平台简介' } },
  { path: '/history', name: 'history', component: () => import('@/views/HistoryView.vue'), meta: { title: '锦绣历史' } },
  { path: '/teaching', name: 'teaching', component: () => import('@/views/TeachingView.vue'), meta: { title: '教学课堂' } },
  {
    path: '/workshop',
    name: 'workshop',
    component: () => import('@/views/WorkshopView.vue'),
    meta: { title: '创意工坊', requiresAuth: true },
  },
  { path: '/community', name: 'community', component: () => import('@/views/CommunityView.vue'), meta: { title: '互动社群' } },
  { path: '/community/:id', name: 'post-detail', component: () => import('@/views/PostDetailView.vue'), meta: { title: '帖子详情' } },
  { path: '/collections', name: 'collections', component: () => import('@/views/CollectionsView.vue'), meta: { title: '数字藏品' } },
  {
    path: '/collections/:id',
    name: 'collection-detail',
    component: () => import('@/views/CollectionDetailView.vue'),
    meta: { title: '数字藏品详情' },
  },
  { path: '/feedback', name: 'feedback', component: () => import('@/views/FeedbackView.vue'), meta: { title: '意见反馈' } },
  { path: '/shop', name: 'shop', component: () => import('@/views/ShopView.vue'), meta: { title: '文创商城' } },
  { path: '/shop/:id', name: 'product-detail', component: () => import('@/views/ProductDetailView.vue'), meta: { title: '商品详情' } },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { title: '个人中心', requiresAuth: true },
  },
  { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { title: '登录' } },
  { path: '/register', name: 'register', component: () => import('@/views/RegisterView.vue'), meta: { title: '注册' } },
  {
    path: '/admin',
    component: () => import('@/views/admin/AdminLayout.vue'),
    meta: { requiresAdmin: true },
    children: [
      { path: '', name: 'admin-dashboard', component: () => import('@/views/admin/DashboardView.vue'), meta: { title: '管理首页' } },
      { path: 'products', name: 'admin-products', component: () => import('@/views/admin/ProductsManageView.vue') },
      { path: 'videos', name: 'admin-videos', component: () => import('@/views/admin/VideosManageView.vue') },
      { path: 'collections', name: 'admin-collections', component: () => import('@/views/admin/CollectionsManageView.vue') },
      { path: 'posts', name: 'admin-posts', component: () => import('@/views/admin/PostsManageView.vue') },
      { path: 'users', name: 'admin-users', component: () => import('@/views/admin/UsersManageView.vue') },
      { path: 'feedback', name: 'admin-feedback', component: () => import('@/views/admin/FeedbackManageView.vue') },
      { path: 'activities', name: 'admin-activities', component: () => import('@/views/admin/ActivitiesManageView.vue') },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · 智美非遗` : '智美非遗'
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLogin) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { name: 'home' }
  }
})

export default router
