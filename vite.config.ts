import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),     // this MUST be outside babel, as a Vite plugin
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']], // keep this clean
      },
    }),
  ],
})
