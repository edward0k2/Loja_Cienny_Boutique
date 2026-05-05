import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backend = env.VITE_LOJA_APP_BASE_URL?.replace(/\/$/, '')

  return {
    logLevel: mode === 'production' ? 'error' : 'info',
    resolve: {
      alias: {
        '@': path.resolve(process.cwd(), 'src'),
      },
    },
    plugins: [react()],
    server: backend
      ? {
          proxy: {
            '/api': {
              target: backend,
              changeOrigin: true,
            },
            '/ws-user-apps': {
              target: backend,
              changeOrigin: true,
              ws: true,
            },
          },
        }
      : {},
  }
})
