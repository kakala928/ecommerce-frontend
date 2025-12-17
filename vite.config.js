import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 最简正确配置（确保root指向项目根目录，Vite默认会读取public/index.html）
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://你的worker域名.workers.dev', // 替换为实际Worker域名
        changeOrigin: true,
        secure: true
      }
    }
  },
  build: {
    outDir: 'dist', // 输出目录，Cloudflare Pages需要
    emptyOutDir: true // 构建前清空dist，避免缓存
  }
});