import { defineConfig } from 'vitest/config';
import path from 'path';

const projectRoot = path.resolve(process.cwd());

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts']
  },
  esbuild: {
    jsx: 'automatic',
    jsxImportSource: 'react'
  },
  resolve: {
    alias: {
      '@': projectRoot,
      '@/components': path.resolve(projectRoot, 'components'),
      '@/hooks': path.resolve(projectRoot, 'hooks'),
      '@/lib': path.resolve(projectRoot, 'lib'),
      '@/types': path.resolve(projectRoot, 'types'),
      '@/contexts': path.resolve(projectRoot, 'contexts'),
      '@/mocks': path.resolve(projectRoot, 'mocks')
    }
  }
});
