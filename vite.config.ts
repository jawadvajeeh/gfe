/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // describe/test/expect available without imports (matches GFE test files)
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['questions/**/*.test.{ts,tsx}'],
    css: true,
  },
});
