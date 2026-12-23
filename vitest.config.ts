import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Tests get their own database file, so they never touch your data.
    env: { DATABASE_URL: 'file:./test.db', JWT_SECRET: 'test-secret' },
    globalSetup: './tests/global-setup.ts',
    // All test files share that database, so run them one after the other.
    fileParallelism: false,
  },
});
