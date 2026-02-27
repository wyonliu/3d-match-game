import { defineConfig } from 'vite';

export default defineConfig({
  base: '/3d-match-game/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild', // 使用esbuild，更快且无需额外依赖
  },
  server: {
    port: 3000,
    open: true,
  },
});
