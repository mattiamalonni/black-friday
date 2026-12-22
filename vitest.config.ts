import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Changing process.env.TZ inside a test only works in child processes
  test: { pool: 'forks' },
});
