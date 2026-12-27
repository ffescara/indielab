import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: true,
    sourcemap: false,
    rolldownOptions: {
      input: {
        main: 'index.html',
        prints: '3d-printing/index.html',
        blog: 'blog/index.html',
        'blog-fogg': 'blog/fogg-behavior-model/index.html',
        'blog-build': 'blog/build-tony-fadell/index.html',
      },
    },
  },
});
