import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['framer-motion', 'chart.js', 'react-chartjs-2'],
          'utils-vendor': ['axios', 'xlsx', 'papaparse'],
          '3d-vendor': ['three', 'vanta'],
          'scanner-vendor': ['react-qr-barcode-scanner']
        }
      }
    },
    chunkSizeWarningLimit: 1000 // Increase warning limit to 1000kb
  }
})
