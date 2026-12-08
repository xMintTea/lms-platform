import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || 'prod_super_secret_key_for_jwt_signing_2026',
  baseURL: 'http://localhost:4000',
  trustedOrigins: ['http://localhost:3000'],
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
});
