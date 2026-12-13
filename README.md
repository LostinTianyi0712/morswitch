# MoRSwitch — 2026 SaaS Payment, MoR Fee & Lemon Squeezy Migration pSEO Engine

Companion niche site to **TokenMargin**, targeting high-value SaaS founders comparing Merchant of Record (MoR) fees, international surcharges, and global tax obligations.

## Generated Pages (`npm run pipeline`)
- `/` — Interactive 9-Provider SaaS Payment & MoR Take-Home Fee Calculator (CSV & Print PDF export)
- `/migrate-from-lemon-squeezy/` — 2026 Lemon Squeezy Sunset Migration Calculator, Decision Matrix & 4-Phase Checklist
- `/providers/<slug>/` — 9 deep-dive provider fee pages (Creem, Paddle, Polar.sh Pro/Starter, Dodo Payments, Stripe Global, FastSpring, Gumroad, Lemon Squeezy)
- `/compare/<a-vs-b>/` — 28 head-to-head comparison pages
- `/pricing/<slug>/` — 12 exact SaaS & digital product price-point pages ($9/mo to $299/mo)
- `/markets/<slug>/` — 8 global tax & payout guides (US Sales Tax, EU VAT, UK VAT, China Indie Exporter, India/SEA, Canada, Australia, Japan)
- `sitemap.xml`, `robots.txt`, `llms.txt`

## Commands
```bash
npm run pipeline   # Build all pages + generate distribution/launch-pack.md
npm run verify     # Verify zero broken internal links, valid JSON-LD & sitemap
npm run preview    # Local preview at http://127.0.0.1:4174
```
