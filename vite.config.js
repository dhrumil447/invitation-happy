import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function vercelOgUrlPlugin() {
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return {
    name: 'vercel-og-url',
    transformIndexHtml(html) {
      if (!host) return html;
      return html.replace(
        /content="\/og-image\.jpg"/g,
        `content="https://${host}/og-image.jpg"`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), vercelOgUrlPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
