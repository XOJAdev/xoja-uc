
# System Architecture & Backend Implementation Guide

This project follows a semi-automatic model. The frontend handles order creation and payment initiation. The backend handles payment validation, database management, and administrative actions.

## 1. Database Schema (PostgreSQL/MySQL)

### Table: `admins`
- `id` (UUID, PK)
- `username` (VARCHAR, Unique)
- `password_hash` (TEXT)
- `created_at` (TIMESTAMP)

### Table: `packages`
- `id` (VARCHAR, PK)
- `uc_amount` (INT)
- `bonus_amount` (INT)
- `price_uzs` (DECIMAL)
- `is_active` (BOOLEAN)

### Table: `orders`
- `id` (UUID, PK)
- `player_id` (VARCHAR, Index)
- `server` (VARCHAR)
- `package_id` (FK)
- `payment_method` (ENUM: 'PAYME', 'CLICK')
- `payment_status` (ENUM: 'UNPAID', 'PAID', 'REFUNDED')
- `order_status` (ENUM: 'PENDING', 'COMPLETED', 'REJECTED')
- `transaction_id` (VARCHAR, Unique)
- `admin_note` (TEXT)
- `created_at` (TIMESTAMP)

## 2. API Endpoints

### Public API
- `POST /api/orders`: Create a new order (Status: PENDING, Payment: UNPAID). Returns Order ID and Payment URL.
- `POST /api/payments/payme/callback`: Payme Webhook.
- `POST /api/payments/click/callback`: Click Webhook.

### Admin API (Protected by JWT)
- `POST /api/admin/login`: Returns JWT token.
- `GET /api/admin/orders`: List orders with filters.
- `PATCH /api/admin/orders/:id`: Update status (PENDING -> COMPLETED).
- `GET /api/admin/stats`: Dashboard metrics.

## 3. Real Payment Logic (Uzbekistan)

### Payme (JSON-RPC)
The Payme callback should handle the `PerformTransaction` method.
```javascript
// Pseudo-code logic
if (method === 'PerformTransaction') {
  const transaction = await db.findTransaction(params.id);
  if (!transaction) return error(-31003); // Transaction not found
  
  await db.updateOrder(transaction.order_id, { payment_status: 'PAID' });
  await sendTelegramNotification(transaction.order_id);
  
  return { result: { perform_time: Date.now(), transaction: transaction.id } };
}
```

### Click
Click uses a 2-step process (Prepare -> Complete).
```javascript
// Pseudo-code logic for Complete
const { click_trans_id, merchant_trans_id, error } = req.body;
if (error === '0') {
  await db.updateOrder(merchant_trans_id, { payment_status: 'PAID' });
  await sendTelegramNotification(merchant_trans_id);
  return res.json({ click_trans_id, merchant_trans_id, status: 1 });
}
```

## 4. Telegram Bot (Node.js/Telegraf)

The bot notifies admins immediately when a payment is confirmed.

```javascript
const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.TG_BOT_TOKEN);
const ADMIN_CHAT_ID = process.env.TG_ADMIN_CHAT_ID;

async function notifyNewOrder(order) {
  const message = `
🚀 *NEW ORDER RECEIVED*
ID: #${order.id}
Player: ${order.playerId}
Server: ${order.server}
Product: ${order.packageName}
Method: ${order.paymentMethod}
Status: PAID (Waiting for Delivery)
  `;
  await bot.telegram.sendMessage(ADMIN_CHAT_ID, message, { parse_mode: 'Markdown' });
}
```

## 5. Security Measures
1. **Signature Verification**: Always verify `X-Click-Signature` or `Authorization` header from Payme/Click.
2. **IP Whitelisting**: Allow callback requests ONLY from Payme/Click server IPs.
3. **Idempotency**: Ensure multiple calls to a callback for the same transaction don't result in duplicate logic.
4. **Rate Limiting**: Apply to order creation to prevent spam.
