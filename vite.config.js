import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite configuration for PRATIGYA 2.0 frontend.
 * - Enables React Fast Refresh and Tailwind CSS v4 Vite integration.
 * - Proxies `/api/*` calls to the Express backend on port 5001 during local dev
 *   (avoids macOS Control Center / AirPlay Receiver on port 5000).
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
