import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Lazy-loaded CSS must also work when the portal is hosted in a subdirectory.
  base: './',
  // Keep the previous browser targets for offline institution workstations.
  build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] },
  plugins: [laravel({ input: ['resources/js/app.tsx'], refresh: true }), react()],
});
