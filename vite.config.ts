import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from the root of a user site (tariqbenda.github.io).
  // If you ever move this to a project repo, change base to '/<repo-name>/'.
  base: '/',
})
