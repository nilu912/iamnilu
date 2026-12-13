import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Defaults to '/' for Docker/NGINX on https://lexusnc.me; override with VITE_BASE_PATH=/iamnilu/ for GitHub Pages
  base: process.env.VITE_BASE_PATH || '/',
});
