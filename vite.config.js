import { defineConfig } from 'vite';

// Relative base so the built app works from any folder or static host.
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 1200 } });
