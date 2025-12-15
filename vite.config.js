import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
  ],
  // vite.config.js
server: {
  proxy: {
    '/fhir': {
      target: 'https://hapi.fhir.org/baseR4',
      changeOrigin: true,
      secure: true,
      rewrite: (path) => path.replace(/^\/fhir/, ''),
    },
  },
}

});
