import { getDb } from '../_lib/db.js';
import { applySecurityHeaders, checkRateLimit, sanitizeText, sendJson } from '../_lib/security.js';

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return sendJson(res, 405, { error: 'Method not allowed' });

  const limit = checkRateLimit(req, 'orders:track', 30, 60_000);
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec));
    return sendJson(res, 429, { error: 'Too many tracking lookups. Please wait.' });
  }

  const rawQuery = sanitizeText(String(req.query?.q || ''), 64).replace(/^#/, '');
  if (!rawQuery) {
    return sendJson(res, 400, { error: 'Provide an order code or tracking reference.' });
  }

  try {
    const sql = getDb();
    // Only expose non-PII delivery milestone fields (never email, phone, or street address)
    const rows = await sql`
      SELECT id, order_code, tracking_code, order_status, current_step, estimated_arrival, courier_name, created_at
      FROM orders
      WHERE UPPER(order_code) = UPPER(${rawQuery})
         OR UPPER(tracking_code) = UPPER(${rawQuery})
      LIMIT 1
    `;

    if (rows.length === 0) {
      return sendJson(res, 404, { error: 'Shipment not found.' });
    }

    const order = rows[0];
    const events = await sql`
      SELECT step_number, title, description, event_time
      FROM tracking_events
      WHERE order_id = ${order.id}
      ORDER BY step_number ASC
    `;

    return sendJson(res, 200, {
      tracking: {
        orderId: order.order_code,
        trackingCode: order.tracking_code,
        status: order.order_status,
        currentStep: order.current_step,
        estimatedArrival: order.estimated_arrival,
        courierName: order.courier_name,
        events,
      },
    });
  } catch {
    return sendJson(res, 500, { error: 'Unable to fetch tracking details.' });
  }
}
