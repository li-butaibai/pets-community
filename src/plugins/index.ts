import type { App } from 'vue'
import { reportError, setupErrorMonitoring } from './monitor'

export function setupPlugins(app: App): void {
  setupErrorMonitoring()
  app.config.errorHandler = (err, instance, info) => {
    reportError(err, {
      source: 'vue',
      info,
      component: instance?.$options.name as string | undefined,
    })
  }
}
