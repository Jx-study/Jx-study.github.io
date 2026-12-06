import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 只注入不產生 CSS 輸出的 vars 與 mixins
        // tokens、base 含實際規則，注入會複製進每個 module，改由 main.scss 匯入一次
        additionalData: `@use '@/styles/vars' as v; @use '@/styles/mixins' as m;`,
      },
    },
  },
})
