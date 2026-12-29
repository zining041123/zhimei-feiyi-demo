<template>
  <div class="app-root">
    <AppHeader v-if="!hideChrome" />
    <router-view v-slot="{ Component }">
      <transition name="fade">
        <component :is="Component" />
      </transition>
    </router-view>
    <AppFooter v-if="!hideChrome" />
    <AiFloatWidget v-if="!hideChrome" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AiFloatWidget from '@/components/AiFloatWidget.vue'

const route = useRoute()
const hideChrome = computed(() => route.path.startsWith('/admin'))
</script>

<style scoped>
.app-root {
  min-height: 100vh;
}
</style>
