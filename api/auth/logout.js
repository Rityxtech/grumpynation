import { clearAuthCookie } from '../_lib/auth.js';
import { applySecurityHeaders, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  clearAuthCookie(res);
  return sendJson(res, 200, { ok: true });
}
