export type BillingProvider = 'lemon_squeezy' | 'creem' | 'paddle' | 'polar';

export type UnifiedEventType =
  | 'subscription.activated'
  | 'subscription.renewed'
  | 'subscription.updated'
  | 'subscription.past_due'
  | 'subscription.canceled'
  | 'order.paid'
  | 'order.refunded'
  | 'unknown';

export interface NormalizedBillingEvent {
  /** Idempotency key: store (provider + ':' + eventId) as UNIQUE in DB */
  idempotencyKey: string;
  provider: BillingProvider;
  eventId: string;
  type: UnifiedEventType;
  occurredAt: string;
  customerEmail: string | null;
  externalCustomerId: string | null;
  externalSubscriptionId: string | null;
  planCode: string | null;
  amountCents: number | null;
  currency: string;
  status: 'active' | 'past_due' | 'canceled' | 'paid' | 'refunded' | 'unknown';
  currentPeriodEnd: string | null;
  /** Custom metadata passed during checkout (e.g. your internal userId) */
  userId: string | null;
  rawEventName: string;
}
