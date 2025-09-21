// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true, // Allows access from your local IP
    port: 5173 // Optional: force the port if you want to be specific
  }
})
