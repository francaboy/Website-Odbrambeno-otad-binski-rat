import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' da build radi i kad se baci u podfolder na hostingu
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, open: true }
})
