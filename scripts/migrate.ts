/**
 * Applies pending migrations and the seed before a build — except on Vercel
 * preview builds. Previews share the production database, so a branch must
 * never change its schema.
 *
 * Prisma's migration advisory lock is disabled: through Neon's pooler a
 * finished build can leave it held, failing every later build. With previews
 * excluded, only one build migrates at a time, so the lock guards nothing.
 */
import { execSync } from 'node:child_process';

const env = { ...process.env, PRISMA_SCHEMA_DISABLE_ADVISORY_LOCK: '1' };

if (process.env['VERCEL_ENV'] === 'preview') {
  console.log('Vercel preview build: skipping migrate deploy and db seed.');
} else {
  execSync('prisma migrate deploy', { stdio: 'inherit', env });
  execSync('prisma db seed', { stdio: 'inherit', env });
}
