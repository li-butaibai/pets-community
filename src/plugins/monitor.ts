interface MonitorContext {
  source?: string
  component?: string
  info?: string
  [key: string]: unknown
}

export function reportError(error: unknown, context: MonitorContext = {}): void {
  const dsn = import.meta.env.VITE_SENTRY_DSN
  if (dsn) {
    // Sentry 接入点：在此引入 @sentry/vue 并调用 Sentry.captureException(error, { extra: context })
    console.error('[monitor]', error, context)
  } else if (import.meta.env.DEV) {
    console.error('[monitor]', error, context)
  }
}

export function trackEvent(eventName: string, payload: Record<string, unknown> = {}): void {
  if (import.meta.env.DEV) {
    console.log('[track]', eventName, payload)
  }
}

export function setupErrorMonitoring(): void {
  window.addEventListener('error', (event) => {
    reportError(event.error ?? event.message, { source: 'window' })
  })
  window.addEventListener('unhandledrejection', (event) => {
    reportError(event.reason, { source: 'unhandledrejection' })
  })
}
