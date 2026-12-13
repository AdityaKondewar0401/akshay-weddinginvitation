import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` makes a normal site in dist/ (this is what Vercel uses).
// `npm run build:single` makes one self-contained dist/index.html that opens
// with a double-click, handy for sharing the file directly.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: {
    // works on phones and browsers from about 2020 onwards (Chrome/Edge 80, Safari 13, Firefox 78)
    target: ['es2019', 'chrome80', 'edge80', 'safari13', 'firefox78'],
    ...(mode === 'single' ? { assetsInlineLimit: 100000000 } : {}),
  },
}));