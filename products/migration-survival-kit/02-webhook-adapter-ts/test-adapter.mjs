import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { verifyWebhookSignature, normalizeWebhookEvent } from './adapter.ts';

const secret = 'whsec_test_morswitch_2026';

// 1. Lemon Squeezy signature & normalization
const lsPayload = {
  meta: {
    event_name: 'subscription_created',
    webhook_id: 'ls_evt_001',
    custom_data: { user_id: 'usr_42', plan_code: 'pro_monthly' }
  },
  data: {
    id: 'sub_ls_99',
    attributes: {
      user_email: 'founder@acme.io',
      customer_id: 777,
      total: 2900,
      currency: 'USD',
      renews_at: '2027-01-13T00:00:00Z'
    }
  }
};
const lsRaw = JSON.stringify(lsPayload);
const lsSig = crypto.createHmac('sha256', secret).update(lsRaw).digest('hex');
assert.equal(verifyWebhookSignature('lemon_squeezy', lsRaw, lsSig, secret), true);
const lsNorm = normalizeWebhookEvent('lemon_squeezy', lsPayload);
assert.equal(lsNorm.type, 'subscription.activated');
assert.equal(lsNorm.userId, 'usr_42');
assert.equal(lsNorm.amountCents, 2900);

// 2. Creem signature & normalization
const creemPayload = {
  id: 'crm_evt_002',
  eventType: 'subscription.active',
  object: {
    id: 'sub_crm_101',
    amount: 2900,
    currency: 'usd',
    customer: { id: 'cus_crm_1', email: 'founder@acme.io' },
    metadata: { user_id: 'usr_42', plan_code: 'pro_monthly' },
    current_period_end_date: '2027-01-13T00:00:00Z'
  }
};
const creemRaw = JSON.stringify(creemPayload);
const creemSig = crypto.createHmac('sha256', secret).update(creemRaw).digest('hex');
assert.equal(verifyWebhookSignature('creem', creemRaw, creemSig, secret), true);
const creemNorm = normalizeWebhookEvent('creem', creemPayload);
assert.equal(creemNorm.type, 'subscription.activated');
assert.equal(creemNorm.planCode, 'pro_monthly');

// 3. Paddle ts;h1 signature & normalization
const paddlePayload = {
  event_id: 'evt_pad_003',
  event_type: 'subscription.canceled',
  occurred_at: '2026-12-13T10:00:00Z',
  data: {
    id: 'sub_pad_55',
    customer_id: 'ctm_pad_9',
    currency_code: 'USD',
    custom_data: { user_id: 'usr_42', plan_code: 'pro_monthly' }
  }
};
const paddleRaw = JSON.stringify(paddlePayload);
const ts = '1797156000';
const h1 = crypto.createHmac('sha256', secret).update(`${ts}:${paddleRaw}`).digest('hex');
assert.equal(verifyWebhookSignature('paddle', paddleRaw, `ts=${ts};h1=${h1}`, secret), true);
const paddleNorm = normalizeWebhookEvent('paddle', paddlePayload);
assert.equal(paddleNorm.type, 'subscription.canceled');
assert.equal(paddleNorm.status, 'canceled');

// 4. Polar.sh normalization
const polarNorm = normalizeWebhookEvent('polar', {
  id: 'pol_evt_004',
  type: 'order.paid',
  data: {
    id: 'ord_pol_88',
    amount: 4900,
    currency: 'usd',
    customer: { email: 'dev@oss.dev' },
    metadata: { user_id: 'usr_88', plan_code: 'team_monthly' }
  }
});
assert.equal(polarNorm.type, 'order.paid');
assert.equal(polarNorm.amountCents, 4900);

console.log('[OK] All 4 provider webhook verifications & normalizations passed.');
