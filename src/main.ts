import { createApp } from 'vue'
import { ElLoading } from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import { setupRouterGuards } from './router/guards'
import { setupDirectives } from './directives'
import { setupPlugins } from './plugins'
import './assets/styles/main.css'
import './assets/styles/theme.scss'

async function bootstrap(): Promise<void> {
  await enableMocking()

  const app = createApp(App)
  app.use(pinia)
  app.directive('loading', ElLoading.directive)
  setupRouterGuards(router)
  app.use(router)
  setupDirectives(app)
  setupPlugins(app)

  app.mount('#app')
}

async function enableMocking(): Promise<void> {
  if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
    const { worker } = await import('@/mocks/browser')
    await worker.start()
  }
}

void bootstrap()
