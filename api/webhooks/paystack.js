import crypto from 'node:crypto';
import { getDb } from '../_lib/db.js';
import { applySecurityHeaders, sendJson } from '../_lib/security.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  applySecurityHeaders(req, res);
  if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) return sendJson(res, 500, { error: 'Payment webhook not configured.' });

  const signature = req.headers['x-paystack-signature'];
  if (typeof signature !== 'string') {
    return sendJson(res, 401, { error: 'Missing signature.' });
  }

  const rawBody = await readRawBody(req);
  const expectedHex = crypto.createHmac('sha512', secretKey).update(rawBody).digest('hex');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedHex, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return sendJson(res, 401, { error: 'Invalid signature.' });
  }

  try {
    const event = JSON.parse(rawBody.toString('utf8'));
    if (event?.event === 'charge.success' && event?.data?.reference) {
      const reference = String(event.data.reference);
      const amountKobo = Number(event.data.amount);
      const sql = getDb();

      await sql`
        UPDATE orders
        SET payment_status = 'paid'
        WHERE payment_reference = ${reference}
          AND currency = 'NGN'
          AND total_ngn * 100 = ${amountKobo}
      `;
    }
    return sendJson(res, 200, { received: true });
  } catch {
    return sendJson(res, 400, { error: 'Malformed webhook payload.' });
  }
}
