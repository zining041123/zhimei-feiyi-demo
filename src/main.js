import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'animate.css'
import App from './App.vue'
import router from './router'
import api from './api'
import { enableMock } from './mock'
import './assets/styles/variables.css'
import './assets/styles/global.css'

// 演示模式：无后端时启用 mock 数据，保证页面满内容展示。
// 上线对接真实后端时删除下面这行即可。
enableMock(api)

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(createPinia())
app.use(router)
app.use(ElementPlus, { locale: zhCn, size: 'large' })
app.mount('#app')
