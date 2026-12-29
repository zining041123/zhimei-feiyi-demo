<template>
  <div class="home">
    <section class="hero" :style="{ backgroundImage: `url(${hero})` }">
      <div class="hero-mask" />
      <div class="hero-content animate__animated animate__fadeInUp">
        <h1 class="hero-title zm-serif">智美非遗</h1>
        <p class="hero-sub zm-cinzel">Wisdom · Heritage · Beauty</p>
        <p class="hero-desc">
          以人工智能为翼，让锦州满族刺绣与千年非遗，在数字空间里可感、可学、可创。
        </p>
        <div class="hero-actions">
          <el-button type="primary" size="large" round @click="$router.push('/intro')">开启旅程</el-button>
          <el-button size="large" round class="hero-btn-outline" @click="$router.push('/shop')">文创商城</el-button>
        </div>
        <div class="scroll-hint animate__animated animate__bounce animate__infinite">
          <el-icon><ArrowDown /></el-icon>
        </div>
      </div>
    </section>

    <section class="section intro-band">
      <div class="container">
        <h2 class="zm-serif section-title">沉浸 · 学习 · 创造</h2>
        <div class="feature-grid">
          <div v-for="f in features" :key="f.t" class="feature zm-card animate__animated animate__fadeInUp">
            <el-icon :size="30"><component :is="f.icon" /></el-icon>
            <h3>{{ f.t }}</h3>
            <p>{{ f.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="zm-serif section-title">探索模块</h2>
        <div class="modules">
          <router-link v-for="m in modules" :key="m.to" :to="m.to" class="module zm-card">
            <el-icon :size="34"><component :is="m.icon" /></el-icon>
            <div>
              <h3>{{ m.title }}</h3>
              <p>{{ m.desc }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  ArrowDown,
  Reading,
  VideoCamera,
  Brush,
  ChatDotRound,
  Collection,
  ShoppingBag,
  EditPen,
  User,
} from '@element-plus/icons-vue'

const hero = 'https://picsum.photos/seed/zhimei-hero/1920/1080'

const features = [
  { t: '沉浸感知', d: '走进锦绣历史与纹样世界', icon: Reading },
  { t: 'AI 赋能', d: '小绣助手与创意生成陪伴学习', icon: ChatDotRound },
  { t: '无界创造', d: '创意工坊记录你的非遗灵感', icon: Brush },
]

const modules = [
  { to: '/history', title: '锦绣历史', desc: '锦州满族刺绣起源与传承', icon: Reading },
  { to: '/teaching', title: '教学课堂', desc: '视频课程随时观看', icon: VideoCamera },
  { to: '/workshop', title: '创意工坊', desc: 'AI 文生图与作品库', icon: Brush },
  { to: '/community', title: '互动社群', desc: '发帖交流、活动挑战', icon: ChatDotRound },
  { to: '/collections', title: '数字藏品', desc: '云上绣韵数字展', icon: Collection },
  { to: '/shop', title: '文创商城', desc: '官方精选与创意定制', icon: ShoppingBag },
  { to: '/feedback', title: '意见反馈', desc: '告诉我们你的想法', icon: EditPen },
  { to: '/profile', title: '个人中心', desc: '积分、徽章与报告', icon: User },
]
</script>

<style scoped>
.home {
  padding-bottom: 24px;
}
.hero {
  position: relative;
  height: calc(100vh - 64px);
  min-height: 520px;
  background-size: cover;
  background-position: center;
  display: grid;
  place-items: center;
  text-align: center;
}
.hero-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(60, 12, 16, 0.45), rgba(46, 10, 12, 0.88));
}
.hero-content {
  position: relative;
  z-index: 1;
  padding: 48px 16px 72px;
  max-width: 920px;
}
.hero-title {
  margin: 0;
  font-size: clamp(2.2rem, 5vw, 3rem);
  color: #ffe9a8;
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
}
.hero-sub {
  margin-top: 10px;
  letter-spacing: 0.35em;
  color: rgba(255, 248, 232, 0.82);
  font-size: 1.05rem;
}
.hero-desc {
  margin-top: 22px;
  line-height: 1.85;
  color: rgba(255, 250, 240, 0.95);
  font-size: 1.08rem;
}
.hero-actions {
  margin-top: 30px;
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
}
.hero-btn-outline {
  --el-button-bg-color: transparent;
  --el-button-border-color: rgba(255, 232, 168, 0.9);
  --el-button-text-color: #fff8e8;
}
.scroll-hint {
  margin-top: 44px;
  color: #ffd873;
  font-size: 1.5rem;
}
.section {
  padding: 56px 16px;
}
.intro-band {
  background: radial-gradient(circle at top, rgba(180, 140, 60, 0.12), transparent 55%), var(--zm-bg-2);
}
.container {
  max-width: 1200px;
  margin: 0 auto;
}
.section-title {
  text-align: center;
  font-size: clamp(1.75rem, 3vw, 2.1rem);
  color: var(--zm-header-bg);
  margin-bottom: 28px;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.feature {
  padding: 22px;
  color: var(--zm-text);
}
.feature h3 {
  margin: 14px 0 10px;
  font-size: 1.2rem;
  color: var(--zm-red);
}
.feature p {
  font-size: 1rem;
}
.modules {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
.module {
  display: flex;
  gap: 14px;
  padding: 20px;
  color: var(--zm-text);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.module:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 36px rgba(42, 36, 28, 0.12);
}
.module h3 {
  margin: 0 0 8px;
  font-size: 1.15rem;
  color: var(--zm-header-bg);
}
.module p {
  margin: 0;
  color: var(--zm-text-dim);
  font-size: 0.98rem;
}
</style>
