import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Option 1: allow *only* this exact Replit domain
    allowedHosts: [
      '3bbdd039-4622-4ac0-8818-8c4af1f8616f-00-2bzv653363xgz.pike.replit.dev'
    ],

    // Option 2 (easier for Replit, safer for sanity): allow all
    // allowedHosts: 'all',
  }
})