<template>
  <div>
    <PageBanner title="平台简介" subtitle="智美非遗 · 智慧美育与数字传承" />
    <div class="page container">
      <el-card class="zm-card block" shadow="never">
        <p class="lead zm-serif">
          {{ greet }}，欢迎您来到「智美非遗」！这是一个以人工智能为核心驱动的智慧美育平台。
        </p>
        <p>
          我们致力于打破传统美育的边界，将璀璨却略显遥远的中华传统艺术与非物质文化遗产，转化为动态、可交互、可创造的沉浸式研学体验。在这里，历史与文化不再静默于书本，而是通过科技的力量，生动地呈现在您面前。
        </p>
        <p>
          我们的使命是实现美育从知识灌输到素养内生的范式革命。我们相信，真正的美育并非知识的堆积，而是内心感受力、想象力与创造力的唤醒与生长。
        </p>
        <p>
          今天，我们将以「锦州满族刺绣」为起点，开启一场穿越千年的文化探索之旅，共同见证山河如画、针线间绽放的千年文明繁花。
        </p>
        <ul class="dots">
          <li>沉浸感知：穿越时空，亲历文化的诞生。</li>
          <li>AI 赋能学习：与 AI 导师对话，解构美学密码。</li>
          <li>无界创造：运用智能工具，将灵感转化为数字作品。</li>
          <li>价值共鸣：在创意社群中展示分享。</li>
          <li>即创即得：在文创商城感受「像样购买」体验。</li>
        </ul>
        <p class="closing zm-serif">立即开启，您的专属美育之旅。</p>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const greet = computed(() => (auth.isLogin ? `亲爱的 ${auth.user?.nickname || auth.user?.username}` : '亲爱的访客'))
</script>

<style scoped>
.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px 64px;
}
.block {
  padding: 24px;
  line-height: 1.9;
  color: var(--zm-text);
}
.lead {
  font-size: 18px;
  color: var(--zm-gold-light);
}
.dots {
  margin: 16px 0;
  padding-left: 20px;
  color: var(--zm-text-dim);
}
.closing {
  margin-top: 24px;
  font-size: 20px;
  color: var(--zm-gold-light);
}
</style>
