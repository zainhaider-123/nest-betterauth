import type { BetterAuthOptions } from 'better-auth';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './drizzle/db';

const options: BetterAuthOptions = {
  emailAndPassword: {
    enabled: true,
  },
  plugins: [],
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
};

export const auth = betterAuth(options);
