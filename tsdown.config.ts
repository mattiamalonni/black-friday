import { defineConfig } from 'tsdown';

export default defineConfig([
  {
    entry: 'src/index.ts',
    format: ['esm', 'cjs'],
    target: 'node18',
    platform: 'neutral',
    dts: true,
    fixedExtension: false,
  },
  {
    entry: 'src/cli.ts',
    format: 'esm',
    target: 'node18',
    platform: 'node',
    dts: false,
    clean: false,
    fixedExtension: false,
  },
]);
