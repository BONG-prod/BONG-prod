import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  base: '/BONG-prod/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        projects: resolve(root, 'projects/index.html'),
        icysellCase: resolve(root, 'projects/icysell/index.html'),
        runnerCase: resolve(root, 'projects/bong-runner/index.html'),
        websiteCase: resolve(root, 'projects/bong-prod/index.html'),
        studio: resolve(root, 'studio/index.html'),
        services: resolve(root, 'services/index.html'),
        stack: resolve(root, 'stack/index.html'),
        process: resolve(root, 'process/index.html'),
        contact: resolve(root, 'contact/index.html')
      },
      output: {
        manualChunks: { react: ['react', 'react-dom'] }
      }
    }
  }
});
