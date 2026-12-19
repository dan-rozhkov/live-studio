import { defineConfig } from 'vitest/config';

// Node 22+ ships a global localStorage that is undefined without --localstorage-file;
// it shadows the DOM environment's localStorage, so tests that touch it crash.
const nodeMajor = Number(process.versions.node.split('.')[0]);
const execArgv = nodeMajor >= 22 ? ['--no-experimental-webstorage'] : [];

export default defineConfig({
  resolve: {
    alias: {
      react: 'preact/compat',
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime',
      'react-dom/client': 'preact/compat',
    },
  },
  ssr: {
    noExternal: ['zustand'],
  },
  test: {
    execArgv,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      all: true,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/**/*.d.ts',
        'src/server/skill.ts',
        'src/server/prompts/variant.ts',
      ],
    },
  },
});
