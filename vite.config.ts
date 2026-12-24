import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import tailwindcss from '@tailwindcss/vite'
import { compression } from 'vite-plugin-compression2'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const analyze = process.env.ANALYZE === 'true'
  const sourcemap = env.VITE_SOURCEMAP === 'hidden' ? 'hidden' : env.VITE_SOURCEMAP === 'true'

  return {
    base: env.VITE_CDN_URL || '/',
    plugins: [
      vue(),
      tailwindcss(),
      Components({
        dirs: ['src/components'],
        resolvers: [ElementPlusResolver({ importStyle: false })],
        dts: 'types/components.d.ts',
      }),
      compression(),
      ...(analyze
        ? [visualizer({ filename: 'stats.html', gzipSize: true, brotliSize: true })]
        : []),
    ],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      sourcemap,
      target: 'es2022',
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) return undefined
            if (id.includes('element-plus')) return 'ui-vendor'
            if (id.includes('axios')) return 'http-vendor'
            if (id.includes('vue') || id.includes('pinia') || id.includes('vue-router'))
              return 'vue-vendor'
            return undefined
          },
        },
      },
      esbuild: {
        drop: env.VITE_DROP_CONSOLE === 'true' ? ['console', 'debugger'] : [],
      },
    },
  }
})
