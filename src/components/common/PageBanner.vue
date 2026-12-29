<template>
  <section class="banner" :class="{ 'banner--light': variant === 'light' }" :style="bannerStyle">
    <div class="mask" />
    <div class="content">
      <h1 class="title zm-serif">{{ title }}</h1>
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </div>
    <svg class="wave" viewBox="0 0 1440 48" preserveAspectRatio="none">
      <path fill="#ffffff" d="M0,32 C240,8 480,48 720,24 C960,0 1200,40 1440,16 L1440,48 L0,48 Z" />
    </svg>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  backgroundImage: {
    type: String,
    default: 'https://picsum.photos/seed/zhimei-banner/1920/600',
  },
  height: { type: String, default: '300px' },
  /** dark：深色渐变遮罩 + 浅色字；light：浅遮罩 + 深色字（适合浅色刺绣底图） */
  variant: { type: String, default: 'dark' },
})

const bannerStyle = computed(() => ({
  height: props.height,
  backgroundImage: `url(${props.backgroundImage})`,
}))
</script>

<style scoped>
.banner {
  position: relative;
  background-size: cover;
  background-position: center;
}
.mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(70, 14, 18, 0.4), rgba(60, 12, 16, 0.88));
}
.banner--light .mask {
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.35), rgba(252, 250, 246, 0.94));
}
.content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 16px;
}
.title {
  margin: 0;
  font-size: clamp(1.85rem, 4vw, 2.35rem);
  color: #ffe9a8;
  text-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
}
.banner--light .title {
  color: #5c1219;
  text-shadow: 0 2px 18px rgba(255, 255, 255, 0.95);
}
.subtitle {
  margin-top: 14px;
  color: rgba(255, 248, 235, 0.92);
  max-width: 720px;
  line-height: 1.65;
  font-size: 1.05rem;
}
.banner--light .subtitle {
  color: rgba(52, 18, 22, 0.92);
}
.wave {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  width: 100%;
  height: 48px;
  z-index: 2;
}
</style>
