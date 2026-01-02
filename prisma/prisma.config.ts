// prisma.config.ts
import { defineConfig } from 'prisma/config';
import path from 'node:path';

// Define the configuration
export default defineConfig({
  // 1. Migrate "schema": "db/schema.prisma"
  // Paths are relative to the location of this config file.
  schema: path.join('db', 'schema.prisma'),

  // 2. Migrate "seed": "ts-node --compiler-options ... prisma/seed.ts"
  migrations: {
    // The 'seed' command is now nested under the 'migrations' block
    seed: 'ts-node --compiler-options {"module":"CommonJS"} prisma/seed.ts',
  },

  // Note: Since you're using tsx and typescript, you may not need to 
  // explicitly install additional dependencies, as they are already in devDependencies.
});