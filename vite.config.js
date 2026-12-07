import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/pruebas-e2e-valeria-acevedo-PFY2202/',
  plugins: [react()],
})