import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      manifest: {
        name: 'Lista de Jogos',
        short_name: 'Meus Jogos',
        description: 'Aplicativo para cadastrar e organizar jogos.',
        theme_color: '#252b45',
        background_color: '#f4f5fa',
        display: 'standalone',

        icons: [
          {
            src: '/icone.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
    }),
  ],
});
