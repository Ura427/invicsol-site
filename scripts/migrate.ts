/**
 * Applies pending migrations and the seed before a build — except on Vercel
 * preview builds. Previews share the production database, so a branch must
 * never change its schema, and two migrating builds contend for Prisma's
 * advisory lock.
 */
import { execSync } from 'node:child_process';

if (process.env['VERCEL_ENV'] === 'preview') {
  console.log('Vercel preview build: skipping migrate deploy and db seed.');
} else {
  execSync('prisma migrate deploy', { stdio: 'inherit' });
  execSync('prisma db seed', { stdio: 'inherit' });
}
