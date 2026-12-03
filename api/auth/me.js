import { getSessionFromRequest } from '../_lib/auth.js';
import { applySecurityHeaders, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });

  const session = await getSessionFromRequest(req);
  if (!session) {
    return sendJson(res, 200, { user: null });
  }

  return sendJson(res, 200, {
    user: {
      id: session.userId,
      name: session.name,
      email: session.email,
      role: session.role,
    },
  });
}
