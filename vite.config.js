import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server:{
    allowedHosts:['ailib-fe-dev.zinthlabs.in'],
    proxy:{
        '/api': 'http://127.0.0.1:3030'
    }
  },
  plugins: [
    tailwindcss(),
  ],
})