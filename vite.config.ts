import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Function form skips modules externalised by the SSR prerender build.
        manualChunks(id: string) {
          if (id.includes('@radix-ui')) return 'radix'
          if (/node_modules[\\/]react/.test(id)) return 'vendor'
        },
      },
    },
  },
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
