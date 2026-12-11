import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

const DEFAULT_API_BASE = 'https://load-balancer-demo-five.vercel.app/api/v1';
const apiBaseTarget = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.VITE_API_BASE_URL ||
  DEFAULT_API_BASE
).replace(/\/+$/, '');
const visualsOrigin = (() => {
  try {
    return `${new URL(apiBaseTarget).origin}/api/v1/visuals`;
  } catch {
    return 'https://load-balancer-demo-five.vercel.app/api/v1/visuals';
  }
})();

const gatewayProxy = {
  '/api/v1': {
    target: apiBaseTarget,
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/v1/, ''),
  },
  '/api/visuals': {
    target: visualsOrigin,
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/api\/visuals/, ''),
  },
};

export default defineConfig({
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  plugins: [vue()],
  server: {
    proxy: gatewayProxy,
  },
  preview: {
    proxy: gatewayProxy,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  assetsInclude: ['**/*.JPEG'],
});
