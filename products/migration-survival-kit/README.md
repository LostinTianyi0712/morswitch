# Global SaaS Payment Migration & Tax Survival Kit ($29 Edition)

Welcome to the **MoRSwitch Migration Survival Kit**. Everything in this package is built to help indie hackers, bootstrapped SaaS founders, and engineering teams move off Lemon Squeezy (or Gumroad / DIY Stripe) to **Creem, Paddle, or Polar.sh** with zero billing downtime and clean tax records.

## Package Contents

1. **`01-zero-downtime-migration-playbook.md`**
   - Complete 4-phase runbook (Freeze -> Dual-Write -> Cutover -> Tax Archive)
   - Copy-paste customer migration & loyalty-credit email templates
   - Reconciliation checklist and rollback rules
2. **`02-webhook-adapter-ts/`**
   - Production-ready TypeScript / ESM unified billing webhook adapter (`adapter.ts`, `types.ts`, `example-handler.ts`, `test-adapter.mjs`)
   - Normalizes **Lemon Squeezy, Creem, Paddle, and Polar.sh** events into a single provider-agnostic `NormalizedBillingEvent` schema with HMAC signature verification helpers
3. **`03-global-45-country-tax-thresholds.csv`**
   - 45-country digital services VAT / GST / Sales Tax reference table (standard rate, remote registration threshold, B2B reverse-charge rule, filing frequency, MoR coverage)
   - Open directly in Excel, Google Sheets, or Notion
4. **`04-executive-fee-audit-template.html`**
   - Standalone white-label A4 Executive Fee Audit & Migration Business Case report
   - Open in any browser, fill in your company/MRR numbers, and click **Print / Save as PDF**

## Quick Verification (Node.js 20+)

Run the built-in webhook adapter test suite to verify event normalization across all 4 providers:

```bash
node --experimental-strip-types 02-webhook-adapter-ts/test-adapter.mjs
```

> **Disclaimer**: Tax thresholds and platform fees change periodically. This kit is an engineering and operational reference—confirm final registration obligations with a qualified tax professional for your entity jurisdiction.
