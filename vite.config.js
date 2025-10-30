import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: '/test-my-elements-guide/', 
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // 將lt-開頭的標籤都視為自定義元素
          isCustomElement: (tag) => tag.toLowerCase().startsWith("lt-")
        }
      }
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build: {
    chunkSizeWarningLimit: 5000, //檔案過大警告，預設500kb
  },
  optimizeDeps: {
    exclude: ['@vue/repl'],
  },
})
