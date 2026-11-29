require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const crypto = require('crypto');
const PRODUCTS = require('../public/catalog');

const app = express();
app.use(express.json());
const publicDir = path.resolve(__dirname, '..', 'public');
app.use(express.static(publicDir));

const BASE_URL =
  process.env.MPESA_ENV === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke';

// In-memory order store (replace with a DB in production)
const orders = new Map();

/* ---------------------------------------------
   Get OAuth access token
--------------------------------------------- */
async function getAccessToken() {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString('base64');

  const { data } = await axios.get(
    `${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } }
  );
  return data.access_token;
}

/* ---------------------------------------------
   Normalize phone to 2547XXXXXXXX
--------------------------------------------- */
function normalizePhone(raw) {
  let p = String(raw).replace(/\D/g, '');
  if (p.startsWith('0')) p = '254' + p.slice(1);
  if (p.startsWith('7') || p.startsWith('1')) p = '254' + p;
  if (!/^254(7|1)\d{8}$/.test(p)) {
    throw new Error('Invalid Kenyan phone number. Use 07XXXXXXXX or 2547XXXXXXXX.');
  }
  return p;
}

const PRODUCT_PRICES = new Map(PRODUCTS.map(({ id, price }) => [id, price]));

function validateCartItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Your cart is empty');
  }

  const normalized = [];
  let total = 0;
  for (const item of items) {
    const id = Number(item.id);
    const qty = Math.floor(Number(item.qty));
    const price = PRODUCT_PRICES.get(id);
    if (!price || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      throw new Error('Invalid item or quantity');
    }
    total += price * qty;
    normalized.push({ id, name: String(item.name || '').slice(0, 120), qty, price });
  }
  return { items: normalized, total };
}

/* ---------------------------------------------
   POST /api/stkpush  { phone, amount, items }
--------------------------------------------- */
app.post('/api/stkpush', async (req, res) => {
  try {
    const { phone, items } = req.body;

    // --- Server-side validation (never trust the client) ---
    if (!phone) {
      return res.status(400).json({ error: 'phone is required' });
    }
    const cart = validateCartItems(items);
    const numAmount = cart.total;
    if (!Number.isFinite(numAmount) || numAmount < 1 || numAmount > 250000) {
      return res.status(400).json({ error: 'Amount must be between 1 and 250,000 KES' });
    }
    const msisdn = normalizePhone(phone);

    // --- Generate password & timestamp ---
    const timestamp = new Date()
      .toISOString()
      .replace(/[-T:.Z]/g, '')
      .slice(0, 14);
    const password = Buffer.from(
      `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
    ).toString('base64');

    const token = await getAccessToken();

    // Create a local order reference before pushing
    const orderId = 'ORD-' + crypto.randomBytes(4).toString('hex').toUpperCase();
    orders.set(orderId, {
      orderId,
      phone: msisdn,
      amount: numAmount,
      items: cart.items,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    });

    // --- Send STK Push ---
    const { data } = await axios.post(
      `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
      {
        BusinessShortCode: process.env.MPESA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: numAmount,
        PartyA: msisdn,
        PartyB: process.env.MPESA_SHORTCODE,
        PhoneNumber: msisdn,
        CallBackURL: process.env.MPESA_CALLBACK_URL,
        AccountReference: orderId,
        TransactionDesc: `Payment for ${orderId}`
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // Save CheckoutRequestID to match later callback
    if (orders.has(orderId)) {
      orders.get(orderId).checkoutRequestId = data.CheckoutRequestID;
    }

    return res.json({
      success: true,
      orderId,
      checkoutRequestId: data.CheckoutRequestID,
      customerMessage: data.CustomerMessage
    });
  } catch (err) {
    console.error('STK push error:', err.response?.data || err.message);
    const msg =
      err.response?.data?.errorMessage ||
      err.response?.data?.error ||
      err.message ||
      'STK push failed';
    return res.status(500).json({ error: msg });
  }
});

/* ---------------------------------------------
   POST /api/mpesa/callback
   Safaricom sends payment results here.
   MUST return HTTP 200 — always.
--------------------------------------------- */
app.post('/api/mpesa/callback', (req, res) => {
  try {
    const body = req.body;
    console.log('M-Pesa callback:', JSON.stringify(body, null, 2));

    const stk = body?.Body?.stkCallback;
    if (stk) {
      const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = stk;

      // Find matching order
      let matched = null;
      for (const o of orders.values()) {
        if (o.checkoutRequestId === CheckoutRequestID) {
          matched = o;
          break;
        }
      }

      if (matched) {
        if (ResultCode === 0) {
          const meta = {};
          (CallbackMetadata?.Item || []).forEach((it) => {
            meta[it.Name] = it.Value;
          });
          matched.status = 'PAID';
          matched.mpesaReceipt = meta.MpesaReceiptNumber;
          matched.paidAt = new Date().toISOString();
          console.log(`✅ Order ${matched.orderId} PAID — receipt ${meta.MpesaReceiptNumber}`);
        } else {
          matched.status = 'FAILED';
          matched.resultDesc = ResultDesc;
          console.log(`❌ Order ${matched.orderId} FAILED — ${ResultDesc}`);
        }
      }
    }
  } catch (e) {
    console.error('Callback handler error:', e);
  }
  // Always respond 200 so Safaricom doesn't retry
  res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

/* ---------------------------------------------
   GET /api/order/:id  — poll order status
--------------------------------------------- */
app.get('/api/order/:id', (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

/* ---------------------------------------------
   GET /api/config — expose only public info
--------------------------------------------- */
app.get('/api/config', (req, res) => {
  res.json({ env: process.env.MPESA_ENV || 'sandbox' });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, env: process.env.MPESA_ENV || 'sandbox' });
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(publicDir, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Jumia Dropship running at http://localhost:${PORT}`);
  console.log(`   M-Pesa env: ${process.env.MPESA_ENV || 'sandbox'}`);
});