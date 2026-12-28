import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Sends API calls to the backend while developing
    proxy: { '/api': 'http://127.0.0.1:5000' },
  },
});
