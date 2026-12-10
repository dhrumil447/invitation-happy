import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Resolve relative /og-image.jpg to an absolute https:// URL on Vercel builds
 * so WhatsApp and social crawlers reliably render the link preview image.
 */
function absoluteOgMetaPlugin() {
  return {
    name: 'absolute-og-meta',
    transformIndexHtml(html) {
      const host =
        process.env.SITE_URL ||
        process.env.VERCEL_PROJECT_PRODUCTION_URL ||
        process.env.VERCEL_URL;
      if (!host) return html;

      const origin = host.startsWith('http')
        ? host.replace(/\/$/, '')
        : `https://${host}`;
      return html
        .replace(/content="\/og-image\.jpg"/g, `content="${origin}/og-image.jpg"`)
        .replace(
          /<meta property="og:type" content="website" \/>/,
          `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${origin}/" />`
        );
    },
  };
}

export default defineConfig({
  plugins: [react(), absoluteOgMetaPlugin()],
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
