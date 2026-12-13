import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * A single-file IIFE build used only by scripts/audit.mjs, so the real
 * application source can be executed inside JSDOM (which cannot load ESM).
 * Not shipped: output goes to .audit/ and is git-ignored.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: '.audit',
    emptyOutDir: true,
    target: 'es2020',
    minify: false,
    lib: {
      entry: 'src/__audit-entry.tsx',
      formats: ['iife'],
      name: 'SkyloftsApp',
      fileName: () => 'app.iife.js',
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
