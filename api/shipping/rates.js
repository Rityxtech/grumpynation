import { SERVER_COURIERS, FREE_SHIPPING_THRESHOLD_NGN } from '../_lib/catalog.js';
import { applySecurityHeaders, checkRateLimit, readJsonBody, sanitizeText, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  const limit = checkRateLimit(req, 'shipping:rates', 30, 60_000);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec));
    return sendJson(res, 429, { error: 'Rate limit exceeded.' });
  }

  try {
    const body = await readJsonBody(req);
    const city = sanitizeText(body.city, 80) || 'Lagos';
    const postcode = sanitizeText(body.postcode, 20) || '100001';

    return sendJson(res, 200, {
      currency: 'NGN',
      city,
      postcode,
      freeShippingThresholdNgn: FREE_SHIPPING_THRESHOLD_NGN,
      couriers: Object.values(SERVER_COURIERS),
    });
  } catch (err) {
    return sendJson(res, err.status || 400, { error: err.message || 'Invalid request.' });
  }
}
