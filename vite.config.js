import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Vite configuration: React plus Tailwind CSS v4 through its Vite plugin.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
