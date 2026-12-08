import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


const supabaseTarget =
  process.env.VITE_SUPABASE_URL || "https://hmhnjoubjgikjsjzfvbh.supabase.co";

const supabaseProxy = {
  "/supabase-proxy": {
    target: supabaseTarget,
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/supabase-proxy/, ""),
  },
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    proxy: supabaseProxy,
    watch: {
      ignored: ['**/server/**', '**/messages.json', '**/.git/**'],
    },
  },
  preview: {
    proxy: supabaseProxy,
  },
})
