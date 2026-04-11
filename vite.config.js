import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    
  ],
  server: {
    port: 5174,       // 👉 đổi port FE ở đây
    open: true,       // tự mở trình duyệt
    strictPort: true, // nếu port bận → báo lỗi
  },
  watch: {
      usePolling: true, // Ép Vite quét file liên tục (rất hiệu quả nếu dùng SSD chậm hoặc máy ảo)
      interval: 100,    // Khoảng thời gian quét (ms)
    },
})
