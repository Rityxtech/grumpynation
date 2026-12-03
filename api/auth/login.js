import { getDb } from '../_lib/db.js';
import { verifyPassword, signSessionToken, setAuthCookie } from '../_lib/auth.js';
import { applySecurityHeaders, checkRateLimit, readJsonBody, sanitizeText, isValidEmail, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  const limit = checkRateLimit(req, 'auth:login', 10, 60_000);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec));
    return sendJson(res, 429, { error: 'Too many login attempts. Please try again shortly.' });
  }

  try {
    const body = await readJsonBody(req);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidEmail(email) || !password || password.length > 128) {
      return sendJson(res, 400, { error: 'Invalid email or password.' });
    }

    const sql = getDb();
    const rows = await sql`
      SELECT id, name, email, role, password_hash
      FROM users
      WHERE LOWER(email) = ${email}
      LIMIT 1
    `;

    const user = rows[0];
    const isValid = user ? await verifyPassword(password, user.password_hash) : false;

    if (!isValid) {
      return sendJson(res, 401, { error: 'Invalid email or password.' });
    }

    const token = await signSessionToken(user);
    setAuthCookie(res, token);

    return sendJson(res, 200, {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return sendJson(res, err.status || 500, {
      error: err.status ? err.message : 'Authentication failed.',
    });
  }
}
