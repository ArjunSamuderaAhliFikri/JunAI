import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const backendProxyTarget =
    env.VITE_BACKEND_PROXY_TARGET || 'http://localhost:3000'

  return {
    plugins: [
      react(),
      tailwindcss(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: backendProxyTarget,
          changeOrigin: true,
        },
        '/socket.io': {
          target: backendProxyTarget,
          changeOrigin: true,
          ws: true,
        },
        '/discord': {
          target: backendProxyTarget,
          changeOrigin: true,
        },
        '/summarize-meeting': {
          target: backendProxyTarget,
          changeOrigin: true,
        },
      },
    },
  }
})

