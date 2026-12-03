import { getDb } from '../_lib/db.js';
import { hashPassword, signSessionToken, setAuthCookie } from '../_lib/auth.js';
import { applySecurityHeaders, checkRateLimit, readJsonBody, sanitizeText, isValidEmail, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  const limit = checkRateLimit(req, 'auth:signup', 8, 60_000);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec));
    return sendJson(res, 429, { error: 'Too many requests. Please wait a moment.' });
  }

  try {
    const body = await readJsonBody(req);
    const firstName = sanitizeText(body.firstName, 60);
    const lastName = sanitizeText(body.lastName, 60);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!firstName || !lastName) {
      return sendJson(res, 400, { error: 'First and last name are required.' });
    }
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'Please provide a valid email address.' });
    }
    if (password.length < 8 || password.length > 128) {
      return sendJson(res, 400, { error: 'Password must be between 8 and 128 characters.' });
    }

    const sql = getDb();
    const existing = await sql`SELECT id FROM users WHERE LOWER(email) = ${email} LIMIT 1`;
    if (existing.length > 0) {
      return sendJson(res, 409, { error: 'An account with this email already exists.' });
    }

    const fullName = `${firstName} ${lastName}`.trim();
    const passwordHash = await hashPassword(password);

    const inserted = await sql`
      INSERT INTO users (name, email, password_hash)
      VALUES (${fullName}, ${email}, ${passwordHash})
      RETURNING id, name, email, role
    `;

    const user = inserted[0];
    const token = await signSessionToken(user);
    setAuthCookie(res, token);

    return sendJson(res, 201, {
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return sendJson(res, err.status || 500, {
      error: err.status ? err.message : 'Unable to create account right now.',
    });
  }
}
