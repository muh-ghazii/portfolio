import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// base './' + viteSingleFile: dist/index.html bisa dibuka langsung (klik dua kali),
// gambar dibaca dari dist/images/.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
