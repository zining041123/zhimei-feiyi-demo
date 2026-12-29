<template>
  <div>
    <PageBanner title="锦绣历史" subtitle="锦州满族刺绣（民间亦称扎花、针绣）" background-image="/banners/banner-jinxiu-history.png" />
    <div class="page container">
      <el-timeline>
        <el-timeline-item timestamp="清代" placement="top" type="primary" hollow>
          <p>锦州满族刺绣深深扎根于辽宁锦州满族聚居地，民间称「扎花」「针绣」，历史可追溯至清代，历经数百年传承未绝。</p>
        </el-timeline-item>
        <el-timeline-item timestamp="民国至近代" placement="top">
          <p>在东北乡村，这门刺绣兼具极强实用性：枕头顶、门帘、肚兜、节庆旗袍与坎肩，承载生活温度与礼仪习俗。</p>
        </el-timeline-item>
        <el-timeline-item timestamp="风格源流" placement="top">
          <p>
            萨满文化、自然崇拜纹样与中原针法、江南晕染相融，形成「粗中有细、刚柔并济」的鲜明风格，线条奔放、色彩饱和。
          </p>
        </el-timeline-item>
        <el-timeline-item timestamp="现代传承" placement="top">
          <p>
            工业化与现代娱乐方式带来冲击，师徒口传模式难适配快节奏生活。国家级非遗传承人夏丽云坚守技艺，开设传习班，让满族刺绣重回大众视野。
          </p>
        </el-timeline-item>
      </el-timeline>

      <div class="grid">
        <img class="zm-card" src="https://picsum.photos/seed/pattern1/520/360" alt="纹样" />
        <div class="zm-card pad">
          <h3 class="zm-serif">传承人 · 夏丽云</h3>
          <p>出身刺绣世家，六岁随母习艺，掌握打籽绣、盘金绣等数十种技法；以传习班与舞台展演推动年轻绣娘培养。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px 64px;
  color: var(--zm-text);
}
.grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 16px;
}
img {
  width: 100%;
  display: block;
  object-fit: cover;
}
.pad {
  padding: 20px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
