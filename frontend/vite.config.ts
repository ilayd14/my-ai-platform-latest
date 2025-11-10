import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    postcss: './postcss.config.cjs',
  },
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    proxy: {
      // Add any API proxy rules here if needed
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
      }
    },
    // For SPA routing, ensure the server always serves index.html for 404s
    // This is handled automatically by Vite's SPA fallback
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          vendor: ['@tanstack/react-query', 'class-variance-authority', 'clsx', 'tailwind-merge'],
        },
      },
    },
  },
});
