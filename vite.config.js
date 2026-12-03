import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite configuration for PRATIGYA 2.0 frontend.
 * - Enables React Fast Refresh and Tailwind CSS v4 Vite integration.
 * - Proxies `/api/*` calls to the Express backend on port 5000 during local dev.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
