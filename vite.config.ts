import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/happy-chick/', // 如果 GitHub 仓库名不是 happy-chick，改成你的仓库名
})
