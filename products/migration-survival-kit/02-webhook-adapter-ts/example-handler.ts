import { verifyWebhookSignature, normalizeWebhookEvent } from './adapter.ts';
import type { BillingProvider, NormalizedBillingEvent } from './types.ts';

/**
 * Drop-in Next.js App Router / Express / Cloudflare Workers style handler.
 * Prevents double-billing during Lemon Squeezy -> new MoR cutover.
 */
export async function handleUnifiedBillingWebhook(opts: {
  provider: BillingProvider;
  rawBody: string;
  signatureHeader: string | undefined;
  webhookSecret: string;
  hasProcessedEvent: (idempotencyKey: string) => Promise<boolean>;
  markEventProcessed: (event: NormalizedBillingEvent) => Promise<void>;
  upsertUserEntitlement: (event: NormalizedBillingEvent) => Promise<void>;
  cancelLegacyLemonSqueezySub?: (userId: string) => Promise<void>;
}) {
  const valid = verifyWebhookSignature(
    opts.provider,
    opts.rawBody,
    opts.signatureHeader,
    opts.webhookSecret
  );
  if (!valid) {
    return { status: 401, body: { error: 'Invalid webhook signature' } };
  }

  const parsed = JSON.parse(opts.rawBody);
  const event = normalizeWebhookEvent(opts.provider, parsed);

  // Idempotency guard: safe against provider retries
  if (await opts.hasProcessedEvent(event.idempotencyKey)) {
    return { status: 200, body: { ok: true, duplicate: true } };
  }

  await opts.upsertUserEntitlement(event);

  // Zero-double-billing cutover: once a user activates on the new MoR,
  // automatically cancel any legacy Lemon Squeezy subscription for that userId.
  if (
    opts.provider !== 'lemon_squeezy' &&
    event.type === 'subscription.activated' &&
    event.userId &&
    opts.cancelLegacyLemonSqueezySub
  ) {
    await opts.cancelLegacyLemonSqueezySub(event.userId);
  }

  await opts.markEventProcessed(event);
  return { status: 200, body: { ok: true, type: event.type, idempotencyKey: event.idempotencyKey } };
}
