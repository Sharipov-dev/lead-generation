import 'server-only';
import { z } from 'zod';

/**
 * Server-only secrets. Never import this file from a client component.
 * The `server-only` import makes such a mistake a build error.
 */
const serverEnvSchema = z.object({
  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.email(),
  FIREBASE_PRIVATE_KEY: z.string().min(1),
  /** Base URL of our NestJS API (lead-generation-clean), e.g. http://localhost:3001. Called from the server only. */
  LEAD_API_URL: z.url(),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

function createServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL,
    // Vercel / .env store the key with literal "\n" sequences; restore real newlines.
    FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    LEAD_API_URL: process.env.LEAD_API_URL,
    NODE_ENV: process.env.NODE_ENV,
  });

  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables: ${JSON.stringify(parsed.error.flatten().fieldErrors)}`,
    );
  }

  return parsed.data;
}

export const serverEnv = createServerEnv();
