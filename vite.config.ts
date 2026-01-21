import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:'./',
  plugins: [react()],
  server: {
    allowedHosts: ['5be92bdb.r16.cpolar.top']
  }
})
