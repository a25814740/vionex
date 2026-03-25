import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vite 設定保持簡潔，方便後續擴充。
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
  },
});
