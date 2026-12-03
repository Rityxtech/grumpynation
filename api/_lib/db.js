import { neon } from '@neondatabase/serverless';

let cachedSql = null;

/**
 * Returns a Neon tagged-template SQL client.
 * Uses parameterized queries only to prevent SQL injection.
 */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}
