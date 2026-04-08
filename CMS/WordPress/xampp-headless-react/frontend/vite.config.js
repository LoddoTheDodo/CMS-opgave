import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    // Proxy til lokal WordPress via XAMPP (erstatter Docker-netværk)
    proxy: {
      '/wp-json': {
        target: 'http://localhost/cms-opgave',
        changeOrigin: true,
      },
    },
  },
});