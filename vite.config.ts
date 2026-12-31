import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps the production build portable: it works at a domain root,
// inside a GitHub Pages project subpath, or opened from any static host.
export default defineConfig({
  base: './',
  plugins: [react()],
});
