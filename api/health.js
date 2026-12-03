import { getDb } from './_lib/db.js';
import { applySecurityHeaders, sendJson } from './_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });

  const hasDb = Boolean(process.env.DATABASE_URL);
  let dbOk = false;

  if (hasDb) {
    try {
      const sql = getDb();
      await sql`SELECT 1`;
      dbOk = true;
    } catch {
      dbOk = false;
    }
  }

  return sendJson(res, 200, {
    ok: true,
    currency: 'NGN',
    databaseConfigured: hasDb,
    databaseConnected: dbOk,
  });
}
