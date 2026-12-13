import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves the site from /<repo>/; Vercel/Netlify serve from /.
const base = process.env.VITE_BASE ?? '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    // Allow tunnelled preview hosts (e.g. *.e2b.app) without pinning a name.
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost'],
  },
  preview: {
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost'],
  },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion'],
        },
      },
    },
  },
});
