import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig({
  plugins: [viteSingleFile()],
  build: {
    assetsInlineLimit: 30000,
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.2.74:9200',
        changeOrigin: true,
      },
    },
  },
});
