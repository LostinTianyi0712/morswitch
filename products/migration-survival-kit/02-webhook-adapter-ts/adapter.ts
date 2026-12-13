import crypto from 'node:crypto';
import type { BillingProvider, NormalizedBillingEvent, UnifiedEventType } from './types.ts';

function timingSafeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a.trim().toLowerCase(), 'utf8');
  const bufB = Buffer.from(b.trim().toLowerCase(), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verify raw webhook body signature before JSON.parse().
 * Supports standard HMAC-SHA256 headers used by Lemon Squeezy, Creem, Paddle (ts;h1), and Polar.
 */
export function verifyWebhookSignature(
  provider: BillingProvider,
  rawBody: string | Buffer,
  signatureHeader: string | undefined,
  secret: string
): boolean {
  if (!signatureHeader || !secret) return false;
  const payload = typeof rawBody === 'string' ? rawBody : rawBody.toString('utf8');

  if (provider === 'paddle') {
    // Paddle format: "ts=1671552777;h1=abcdef..."
    const parts = Object.fromEntries(
      signatureHeader.split(';').map((kv) => {
        const [k, v] = kv.split('=');
        return [k?.trim(), v?.trim()];
      })
    );
    if (!parts.ts || !parts.h1) return false;
    const expected = crypto
      .createHmac('sha256', secret)
      .update(`${parts.ts}:${payload}`)
      .digest('hex');
    return timingSafeEqualHex(parts.h1, expected);
  }

  // Lemon Squeezy (X-Signature), Creem (creem-signature), Polar (webhook-signature / hmac hex)
  const cleanSig = signatureHeader.replace(/^sha256=/i, '').trim();
  const expected = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return timingSafeEqualHex(cleanSig, expected);
}

function mapStatus(type: UnifiedEventType): NormalizedBillingEvent['status'] {
  switch (type) {
    case 'subscription.activated':
    case 'subscription.renewed':
    case 'subscription.updated':
      return 'active';
    case 'subscription.past_due':
      return 'past_due';
    case 'subscription.canceled':
      return 'canceled';
    case 'order.paid':
      return 'paid';
    case 'order.refunded':
      return 'refunded';
    default:
      return 'unknown';
  }
}

export function normalizeWebhookEvent(
  provider: BillingProvider,
  payload: Record<string, any>
): NormalizedBillingEvent {
  if (provider === 'lemon_squeezy') {
    const rawName = String(payload?.meta?.event_name || 'unknown');
    const attrs = payload?.data?.attributes || {};
    const custom = payload?.meta?.custom_data || {};
    const map: Record<string, UnifiedEventType> = {
      subscription_created: 'subscription.activated',
      subscription_payment_success: 'subscription.renewed',
      subscription_updated: 'subscription.updated',
      subscription_payment_failed: 'subscription.past_due',
      subscription_cancelled: 'subscription.canceled',
      subscription_expired: 'subscription.canceled',
      order_created: 'order.paid',
      order_refunded: 'order.refunded'
    };
    const type = map[rawName] || 'unknown';
    const eventId = String(payload?.meta?.webhook_id || `${rawName}_${payload?.data?.id || Date.now()}`);
    return {
      idempotencyKey: `${provider}:${eventId}`,
      provider,
      eventId,
      type,
      occurredAt: String(attrs.updated_at || attrs.created_at || new Date().toISOString()),
      customerEmail: attrs.user_email || null,
      externalCustomerId: attrs.customer_id ? String(attrs.customer_id) : null,
      externalSubscriptionId: payload?.data?.id ? String(payload.data.id) : null,
      planCode: custom.plan_code || (attrs.variant_id ? String(attrs.variant_id) : null),
      amountCents: typeof attrs.total === 'number' ? attrs.total : null,
      currency: String(attrs.currency || 'USD').toUpperCase(),
      status: mapStatus(type),
      currentPeriodEnd: attrs.renews_at || attrs.ends_at || null,
      userId: custom.user_id ? String(custom.user_id) : null,
      rawEventName: rawName
    };
  }

  if (provider === 'creem') {
    const rawName = String(payload?.eventType || payload?.type || 'unknown');
    const obj = payload?.object || payload?.data || {};
    const meta = obj?.metadata || {};
    const map: Record<string, UnifiedEventType> = {
      'subscription.active': 'subscription.activated',
      'subscription.paid': 'subscription.renewed',
      'subscription.update': 'subscription.updated',
      'subscription.past_due': 'subscription.past_due',
      'subscription.canceled': 'subscription.canceled',
      'subscription.expired': 'subscription.canceled',
      'checkout.completed': 'order.paid',
      'refund.created': 'order.refunded'
    };
    const type = map[rawName] || 'unknown';
    const eventId = String(payload?.id || `${rawName}_${obj?.id || Date.now()}`);
    return {
      idempotencyKey: `${provider}:${eventId}`,
      provider,
      eventId,
      type,
      occurredAt: String(payload?.created_at || obj?.updated_at || new Date().toISOString()),
      customerEmail: obj?.customer?.email || obj?.customer_email || null,
      externalCustomerId: obj?.customer?.id ? String(obj.customer.id) : null,
      externalSubscriptionId: obj?.subscription?.id ? String(obj.subscription.id) : obj?.id ? String(obj.id) : null,
      planCode: meta.plan_code || obj?.product?.id || null,
      amountCents: typeof obj?.amount === 'number' ? obj.amount : null,
      currency: String(obj?.currency || 'USD').toUpperCase(),
      status: mapStatus(type),
      currentPeriodEnd: obj?.current_period_end_date || obj?.next_transaction_date || null,
      userId: meta.user_id ? String(meta.user_id) : null,
      rawEventName: rawName
    };
  }

  if (provider === 'paddle') {
    const rawName = String(payload?.event_type || 'unknown');
    const data = payload?.data || {};
    const custom = data?.custom_data || {};
    const map: Record<string, UnifiedEventType> = {
      'subscription.activated': 'subscription.activated',
      'subscription.created': 'subscription.activated',
      'transaction.completed': 'order.paid',
      'subscription.updated': 'subscription.updated',
      'subscription.past_due': 'subscription.past_due',
      'subscription.canceled': 'subscription.canceled',
      'adjustment.created': 'order.refunded'
    };
    const type = map[rawName] || 'unknown';
    const eventId = String(payload?.event_id || `${rawName}_${data?.id || Date.now()}`);
    const totalStr = data?.details?.totals?.total;
    return {
      idempotencyKey: `${provider}:${eventId}`,
      provider,
      eventId,
      type,
      occurredAt: String(payload?.occurred_at || new Date().toISOString()),
      customerEmail: data?.customer?.email || custom.email || null,
      externalCustomerId: data?.customer_id ? String(data.customer_id) : null,
      externalSubscriptionId: data?.subscription_id ? String(data.subscription_id) : data?.id ? String(data.id) : null,
      planCode: custom.plan_code || data?.items?.[0]?.price?.id || null,
      amountCents: totalStr !== undefined ? Number(totalStr) : null,
      currency: String(data?.currency_code || 'USD').toUpperCase(),
      status: mapStatus(type),
      currentPeriodEnd: data?.current_billing_period?.ends_at || null,
      userId: custom.user_id ? String(custom.user_id) : null,
      rawEventName: rawName
    };
  }

  // Polar.sh
  const rawName = String(payload?.type || 'unknown');
  const data = payload?.data || {};
  const meta = data?.metadata || {};
  const map: Record<string, UnifiedEventType> = {
    'subscription.active': 'subscription.activated',
    'subscription.created': 'subscription.activated',
    'subscription.updated': 'subscription.updated',
    'subscription.revoked': 'subscription.canceled',
    'subscription.canceled': 'subscription.canceled',
    'order.paid': 'order.paid',
    'order.refunded': 'order.refunded'
  };
  const type = map[rawName] || 'unknown';
  const eventId = String(payload?.id || `${rawName}_${data?.id || Date.now()}`);
  return {
    idempotencyKey: `${provider}:${eventId}`,
    provider,
    eventId,
    type,
    occurredAt: String(payload?.timestamp || data?.modified_at || new Date().toISOString()),
    customerEmail: data?.customer?.email || data?.user?.email || null,
    externalCustomerId: data?.customer_id ? String(data.customer_id) : null,
    externalSubscriptionId: data?.subscription_id ? String(data.subscription_id) : data?.id ? String(data.id) : null,
    planCode: meta.plan_code || data?.product_id || null,
    amountCents: typeof data?.amount === 'number' ? data.amount : null,
    currency: String(data?.currency || 'USD').toUpperCase(),
    status: mapStatus(type),
    currentPeriodEnd: data?.current_period_end || null,
    userId: meta.user_id ? String(meta.user_id) : null,
    rawEventName: rawName
  };
}
