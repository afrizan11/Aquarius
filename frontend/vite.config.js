import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '3eb0-180-243-254-224.ngrok-free.app',
      '.ngrok-free.app', // Mengizinkan semua subdomain ngrok jika URL-nya berubah
      'localhost',
    ]
  }
})
