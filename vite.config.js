import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@constants': path.resolve(__dirname, 'constants/index.js'),
      '@hooks': path.resolve(__dirname, 'hooks'),
    },
  },
})