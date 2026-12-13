# Zero-Downtime SaaS Payment Migration Playbook
**Lemon Squeezy -> Creem / Paddle / Polar.sh**

---

## Pre-Flight Audit (Day 0 — 2 Hours)

Before touching checkout code, export and verify these four artifacts from your Lemon Squeezy dashboard:

1. **Active Subscriptions CSV**: `customer_email`, `subscription_id`, `variant_id`, `status`, `renews_at`, `currency`, `unit_price`, `country`.
2. **Historical Tax & Remittance Statements**: Download every monthly VAT/Sales Tax remittance PDF and payout statement for accounting retention (keep 7 years).
3. **MRR & Geography Split**: Calculate your % of non-US buyers and average order value (AOV) to lock in your target provider:
   - **Creem (`3.9% + $0.40`, 0% intl)**: Best flat rate for global indie SaaS & AI apps with high non-US share.
   - **Paddle (`5.0% + $0.50`, 0% intl)**: Best for B2B SaaS ($49+/mo) needing enterprise VAT invoices, Retain dunning, and procurement credibility.
   - **Polar.sh Pro (`3.8% + $0.40 + $20/mo`, +1.5% intl)**: Best for developer tools & open-source products with mostly US buyers past $2K MRR.
   - **Dodo Payments (`4.0% + $0.40`, +1.5% intl, +0.5% sub)**: Best fast-onboarding MoR for founders in India / SEA / emerging markets.
4. **Database Schema Readiness**: Ensure your `subscriptions` table stores `provider` (`'lemon_squeezy' | 'creem' | 'paddle' | 'polar'`) and `external_subscription_id` as a composite unique key `(provider, external_subscription_id)`. Never assume subscription IDs are globally unique across providers.

---

## Phase 1: Dual-Provider Schema & New Signup Cutover (Days 1–3)

**Goal**: Stop creating *new* subscribers on Lemon Squeezy while keeping existing renewals 100% uninterrupted.

1. **Create Matching Products & Prices** on your new MoR (keep exact plan slugs in metadata, e.g. `plan_code: "pro_monthly"`).
2. **Deploy the Dual Webhook Router** (see `02-webhook-adapter-ts/`):
   - Keep `/api/webhooks/lemon-squeezy` live.
   - Add `/api/webhooks/creem` (or `/paddle`, `/polar`).
   - Route both into the **same idempotent entitlement handler** keyed by `(provider, eventId)`.
3. **Flip Pricing Page CTAs** to the new MoR checkout for new signups only.
4. **Verify 5 End-to-End Test Cases** in Sandbox/Test Mode:
   - New subscription checkout -> user entitlement unlocked within 5 seconds
   - Plan upgrade / downgrade -> proration and tier updated
   - Failed payment (`past_due`) -> grace period banner shown, access not immediately revoked
   - Cancellation -> `cancel_at_period_end = true`, access kept until `current_period_end`
   - Full refund / chargeback -> entitlement revoked cleanly + audit log written

---

## Phase 2: Migrate Existing Subscribers Without Churn Shock (Days 4–21)

Payment card tokens generally cannot be moved directly between independent Merchants of Record because the MoR (not your company) is the legal merchant on file. Choose the migration path that fits your subscriber count:

### Path A: Under 500 Active Subscribers — "1-Click Loyalty Switch" (Highest Retention)
Instead of forcing users to churn on shutdown day, run a 3-email campaign starting 30 days before your target cutover date:

- **Offer**: Give migrating customers **1 free bonus month** (or a 20% lifetime price lock) when they re-subscribe via a pre-filled checkout link on the new MoR.
- **Automation**: As soon as the new MoR fires `subscription.activated` for `user_id`, your backend automatically calls the Lemon Squeezy API to cancel the legacy subscription immediately (`cancel_at_period_end: false` or prorated refund) so the customer is **never double-billed**.

### Path B: 500+ Active Subscribers — "In-App Renewal Banner + Staggered Wave"
- Batch customers by renewal date (migrate users renewing in 10–20 days first so you can monitor conversion rate and fix UX friction).
- Show a non-blocking in-app banner only to users whose `subscription.provider === 'lemon_squeezy'`:
  > *"We're upgrading our global billing provider for faster VAT invoices. Click here to switch your card in 30 seconds and claim 30 days free — zero interruption to your workspace."*

### Copy-Paste Customer Migration Email (Email #1 — Day 0)

> **Subject**: Quick action needed (+ 1 free month on us): Updating our billing system
>
> Hi {{first_name}},
>
> Our legacy payment processor (Lemon Squeezy) is winding down its payment processing, so we are moving {{product_name}} billing to {{new_provider}} (which continues to handle automatic VAT/Sales Tax receipts in your currency).
>
> To make the switch effortless, we've applied a **100% free 30-day loyalty credit** to your migration link:
>
> **[Switch Billing & Claim 30 Days Free -> {{personalized_checkout_url}}]**
>
> - Takes under 30 seconds
> - Your existing price (**{{plan_price}}**) is locked in
> - Your old subscription is canceled automatically the moment you complete the switch (you will never be double-charged)
>
> If you have any questions or need an updated B2B VAT invoice, just reply directly to this email.
>
> Best,
> {{founder_name}}

---

## Phase 3: Double-Billing Guard & Reconciliation (Days 22–28)

Run this daily SQL/script sanity check during the overlap window:

1. **Duplicate Active Check**: Flag any `user_id` with >1 `status = 'active'` subscription across providers. Immediately cancel the legacy Lemon Squeezy subscription via API and issue a refund if a renewal overlapped within 24 hours.
2. **Webhook Dead-Letter Replay**: Confirm zero unhandled HTTP 4xx/5xx deliveries in both provider dashboards.
3. **Payout & FX Check**: Verify your first live payout from the new MoR arrives in your Wise / Airwallex / Mercury account with expected net settlement.

---

## Phase 4: Clean Decommission & Tax Archive (Day 30+)

- [ ] Export final Lemon Squeezy customer, order, refund, and payout CSVs
- [ ] Download final VAT/Sales Tax remittance certificates for every quarter
- [ ] Keep the legacy webhook endpoint returning `200 OK` (logging-only) for 60 days after the last renewal to catch late chargeback or refund webhooks
- [ ] Update your Privacy Policy, Terms of Service, and Billing FAQ to reflect the new Merchant of Record entity name
- [ ] Remove legacy SDK keys from production secrets once the final payout clears
