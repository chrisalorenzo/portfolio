import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Two builds: the client build turns index.html into the page shell and
// emits the CSS; the SSR build bundles src/entry-server.jsx so
// scripts/prerender.mjs can write every page as static HTML.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  appType: 'mpa',
  plugins: [react()],
  build: {
    copyPublicDir: !isSsrBuild,
    cssCodeSplit: false,
  },
}));
