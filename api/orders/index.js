import crypto from 'node:crypto';
import { getDb } from '../_lib/db.js';
import { getSessionFromRequest } from '../_lib/auth.js';
import {
  SERVER_COURIERS,
  FREE_SHIPPING_THRESHOLD_NGN,
  GIFT_WRAP_FEE_NGN,
  computeServerVariantPriceNgn,
} from '../_lib/catalog.js';
import {
  applySecurityHeaders,
  checkRateLimit,
  readJsonBody,
  sanitizeText,
  isValidEmail,
  sendJson,
} from '../_lib/security.js';

async function verifyPaystackTransaction(reference, expectedAmountNgn) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) return { verified: false, skipped: true };

  const resp = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
  });
  if (!resp.ok) return { verified: false, skipped: false };
  const payload = await resp.json();
  const tx = payload?.data;

  // Paystack amount is in kobo (NGN * 100)
  const verified =
    payload?.status === true &&
    tx?.status === 'success' &&
    tx?.currency === 'NGN' &&
    Number(tx?.amount) === expectedAmountNgn * 100;

  return { verified, skipped: false };
}

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();

  const sql = getDb();

  if (req.method === 'GET') {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return sendJson(res, 401, { error: 'Authentication required.' });
    }

    const orders = await sql`
      SELECT id, order_code, tracking_code, customer_name, destination, courier_name,
             subtotal_ngn, delivery_fee_ngn, gift_wrap_ngn, total_ngn, currency,
             payment_status, order_status, current_step, estimated_arrival, created_at
      FROM orders
      WHERE user_id = ${session.userId}
      ORDER BY created_at DESC
      LIMIT 50
    `;

    return sendJson(res, 200, { orders });
  }

  if (req.method === 'POST') {
    const limit = checkRateLimit(req, 'orders:create', 10, 60_000);
    if (!limit.allowed) {
      res.setHeader('Retry-After', String(limit.retryAfterSec));
      return sendJson(res, 429, { error: 'Too many order attempts. Please wait.' });
    }

    try {
      const session = await getSessionFromRequest(req);
      const body = await readJsonBody(req);

      const rawItems = Array.isArray(body.items) ? body.items : [];
      if (rawItems.length === 0 || rawItems.length > 30) {
        return sendJson(res, 400, { error: 'Order must contain between 1 and 30 items.' });
      }

      const firstName = sanitizeText(body.firstName, 60);
      const lastName = sanitizeText(body.lastName, 60);
      const email = sanitizeText(body.email, 254).toLowerCase();
      const phone = sanitizeText(body.phone, 30);
      const address = sanitizeText(body.address, 200);
      const city = sanitizeText(body.city, 80);
      const state = sanitizeText(body.state, 60);
      const courierId = sanitizeText(body.courierId, 40);
      const giftWrap = Boolean(body.giftWrap);
      const paymentReference = sanitizeText(body.paymentReference, 120) || null;

      if (!firstName || !lastName || !isValidEmail(email) || !phone || !address || !city) {
        return sendJson(res, 400, { error: 'Complete delivery details are required.' });
      }

      const courier = SERVER_COURIERS[courierId] || SERVER_COURIERS['shipbubble-express'];

      // Recompute every item price strictly on the server
      const verifiedItems = [];
      let subtotalNgn = 0;

      for (const rawItem of rawItems) {
        const productId = sanitizeText(rawItem?.productId, 40);
        const colorName = sanitizeText(rawItem?.colorName, 60);
        const size = sanitizeText(rawItem?.size, 60);
        const quantity = Number(rawItem?.quantity);

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
          return sendJson(res, 400, { error: 'Invalid item quantity.' });
        }

        const unitPriceNgn = computeServerVariantPriceNgn(productId, colorName, size);
        if (unitPriceNgn === null) {
          return sendJson(res, 400, { error: `Unknown product: ${productId}` });
        }

        const lineTotalNgn = unitPriceNgn * quantity;
        subtotalNgn += lineTotalNgn;
        verifiedItems.push({ productId, colorName, size, unitPriceNgn, quantity, lineTotalNgn });
      }

      const deliveryFeeNgn = subtotalNgn >= FREE_SHIPPING_THRESHOLD_NGN ? 0 : courier.basePriceNgn;
      const giftWrapNgn = giftWrap ? GIFT_WRAP_FEE_NGN : 0;
      const totalNgn = subtotalNgn + deliveryFeeNgn + giftWrapNgn;

      let paymentStatus = 'pending';
      if (paymentReference) {
        const check = await verifyPaystackTransaction(paymentReference, totalNgn);
        if (!check.skipped && !check.verified) {
          return sendJson(res, 402, { error: 'Payment verification failed or amount mismatch.' });
        }
        if (check.verified) paymentStatus = 'paid';
      }

      const orderCode = `GROMPY-${crypto.randomInt(100000, 999999)}`;
      const trackingCode = `GN-NG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
      const destination = `${address}, ${city}${state ? `, ${state}` : ''}`;
      const customerName = `${firstName} ${lastName}`.trim();

      const insertedOrder = await sql`
        INSERT INTO orders (
          order_code, tracking_code, user_id, customer_name, customer_email, customer_phone,
          destination, courier_id, courier_name, subtotal_ngn, delivery_fee_ngn, gift_wrap_ngn,
          total_ngn, currency, payment_status, payment_reference, order_status, current_step
        )
        VALUES (
          ${orderCode}, ${trackingCode}, ${session?.userId || null}, ${customerName}, ${email}, ${phone},
          ${destination}, ${courier.id}, ${courier.name}, ${subtotalNgn}, ${deliveryFeeNgn}, ${giftWrapNgn},
          ${totalNgn}, 'NGN', ${paymentStatus}, ${paymentReference}, 'Order Confirmed', 1
        )
        RETURNING id, order_code, tracking_code, total_ngn, currency, payment_status, order_status, current_step, estimated_arrival, created_at
      `;

      const order = insertedOrder[0];

      for (const item of verifiedItems) {
        await sql`
          INSERT INTO order_items (
            order_id, product_id, product_name, color_name, size, unit_price_ngn, quantity, line_total_ngn
          )
          VALUES (
            ${order.id}, ${item.productId}, ${item.productId}, ${item.colorName}, ${item.size},
            ${item.unitPriceNgn}, ${item.quantity}, ${item.lineTotalNgn}
          )
        `;
      }

      await sql`
        INSERT INTO tracking_events (order_id, step_number, title, description, event_time)
        VALUES (${order.id}, 1, 'Order Confirmed', 'Order recorded and awaiting atelier dispatch', 'Just now')
      `;

      return sendJson(res, 201, { order });
    } catch (err) {
      return sendJson(res, err.status || 500, {
        error: err.status ? err.message : 'Unable to create order.',
      });
    }
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
