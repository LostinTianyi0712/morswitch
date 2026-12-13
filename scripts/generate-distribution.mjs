import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'distribution');

function calcFee(p, { price, orders, intlShare, isSubscription }) {
  const gross = price * orders;
  const pct = p.basePercent + p.intlSurcharge * intlShare + (isSubscription ? p.subSurcharge : 0);
  return gross * pct + orders * p.fixedFee + (p.monthlyPlatformFee || 0);
}

async function main() {
  const [monetizationRaw, providersRaw] = await Promise.all([
    fs.readFile(path.join(ROOT, 'config', 'monetization.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'providers.json'), 'utf8')
  ]);
  const monetization = JSON.parse(monetizationRaw);
  const providers = JSON.parse(providersRaw);
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const updated = monetization.site.updatedDate;

  const bench = { price: 29, orders: 200, intlShare: 0.5, isSubscription: true }; // $5,800 MRR
  const byId = new Map(providers.map((p) => [p.id, p]));
  const lsFee = calcFee(byId.get('lemon-squeezy'), bench);
  const creemFee = calcFee(byId.get('creem'), bench);
  const paddleFee = calcFee(byId.get('paddle'), bench);
  const stripeFee = calcFee(byId.get('stripe-global'), bench);
  const annualCreemSave = Math.round((lsFee - creemFee) * 12);

  await fs.mkdir(OUT_DIR, { recursive: true });

  const launchPack = `# MoRSwitch Launch Distribution Pack (${updated})

> Replace \`${domain}\` with your live custom domain before publishing.

---

## 1. Hacker News (Show HN)

**Title:**
\`Show HN: MoRSwitch – True SaaS MoR & payment fee calculator (with international add-ons)\`

**Body:**
Hi HN,

With Lemon Squeezy winding down payment processing, I spent a weekend modeling real take-home fees across Creem, Paddle, Polar.sh, Dodo Payments, FastSpring, Gumroad, and Stripe Global (+ Billing + Tax).

Headline percentages are misleading because of stacked international card (+1.5%), subscription (+0.5%–0.7%), FX, and fixed per-transaction ($0.30–$0.50) fees. On a $5,800/mo SaaS ($29/mo × 200 subscribers, 50% international):
- Lemon Squeezy (legacy): ~$${Math.round(lsFee)}/mo
- Stripe Global + Billing + Tax: ~$${Math.round(stripeFee)}/mo (and you still file VAT/sales tax yourself)
- Paddle (MoR): ~$${Math.round(paddleFee)}/mo (all-in global tax)
- Creem (MoR): ~$${Math.round(creemFee)}/mo (~$${annualCreemSave}/yr saved vs Lemon Squeezy)

I built MoRSwitch (${domain}) as a fast, zero-signup calculator covering 9 providers, 28 head-to-head comparisons, 12 plan price points, and a Lemon Squeezy migration checklist (${domain}/migrate-from-lemon-squeezy/).

Feedback welcome — especially if any regional payout or dispute fees need updating!

---

## 2. Reddit (r/SaaS & r/microsaas & r/IndieHackers)

**Title:**
\`With Lemon Squeezy sunsetting, I built a true fee calculator comparing Creem vs Paddle vs Polar vs Dodo vs Stripe (including hidden +1.5% intl fees)\`

**Body:**
If you're migrating off Lemon Squeezy—or launching a new global SaaS—don't compare headline percentages.

Two traps catch almost every founder:
1. **International buyer mix changes the winner:** Polar Pro (3.8%+$0.40 + $20/mo) and Dodo (4%+$0.40) add +1.5% on international cards, whereas Creem (3.9%+$0.40) and Paddle (5%+$0.50) charge 0% intl surcharge.
2. **Stripe's 2.9%+$0.30 isn't really 2.9% for global SaaS:** Once you add +1.5% intl cards, +1% FX, +0.7% Stripe Billing, and +0.5% Stripe Tax, effective drag hits ~5.5%–6.0%—and you still hold legal liability for EU/UK €0-threshold VAT.

On a $29/mo × 200-user SaaS (50% international), switching from Lemon Squeezy to Creem saves roughly **$${annualCreemSave}/year** while keeping full MoR global tax compliance.

Free interactive calculator + CSV/PDF export + migration checklist here:
${domain}/migrate-from-lemon-squeezy/

---

## 3. X (Twitter) Thread

**Tweet 1:**
Lemon Squeezy is sunsetting payment processing.

Before you panic-migrate to Stripe or another MoR, watch out for hidden +1.5% international card & +0.5% subscription add-ons.

I modeled real take-home pay across 9 SaaS payment providers on a $5.8K/mo SaaS (50% intl). The gap is $${annualCreemSave}+/year 🧵👇

**Tweet 2:**
On $29/mo × 200 subscribers (50% international):
- Creem (MoR): ~$${Math.round(creemFee)}/mo (0% intl fee)
- Paddle (MoR): ~$${Math.round(paddleFee)}/mo (0% intl fee, enterprise B2B)
- Stripe Global + Billing + Tax: ~$${Math.round(stripeFee)}/mo (DIY tax!)
- Lemon Squeezy (legacy): ~$${Math.round(lsFee)}/mo

**Tweet 3:**
Also remember: EU & UK digital B2C VAT has a **€0 / £0 threshold** for non-EU sellers. Using Stripe without an MoR means YOU own multi-country VAT registration.

Test your exact price, order volume & international buyer % here (free CSV + PDF audit):
${domain}

---

## 4. 中文出海独立开发社区（V2EX / 即刻 / 小红书 / 独立开发者群）

**标题：**
\`Lemon Squeezy 要关停了！实测 9 家出海 SaaS 收款真实费率：Creem / Paddle / Polar / Dodo / Stripe 一年差几千刀\`

**正文：**
做 AI 出海工具和微 SaaS 的朋友最近都在找 Lemon Squeezy 替代品。千万别只看官网首页写的“2.9%”或“3.8%”，算上**国际卡加收（+1.5%）、订阅加收（+0.5%）、Stripe Billing/Tax 以及全球税务责任**，真实到手差得非常大！

以月收 \$5,800（\$29/月 × 200 订阅，50% 国际买家）为例实算：
- **Creem (MoR)**：月扣约 \$${Math.round(creemFee)}（3.9%+\$0.40，**0% 国际卡加收**，比 LS 一年省约 \$${annualCreemSave}）
- **Paddle (MoR)**：月扣约 \$${Math.round(paddleFee)}（5%+\$0.50 一口价，B2B 发票最稳）
- **Stripe 国际+Billing+Tax**：月扣约 \$${Math.round(stripeFee)}（**且不含全球税务兜底**，欧盟/英国 B2C 是 €0 起征点！）
- **Polar.sh / Dodo**：美国本土卡便宜，但国际卡都要额外 +1.5%，海外占比高时要算清楚。

我做了个免费出海收款实算工具（含 9 平台动态排名 + 国际买家占比滑块 + Lemon Squeezy 无痛迁移清单 + 一键导出 CSV/PDF）：
${domain}
`;

  await fs.writeFile(path.join(OUT_DIR, 'launch-pack.md'), launchPack, 'utf8');
  console.log('[distribute] Generated morswitch/distribution/launch-pack.md');
}

main().catch((err) => {
  console.error('[distribute] Failed:', err);
  process.exit(1);
});
