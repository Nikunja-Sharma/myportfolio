import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        // CORS proxy for external images (like Microlink)
        proxy: {
          '/api/microlink': {
            target: 'https://api.microlink.io',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api\/microlink/, ''),
          }
        }
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
          '@lib': path.resolve(__dirname, './lib'),
        }
      }
    };
});
