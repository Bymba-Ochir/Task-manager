// frontend/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Docker дотор ажиллахад хэрэгтэй
    host: '0.0.0.0',
  },
});
