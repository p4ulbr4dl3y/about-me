import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Продакшен живёт на GitHub Pages в подпапке /about-me/,
  // dev-сервер отдаётся с корня — так preview-прокси не теряет редирект.
  base: mode === 'production' ? '/about-me/' : '/',
  server: {
    host: true, // слушать 0.0.0.0 — нужно для preview-хоста песочницы
    allowedHosts: true, // preview проксируется под внешним доменом
  },
}))
