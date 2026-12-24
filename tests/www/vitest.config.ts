import { defineConfig } from 'vitest/config';

// Apart from `npm test`, because it needs the website built first: npm run test:www
export default defineConfig({
  test: { include: ['tests/www/**/*.test.ts'], testTimeout: 30_000, hookTimeout: 30_000 },
});
