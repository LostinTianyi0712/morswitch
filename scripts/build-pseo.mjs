import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CSS_CONTENT, CLIENT_JS_CONTENT } from './assets-template.mjs';
import { I18N_JS_CONTENT, LANG_OPTIONS_HTML } from './i18n-bundle.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtUSD(n) {
  if (!Number.isFinite(n)) return '$0';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1000) return sign + '$' + abs.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return sign + '$' + abs.toFixed(2);
}

function calcFee(p, { price, orders, intlShare, isSubscription }) {
  const gross = price * orders;
  const pct = p.basePercent + p.intlSurcharge * intlShare + (isSubscription ? p.subSurcharge : 0);
  const totalFee = gross * pct + orders * p.fixedFee + (p.monthlyPlatformFee || 0);
  const net = Math.max(0, gross - totalFee);
  const effRate = gross > 0 ? (totalFee / gross) * 100 : 0;
  return { gross, totalFee, net, effRate };
}

function renderSponsor(monetization) {
  const sp = monetization.sponsorSlot;
  if (!sp?.enabled) return '';
  return `
  <div class="sponsor-banner">
    <div>
      <div class="sp-tag">${esc(sp.badge)}</div>
      <div class="sp-title">${esc(sp.title)}</div>
      <div class="sp-desc">${esc(sp.description)}</div>
    </div>
    <a class="btn btn-light" href="${esc(sp.ctaUrl)}" data-track="sponsor-banner" rel="noopener sponsored">${esc(sp.ctaText)}</a>
  </div>`;
}

function renderSisterBanner(monetization) {
  const s = monetization.sisterSite;
  if (!s?.url) return '';
  return `
  <div class="sister-banner">
    <div>
      <span class="badge badge-blue" data-i18n="sister.tag">SISTER TOOL · AI API MARGINS</span>
      <div style="font-weight:700;margin-top:4px" data-i18n="sister.title">${esc(s.name)} — AI Agent API Cost &amp; SaaS Gross Margin Calculator</div>
      <div style="font-size:0.86rem;color:var(--text-muted)">${esc(s.tagline)}</div>
    </div>
    <a class="btn btn-primary" href="${esc(s.url)}" data-track="sister-tokenmargin" data-i18n="sister.btn" target="_blank" rel="noopener">Open ${esc(s.name)} &rarr;</a>
  </div>`;
}

function renderNewsletter(monetization) {
  const nl = monetization.newsletter;
  if (!nl?.enabled) return '';
  return `
  <section class="newsletter-box">
    <div>
      <span class="badge badge-green" style="margin-bottom:8px" data-i18n="nl.tag">FOUNDER TAX &amp; FEE BRIEF</span>
      <h2 data-i18n="nl.title">${esc(nl.title)}</h2>
      <p data-i18n="nl.desc">${esc(nl.description)}</p>
    </div>
    <form class="newsletter-form" action="${esc(nl.formAction || '')}" method="POST">
      <input type="email" name="email" required placeholder="${esc(nl.placeholder)}" aria-label="Email address" />
      <button type="submit" class="btn btn-primary" data-i18n="nl.btn">${esc(nl.buttonText)}</button>
      <div class="newsletter-msg" aria-live="polite"></div>
    </form>
  </section>`;
}

function renderAffiliates(monetization, title = 'Recommended MoR & Global Payout Stack') {
  return `
  <section class="section">
    <div class="section-head">
      <h2 data-i18n="aff.title">${esc(title)}</h2>
      <p data-i18n="aff.sub">Cut both checkout fees and cross-border FX wire losses — partner links keep MoRSwitch free.</p>
    </div>
    <div class="grid-4">
      ${monetization.affiliates
        .map(
          (a) => `
        <div class="aff-card">
          <div>
            <span class="badge badge-green">${esc(a.badge)}</span>
            <h3>${esc(a.name)}</h3>
            <p>${esc(a.description)}</p>
          </div>
          <a class="btn btn-outline" href="${esc(a.url)}" data-track="aff-${esc(a.id)}" target="_blank" rel="noopener sponsored">${esc(a.ctaText)} &rarr;</a>
        </div>`
        )
        .join('')}
    </div>
  </section>`;
}

function renderCalculator({ defaultPrice = 29, defaultOrders = 120, defaultIntl = 50, defaultSub = true, defaultCurrent = 'lemon-squeezy' }) {
  return `
  <div id="ms-calc" data-default-current="${esc(defaultCurrent)}" class="calc-layout">
    <div class="card no-print">
      <h3 style="margin:0 0 14px" data-i18n="calc.title">Your SaaS Billing Profile</h3>
      <div class="field-row">
        <div class="field">
          <label for="ms-price" data-i18n="calc.price">Price per Sale ($)</label>
          <input id="ms-price" type="number" min="1" value="${defaultPrice}" />
        </div>
        <div class="field">
          <label for="ms-orders" data-i18n="calc.orders">Monthly Orders</label>
          <input id="ms-orders" type="number" min="1" value="${defaultOrders}" />
        </div>
      </div>
      <div class="field">
        <label for="ms-intl"><span data-i18n="calc.intl">International Buyers %</span><span id="ms-intl-val" class="mono">${defaultIntl}%</span></label>
        <input id="ms-intl" type="range" min="0" max="100" step="5" value="${defaultIntl}" />
      </div>
      <div class="toggle-row">
        <div><strong data-i18n="calc.subTitle">Recurring Subscriptions</strong><div style="font-size:0.75rem;color:var(--text-soft)" data-i18n="calc.subSub">Triggers +0.5%–1.2% add-ons on some providers</div></div>
        <input id="ms-sub" type="checkbox" ${defaultSub ? 'checked' : ''} style="width:18px;height:18px" />
      </div>
      <div class="toggle-row">
        <div><strong data-i18n="calc.morTitle">Require MoR Global Tax</strong><div style="font-size:0.75rem;color:var(--text-soft)" data-i18n="calc.morSub">Exclude DIY Stripe where you file VAT/Sales Tax</div></div>
        <input id="ms-mor-only" type="checkbox" checked style="width:18px;height:18px" />
      </div>
      <div class="field">
        <label for="ms-current" data-i18n="calc.current">Compare Savings Against Current Provider</label>
        <select id="ms-current"></select>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button type="button" id="ms-btn-share" class="btn btn-primary" data-i18n="btn.share">Copy Share Link</button>
        <button type="button" id="ms-btn-csv" class="btn btn-outline" data-i18n="btn.csv">Export CSV Audit</button>
        <button type="button" id="ms-btn-print" class="btn btn-dark" data-i18n="btn.print">Print PDF Report</button>
      </div>
    </div>

    <div>
      <div class="kpi-grid">
        <div class="kpi">
          <div class="kpi-label" data-i18n="kpi.gross">Monthly Gross Volume</div>
          <div class="kpi-value mono" id="ms-kpi-gross">$0</div>
          <div class="kpi-sub" data-i18n="kpi.grossSub">Before payment &amp; MoR fees</div>
        </div>
        <div class="kpi">
          <div class="kpi-label" data-i18n="kpi.winner">Lowest-Fee Winner</div>
          <div class="kpi-value" id="ms-kpi-winner" style="color:var(--accent-dark)">—</div>
          <div class="kpi-sub" id="ms-kpi-winner-sub">—</div>
        </div>
        <div class="kpi">
          <div class="kpi-label" data-i18n="kpi.save">Annual Fee Savings</div>
          <div class="kpi-value mono" id="ms-kpi-save" style="color:var(--accent-dark)">$0/yr</div>
          <div class="kpi-sub" id="ms-kpi-save-sub">—</div>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th data-i18n="th.prov">Provider</th>
              <th data-i18n="th.eff">Effective Fee</th>
              <th data-i18n="th.fees">Monthly Fees</th>
              <th data-i18n="th.net">Monthly Net Take-Home</th>
              <th data-i18n="th.tax">Global Tax</th>
            </tr>
          </thead>
          <tbody id="ms-rank-tbody"></tbody>
        </table>
      </div>
      <div class="disclosure-bar" data-i18n="calc.note">
        <strong>Objective Comparison Note:</strong> Table ranks strictly by published transaction + recurring + international card math. Always factor in payout wire/FX fees (e.g. Creem transfer fees vs Paddle ACH/SEPA thresholds) and B2B enterprise VAT invoicing maturity before choosing.
      </div>
    </div>
  </div>`;
}

function renderLayout({ title, description, canonicalPath, bodyHtml, monetization, jsonLd = [] }) {
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const canonical = `${domain}${canonicalPath}`;
  const updated = monetization.site.updatedDate;
  const ldScripts = jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${esc(canonical)}" />
  <link rel="stylesheet" href="/assets/style.css" />
  ${monetization.ads?.enabled && monetization.ads?.adsenseClientId && !monetization.ads.adsenseClientId.includes('XXXX') ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(monetization.ads.adsenseClientId)}" crossorigin="anonymous"></script>` : ''}
  ${ldScripts}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark">MS</span>
        <span>${esc(monetization.site.name)}</span>
      </a>
      <nav class="nav-links">
        <a href="/#calculator" data-i18n="nav.calc">Fee Calculator</a>
        <a href="/migrate-from-lemon-squeezy/" data-i18n="nav.migrate">Lemon Squeezy Migration</a>
        <a href="/#comparisons" data-i18n="nav.compare">Comparisons</a>
        <a href="/#pricing" data-i18n="nav.pricing">By Plan Price</a>
        <a href="/#markets" data-i18n="nav.markets">Global Tax</a>
      </nav>
      <div class="header-right">
        <select id="lang-switch" class="lang-switch" aria-label="Language">
          ${LANG_OPTIONS_HTML}
        </select>
        <span class="badge badge-green">Updated ${esc(updated)}</span>
      </div>
    </div>
  </header>

  <main class="container">${bodyHtml}</main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div style="max-width:740px">
        <strong>${esc(monetization.site.name)}</strong> — ${esc(monetization.site.tagline)}
        <div style="margin-top:4px">Rates verified as of ${esc(updated)}. Informational estimates; consult a tax advisor for local nexus obligations.</div>
        ${monetization.disclosure?.affiliateNotice ? `<div style="margin-top:6px;font-size:0.78rem;color:var(--text-soft)">${esc(monetization.disclosure.affiliateNotice)}</div>` : ''}
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">
        <a href="/migrate-from-lemon-squeezy/" data-i18n="nav.migrate">Lemon Squeezy Migration</a>
        <a href="/legal/#terms" data-i18n="footer.terms">Terms</a>
        <a href="/legal/#privacy" data-i18n="footer.privacy">Privacy</a>
        <a href="/legal/#disclosure" data-i18n="footer.disclosure">Disclosure</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </footer>

  <script src="/assets/i18n.js" defer></script>
  <script src="/assets/app.js" defer></script>
  ${monetization.analytics?.cloudflareBeaconToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: monetization.analytics.cloudflareBeaconToken })}'></script>` : ''}
</body>
</html>`;
}

async function writePage(relPath, html) {
  const full = path.join(DIST, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, html, 'utf8');
}

async function main() {
  const [monetizationRaw, providersRaw, pricesRaw, marketsRaw] = await Promise.all([
    fs.readFile(path.join(ROOT, 'config', 'monetization.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'providers.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'price-points.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'markets.json'), 'utf8')
  ]);

  const monetization = JSON.parse(monetizationRaw);
  const providers = JSON.parse(providersRaw);
  const pricePoints = JSON.parse(pricesRaw);
  const markets = JSON.parse(marketsRaw);
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const updated = monetization.site.updatedDate;

  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(path.join(DIST, 'assets'), { recursive: true });
  await fs.mkdir(path.join(DIST, 'data'), { recursive: true });

  await fs.writeFile(path.join(DIST, 'assets', 'style.css'), CSS_CONTENT, 'utf8');
  await fs.writeFile(path.join(DIST, 'assets', 'i18n.js'), I18N_JS_CONTENT, 'utf8');
  await fs.writeFile(path.join(DIST, 'assets', 'app.js'), CLIENT_JS_CONTENT, 'utf8');
  await fs.writeFile(
    path.join(DIST, 'data', 'providers-client.json'),
    JSON.stringify({ updated, providers, pricePoints, markets }),
    'utf8'
  );

  // Build comparison pairs (all 28 pairs among the 8 key providers including Lemon Squeezy benchmark)
  const pairPool = providers.filter((p) => p.id !== 'polar-starter');
  const pairs = [];
  for (let i = 0; i < pairPool.length; i++) {
    for (let j = i + 1; j < pairPool.length; j++) {
      pairs.push({
        a: pairPool[i],
        b: pairPool[j],
        slug: `${pairPool[i].slug}-vs-${pairPool[j].slug}`
      });
    }
  }

  const sitemapUrls = [];
  const llmsLines = [
    `# ${monetization.site.name}`,
    `> ${monetization.site.tagline}`,
    `> Verified 2026 fee schedules across ${providers.length} Merchant of Record & SaaS payment platforms (updated ${updated}).`,
    '',
    '## Core Calculators & Guides',
    `- [SaaS Payment & MoR Take-Home Fee Calculator](${domain}/)`,
    `- [2026 Lemon Squeezy Sunset Migration Guide & Savings Calculator](${domain}/migrate-from-lemon-squeezy/)`,
    ''
  ];

  // 1. Home Page
  const homeBody = `
    <section class="hero" id="calculator">
      <div class="alert-banner">
        <div data-i18n="alert.ls"><strong>2026 Alert — Lemon Squeezy Payment Processing Sunset:</strong> Compare true replacement fees across Creem, Paddle, Polar.sh, Dodo Payments &amp; Stripe before migrating active subscriptions.</div>
        <a class="btn btn-dark" href="/migrate-from-lemon-squeezy/" data-i18n="alert.btn">Migration Guide &rarr;</a>
      </div>
      <div class="hero-meta">
        <span class="badge badge-green">${providers.length} Platforms Modeled</span>
        <span class="badge badge-blue">Includes Hidden +1.5% Intl &amp; +0.5% Sub Add-Ons</span>
        <span class="badge badge-amber">Global VAT / Sales Tax Comparison</span>
      </div>
      <h1 data-i18n="hero.title">True SaaS Payment &amp; Merchant of Record (MoR) Fee Calculator</h1>
      <p class="lead" data-i18n="hero.lead">
        Headline rates lie. Stripe's 2.9%+$0.30 quietly climbs past 5.6% with international cards, Billing, and Tax—while some MoRs stack +1.5% international surcharges. Simulate your real take-home profit across 9 providers instantly.
      </p>
      ${renderSponsor(monetization)}
      ${renderCalculator({ defaultPrice: 29, defaultOrders: 150, defaultIntl: 50, defaultSub: true, defaultCurrent: 'lemon-squeezy' })}
    </section>

    ${renderAffiliates(monetization)}

    <section class="section" id="comparisons">
      <div class="section-head">
        <h2 data-i18n="cmp.title">Head-to-Head SaaS Payment &amp; MoR Comparisons (${pairs.length} Matchups)</h2>
        <p data-i18n="cmp.sub">Exact take-home fee deltas, international surcharges, and global tax liability side-by-side.</p>
      </div>
      <div class="link-grid">
        ${pairs
          .map(
            (p) => `
          <a class="link-tile" href="/compare/${esc(p.slug)}/">
            <div class="tile-title">${esc(p.a.name)} vs ${esc(p.b.name)}</div>
            <div class="tile-meta">${esc(p.a.headline)} vs ${esc(p.b.headline)}</div>
          </a>`
          )
          .join('')}
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="section-head">
        <h2 data-i18n="prc.title">Fee Breakdown by Exact SaaS Plan Price</h2>
        <p data-i18n="prc.sub">Fixed $0.30–$0.50 fees hurt $9 plans far more than $199 plans. Inspect your exact price point.</p>
      </div>
      <div class="link-grid">
        ${pricePoints
          .map(
            (pt) => `
          <a class="link-tile" href="/pricing/${esc(pt.slug)}/">
            <div class="tile-title">${esc(pt.label)} Fee Comparison</div>
            <div class="tile-meta">${pt.isSubscription ? 'Recurring Subscription' : 'One-Time Purchase'} · ${pt.orders} orders/mo benchmark</div>
          </a>`
          )
          .join('')}
      </div>
    </section>

    <section class="section" id="markets">
      <div class="section-head">
        <h2 data-i18n="mkt.title">Global SaaS Tax &amp; Cross-Border Payout Guides</h2>
        <p data-i18n="mkt.sub">Economic nexus thresholds, €0 EU/UK VAT traps, and best MoR rails by founder geography.</p>
      </div>
      <div class="link-grid">
        ${markets
          .map(
            (m) => `
          <a class="link-tile" href="/markets/${esc(m.slug)}/">
            <div class="tile-title">${esc(m.shortTitle)}</div>
            <div class="tile-meta">${esc(m.taxRate)}</div>
          </a>`
          )
          .join('')}
      </div>
    </section>

    ${renderSisterBanner(monetization)}
    ${renderNewsletter(monetization)}
  `;

  await writePage(
    'index.html',
    renderLayout({
      title: `SaaS Payment & MoR Fee Calculator (Creem vs Paddle vs Polar vs Dodo vs Stripe) | ${monetization.site.name}`,
      description: `Compare real effective fees including international surcharges, subscription add-ons, and global tax handling across Creem, Paddle, Polar.sh, Dodo Payments, Stripe, and Lemon Squeezy.`,
      canonicalPath: '/',
      bodyHtml: homeBody,
      monetization,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: monetization.site.name,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          description: monetization.site.tagline
        }
      ]
    })
  );
  sitemapUrls.push({ loc: `${domain}/`, priority: '1.0' });

  // 2. Flagship Migration Hub: /migrate-from-lemon-squeezy/
  const kit = monetization.migrationKit;
  const bench = { price: 29, orders: 200, intlShare: 0.5, isSubscription: true };
  const lsBench = calcFee(providers.find((p) => p.id === 'lemon-squeezy'), bench);
  const altRows = providers
    .filter((p) => p.status === 'active')
    .map((p) => ({ p, r: calcFee(p, bench) }))
    .sort((x, y) => x.r.totalFee - y.r.totalFee)
    .map(
      ({ p, r }) => `
      <tr>
        <td><a href="/providers/${esc(p.slug)}/"><strong>${esc(p.name)}</strong></a></td>
        <td class="mono">${r.effRate.toFixed(2)}%</td>
        <td class="mono">${fmtUSD(r.totalFee)}/mo</td>
        <td class="mono" style="color:${lsBench.totalFee - r.totalFee >= 0 ? 'var(--accent-dark)' : 'var(--red)'};font-weight:700">${lsBench.totalFee - r.totalFee >= 0 ? `Save ${fmtUSD((lsBench.totalFee - r.totalFee) * 12)}/yr` : `Costs ${fmtUSD((r.totalFee - lsBench.totalFee) * 12)}/yr more`}</td>
        <td>${p.handlesGlobalTax ? '<span class="badge badge-green">Yes (MoR)</span>' : '<span class="badge badge-red">No (DIY Tax)</span>'}</td>
      </tr>`
    )
    .join('');

  const migrateBody = `
    <section class="hero">
      <div class="breadcrumb"><a href="/">Home</a> / Lemon Squeezy Migration Guide (2026)</div>
      <div class="hero-meta">
        <span class="badge badge-red">Lemon Squeezy Sunset Action Guide</span>
        <span class="badge badge-green">Zero-Downtime Playbook</span>
      </div>
      <h1 data-i18n="mig.title">Best Lemon Squeezy Alternatives &amp; Migration Savings Calculator (2026)</h1>
      <p class="lead" data-i18n="mig.lead">
        With Lemon Squeezy winding down payment processing, migrating is also an opportunity to cut your effective payment drag from ~7.5% down to 4.5%–5.5%. Calculate your exact annual savings and follow the 4-step migration checklist below.
      </p>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Interactive Migration Savings Calculator (Baseline: Lemon Squeezy)</h2>
        <p>Enter your current plan price, monthly subscribers, and international buyer share.</p>
      </div>
      ${renderCalculator({ defaultPrice: 29, defaultOrders: 200, defaultIntl: 50, defaultSub: true, defaultCurrent: 'lemon-squeezy' })}
    </section>

    <section class="section">
      <div class="section-head">
        <h2>$5,800/mo SaaS Benchmark ($29/mo × 200 Users · 50% Intl): Savings vs Lemon Squeezy</h2>
        <p>Lemon Squeezy effective fee on this benchmark: <strong class="mono">${lsBench.effRate.toFixed(2)}% (${fmtUSD(lsBench.totalFee)}/mo)</strong>.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Replacement Provider</th><th>Effective Fee</th><th>Monthly Fees</th><th>Annual Delta vs LS</th><th>Global Tax</th></tr>
          </thead>
          <tbody>${altRows}</tbody>
        </table>
      </div>
    </section>

    <section class="section grid-2">
      <div class="card">
        <h2 style="margin-top:0">Quick Decision Matrix: Which Replacement Fits You?</h2>
        <ul style="padding-left:18px;color:var(--text-muted);margin:0">
          <li style="margin-bottom:10px"><strong>Pick <a href="/providers/creem/">Creem</a></strong> if you want the <strong>lowest flat MoR rate (3.9%+$0.40)</strong> with 0% international card surcharge and $0 monthly fee.</li>
          <li style="margin-bottom:10px"><strong>Pick <a href="/providers/paddle/">Paddle</a></strong> if you sell <strong>B2B SaaS ($49+/mo)</strong> and need rock-solid VAT invoicing, Retain dunning, and enterprise trust.</li>
          <li style="margin-bottom:10px"><strong>Pick <a href="/providers/polar-pro/">Polar.sh Pro</a></strong> if you run an <strong>open-source or US-heavy developer tool</strong> past $2K MRR and love GitHub-native workflows.</li>
          <li style="margin-bottom:10px"><strong>Pick <a href="/providers/dodo-payments/">Dodo Payments</a></strong> if you are a founder in <strong>India / SEA / emerging markets</strong> wanting fast MoR onboarding.</li>
          <li><strong>Pick <a href="/providers/stripe-global/">Stripe</a></strong> only if 80%+ buyers are domestic US and you have a US entity + CPA handling multi-state sales tax.</li>
        </ul>
      </div>

      <div class="card" style="border-color:var(--accent);background:var(--accent-soft)">
        <span class="badge badge-green" data-i18n="mig.freeTag">100% FREE MIGRATION STACK</span>
        <h2 style="margin:10px 0 8px" data-i18n="mig.freeTitle">Fastest Path Off Lemon Squeezy</h2>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem">
          Everything on MoRSwitch is 100% free—use our live calculator above, export your CSV/PDF audit, and open your replacement MoR account directly:
        </p>
        <ul style="padding-left:18px;margin:0 0 14px;font-size:0.88rem">
          ${kit.features.map((f) => `<li style="margin-bottom:6px">${esc(f)}</li>`).join('')}
        </ul>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <a class="btn btn-primary" href="${esc(monetization.affiliates[0]?.url || '/providers/creem/')}" data-track="migrate-aff-creem" target="_blank" rel="noopener sponsored">Start Free with Creem (3.9%) &rarr;</a>
          <a class="btn btn-outline" href="${esc(monetization.affiliates[1]?.url || '/providers/paddle/')}" data-track="migrate-aff-paddle" target="_blank" rel="noopener sponsored">Explore Paddle (B2B MoR) &rarr;</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="card">
        <h2 style="margin-top:0">4-Phase Zero-Downtime Subscription Migration Checklist</h2>
        <ol style="padding-left:20px;color:var(--text-muted);margin:0">
          <li style="margin-bottom:8px"><strong>Phase 1 — Freeze New Signups on Lemon Squeezy:</strong> Point new pricing page checkouts to Creem/Paddle/Polar first while keeping existing webhooks live in parallel.</li>
          <li style="margin-bottom:8px"><strong>Phase 2 — Dual Webhook Router:</strong> Normalize subscription status (<code>active</code>, <code>past_due</code>, <code>canceled</code>) in your database by provider prefix so both legacy and new customers coexist cleanly.</li>
          <li style="margin-bottom:8px"><strong>Phase 3 — Incentivized Card Re-Auth / Token Import:</strong> Request Stripe/card token export if moving to a compatible processor, or email active subscribers a 1-click renewal link with a 1-month loyalty bonus.</li>
          <li><strong>Phase 4 — Tax Archive &amp; Decommission:</strong> Download all historical VAT/Sales Tax remittance statements from Lemon Squeezy before final account closure.</li>
        </ol>
      </div>
    </section>

    ${renderAffiliates(monetization)}
    ${renderNewsletter(monetization)}
  `;

  await writePage(
    'migrate-from-lemon-squeezy/index.html',
    renderLayout({
      title: `Lemon Squeezy Sunset Migration Guide & Best MoR Alternatives (2026) | ${monetization.site.name}`,
      description: `Compare Creem, Paddle, Polar.sh, Dodo Payments, and Stripe as Lemon Squeezy replacements. Calculate exact annual fee savings and follow the zero-downtime migration checklist.`,
      canonicalPath: '/migrate-from-lemon-squeezy/',
      bodyHtml: migrateBody,
      monetization
    })
  );
  sitemapUrls.push({ loc: `${domain}/migrate-from-lemon-squeezy/`, priority: '0.95' });

  // 3. Individual Provider Pages (/providers/<slug>/)
  llmsLines.push('## Provider Fee Deep-Dives');
  for (const p of providers) {
    const relatedPairs = pairs.filter((pair) => pair.a.id === p.id || pair.b.id === p.id);
    const tierRows = pricePoints
      .map((pt) => {
        const r = calcFee(p, pt);
        return `
        <tr>
          <td><a href="/pricing/${esc(pt.slug)}/"><strong>${esc(pt.label)}</strong></a></td>
          <td class="mono">${fmtUSD(r.gross)}/mo</td>
          <td class="mono"><strong>${r.effRate.toFixed(2)}%</strong></td>
          <td class="mono">${fmtUSD(r.totalFee)}/mo</td>
          <td class="mono" style="color:var(--accent-dark);font-weight:700">${fmtUSD(r.net)}/mo</td>
        </tr>`;
      })
      .join('');

    const faqItems = [
      {
        q: `What are ${p.name}'s real transaction fees in 2026?`,
        a: `${p.name} charges ${p.headline}. International surcharge: ${(p.intlSurcharge * 100).toFixed(1)}%, subscription add-on: ${(p.subSurcharge * 100).toFixed(1)}%, monthly platform fee: $${p.monthlyPlatformFee}/mo.`
      },
      {
        q: `Does ${p.name} act as a Merchant of Record (MoR) and handle global VAT/Sales Tax?`,
        a: p.handlesGlobalTax
          ? `Yes. ${p.name} operates as a Merchant of Record covering ${p.taxCountries}, collecting and remitting global sales tax and VAT on your behalf.`
          : `No. ${p.name} is a Payment Gateway (PSP). Even if you pay for tax calculation add-ons, legal registration and tax filing remain your company's responsibility.`
      }
    ];

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / Providers / ${esc(p.name)}</div>
        <div class="hero-meta">
          <span class="badge ${p.handlesGlobalTax ? 'badge-green' : 'badge-red'}">${esc(p.type)}</span>
          ${p.status === 'sunset' ? '<span class="badge badge-red">SUNSET WARNING</span>' : '<span class="badge badge-blue">Active 2026 Rates</span>'}
        </div>
        <h1>${esc(p.name)} Fees &amp; Net Profit Calculator (2026)</h1>
        <p class="lead">${esc(p.bestFor)}</p>
      </section>

      <section class="grid-4" style="margin-bottom:24px">
        <div class="card"><div style="font-size:0.75rem;color:var(--text-soft);font-weight:700">BASE RATE</div><div class="mono" style="font-size:1.45rem;font-weight:800;margin-top:4px">${(p.basePercent * 100).toFixed(1)}% + $${p.fixedFee.toFixed(2)}</div><div style="font-size:0.8rem;color:var(--text-muted)">Monthly fee: $${p.monthlyPlatformFee}/mo</div></div>
        <div class="card"><div style="font-size:0.75rem;color:var(--text-soft);font-weight:700">INTL CARD ADD-ON</div><div class="mono" style="font-size:1.45rem;font-weight:800;margin-top:4px">+${(p.intlSurcharge * 100).toFixed(1)}%</div><div style="font-size:0.8rem;color:var(--text-muted)">${p.intlSurcharge === 0 ? 'Zero cross-border markup' : 'Applied to non-US/intl cards'}</div></div>
        <div class="card"><div style="font-size:0.75rem;color:var(--text-soft);font-weight:700">SUBSCRIPTION ADD-ON</div><div class="mono" style="font-size:1.45rem;font-weight:800;margin-top:4px">+${(p.subSurcharge * 100).toFixed(1)}%</div><div style="font-size:0.8rem;color:var(--text-muted)">Recurring / billing overhead</div></div>
        <div class="card"><div style="font-size:0.75rem;color:var(--text-soft);font-weight:700">GLOBAL TAX COVERAGE</div><div style="font-size:1.15rem;font-weight:800;margin-top:6px;color:${p.handlesGlobalTax ? 'var(--accent-dark)' : 'var(--red)'}">${esc(p.taxCountries)}</div><div style="font-size:0.8rem;color:var(--text-muted)">Disputes: ${esc(p.chargebackFee)}</div></div>
      </section>

      <section class="section grid-2">
        <div class="card">
          <h2 style="margin-top:0">Strengths</h2>
          <ul style="padding-left:18px;margin:0;color:var(--text-muted)">${p.pros.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <h2 style="margin-top:0">Trade-Offs &amp; Hidden Costs</h2>
          <ul style="padding-left:18px;margin:0;color:var(--text-muted)">${p.cons.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ul>
          <div style="margin-top:12px;font-size:0.84rem;color:var(--text-soft)"><strong>Payout Note:</strong> ${esc(p.payoutNote)}</div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>${esc(p.name)} Effective Fees Across 12 SaaS &amp; Digital Price Points</h2>
          <p>Exact monthly net take-home assuming realistic 50%–55% international buyer mixes.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Scenario</th><th>Gross Volume</th><th>Effective Fee</th><th>Total Fees</th><th>Net Take-Home</th></tr></thead>
            <tbody>${tierRows}</tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Simulate Switching From or To ${esc(p.name)}</h2></div>
        ${renderCalculator({ defaultPrice: 29, defaultOrders: 150, defaultIntl: 50, defaultSub: true, defaultCurrent: p.id })}
      </section>

      ${
        relatedPairs.length > 0
          ? `<section class="section">
              <div class="section-head"><h2>Compare ${esc(p.name)} vs Competitors</h2></div>
              <div class="link-grid">
                ${relatedPairs
                  .map(
                    (pair) => `
                  <a class="link-tile" href="/compare/${esc(pair.slug)}/">
                    <div class="tile-title">${esc(pair.a.name)} vs ${esc(pair.b.name)}</div>
                    <div class="tile-meta">${esc(pair.a.headline)} vs ${esc(pair.b.headline)}</div>
                  </a>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      <section class="section faq-list">
        <div class="section-head"><h2>FAQ</h2></div>
        ${faqItems.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
      </section>

      ${renderAffiliates(monetization)}
    `;

    const canonicalPath = `/providers/${p.slug}/`;
    await writePage(
      `providers/${p.slug}/index.html`,
      renderLayout({
        title: `${p.name} Fees Calculator (2026) — ${p.headline} | ${monetization.site.name}`,
        description: `Calculate true ${p.name} fees (${p.headline}), international card surcharges, payout costs, and global tax coverage for SaaS and digital products.`,
        canonicalPath,
        bodyHtml,
        monetization,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }
        ]
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.85' });
    llmsLines.push(`- [${p.name} (${p.headline})](${domain}${canonicalPath})`);
  }

  // 4. Head-to-Head Comparison Pages (/compare/<a-vs-b>/)
  llmsLines.push('', '## Head-to-Head Provider Comparisons');
  for (const { a, b, slug } of pairs) {
    const sampleCfg = { price: 49, orders: 100, intlShare: 0.5, isSubscription: true };
    const ra = calcFee(a, sampleCfg);
    const rb = calcFee(b, sampleCfg);
    const winner = ra.totalFee <= rb.totalFee ? a : b;
    const annualSave = Math.abs(ra.totalFee - rb.totalFee) * 12;

    const compRows = pricePoints
      .map((pt) => {
        const fa = calcFee(a, pt);
        const fb = calcFee(b, pt);
        const w = fa.totalFee <= fb.totalFee ? a.name : b.name;
        const yr = Math.abs(fa.totalFee - fb.totalFee) * 12;
        return `
        <tr>
          <td><a href="/pricing/${esc(pt.slug)}/"><strong>${esc(pt.label)}</strong></a></td>
          <td class="mono">${fa.effRate.toFixed(2)}% (${fmtUSD(fa.totalFee)}/mo)</td>
          <td class="mono">${fb.effRate.toFixed(2)}% (${fmtUSD(fb.totalFee)}/mo)</td>
          <td class="mono" style="color:var(--accent-dark);font-weight:700">${esc(w)} saves ${fmtUSD(yr)}/yr</td>
        </tr>`;
      })
      .join('');

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#comparisons">Comparisons</a> / ${esc(a.name)} vs ${esc(b.name)}</div>
        <div class="hero-meta">
          <span class="badge badge-green">${esc(winner.name)} saves ${fmtUSD(annualSave)}/yr on $4,900/mo SaaS</span>
          <span class="badge badge-muted">Verified ${esc(updated)}</span>
        </div>
        <h1>${esc(a.name)} vs ${esc(b.name)}: True 2026 Fee &amp; Tax Comparison</h1>
        <p class="lead">
          Side-by-side breakdown of headline fees, international card surcharges, subscription markups, and global VAT/Sales Tax liability between <strong>${esc(a.name)}</strong> and <strong>${esc(b.name)}</strong>.
        </p>
      </section>

      <section class="section">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Factor</th>
                <th><a href="/providers/${esc(a.slug)}/">${esc(a.name)}</a></th>
                <th><a href="/providers/${esc(b.slug)}/">${esc(b.name)}</a></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Headline Pricing</strong></td><td class="mono">${esc(a.headline)}</td><td class="mono">${esc(b.headline)}</td></tr>
              <tr><td><strong>International Surcharge</strong></td><td class="mono">+${(a.intlSurcharge * 100).toFixed(1)}%</td><td class="mono">+${(b.intlSurcharge * 100).toFixed(1)}%</td></tr>
              <tr><td><strong>Subscription Add-On</strong></td><td class="mono">+${(a.subSurcharge * 100).toFixed(1)}%</td><td class="mono">+${(b.subSurcharge * 100).toFixed(1)}%</td></tr>
              <tr><td><strong>Monthly Platform Fee</strong></td><td class="mono">$${a.monthlyPlatformFee}/mo</td><td class="mono">$${b.monthlyPlatformFee}/mo</td></tr>
              <tr><td><strong>Global Tax (MoR)</strong></td><td>${a.handlesGlobalTax ? `<span class="badge badge-green">Yes (${esc(a.taxCountries)})</span>` : '<span class="badge badge-red">No (You File)</span>'}</td><td>${b.handlesGlobalTax ? `<span class="badge badge-green">Yes (${esc(b.taxCountries)})</span>` : '<span class="badge badge-red">No (You File)</span>'}</td></tr>
              <tr><td><strong>Payout Terms</strong></td><td>${esc(a.payoutNote)}</td><td>${esc(b.payoutNote)}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Annual Fee Savings Across 12 Revenue Scenarios</h2>
          <p>Calculated with realistic 50%–55% international card mixes.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Plan / Volume</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th><th>Annual Winner</th></tr></thead>
            <tbody>${compRows}</tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Run Your Exact Numbers</h2></div>
        ${renderCalculator({ defaultPrice: 49, defaultOrders: 100, defaultIntl: 50, defaultSub: true, defaultCurrent: b.id })}
      </section>

      ${renderAffiliates(monetization)}
    `;

    const canonicalPath = `/compare/${slug}/`;
    await writePage(
      `compare/${slug}/index.html`,
      renderLayout({
        title: `${a.name} vs ${b.name} Fees (2026): Save ${fmtUSD(annualSave)}/yr | ${monetization.site.name}`,
        description: `Compare ${a.name} (${a.headline}) vs ${b.name} (${b.headline}) including international card surcharges, subscription fees, and global VAT/Sales Tax handling.`,
        canonicalPath,
        bodyHtml,
        monetization
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.8' });
    llmsLines.push(`- [${a.name} vs ${b.name}](${domain}${canonicalPath})`);
  }

  // 5. Price-Point Specific Pages (/pricing/<slug>/)
  llmsLines.push('', '## Fee Comparisons by Exact Plan Price');
  for (const pt of pricePoints) {
    const ranked = providers
      .map((p) => ({ p, r: calcFee(p, pt) }))
      .sort((x, y) => {
        if (x.p.status === 'sunset' && y.p.status !== 'sunset') return 1;
        if (y.p.status === 'sunset' && x.p.status !== 'sunset') return -1;
        return x.r.totalFee - y.r.totalFee;
      });
    const best = ranked[0];

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#pricing">Pricing Benchmarks</a> / ${esc(pt.label)}</div>
        <div class="hero-meta">
          <span class="badge badge-green">Best Rate: ${esc(best.p.name)} (${best.r.effRate.toFixed(2)}%)</span>
          <span class="badge badge-blue">${pt.orders} orders/mo · ${Math.round(pt.intlShare * 100)}% Intl</span>
        </div>
        <h1>${esc(pt.label)}: Payment &amp; MoR Fee Comparison Across 9 Providers</h1>
        <p class="lead">
          At <strong>$${pt.price}</strong> per ${pt.isSubscription ? 'monthly subscription' : 'one-time purchase'} (${pt.orders} orders/mo = ${fmtUSD(pt.price * pt.orders)} gross), fixed transaction fees ($0.30–$0.50) and international surcharges create huge gaps in net take-home pay.
        </p>
      </section>

      <section class="section">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Provider</th><th>Fee Per Sale</th><th>Effective %</th><th>Monthly Fees</th><th>Net Take-Home / Mo</th><th>Tax</th></tr></thead>
            <tbody>
              ${ranked
                .map(({ p, r }, idx) => {
                  const perSale = r.totalFee / pt.orders;
                  return `
                  <tr class="${idx === 0 ? 'row-winner' : p.status === 'sunset' ? 'row-sunset' : ''}">
                    <td><a href="/providers/${esc(p.slug)}/"><strong>${esc(p.name)}</strong></a></td>
                    <td class="mono">$${perSale.toFixed(2)}</td>
                    <td class="mono"><strong>${r.effRate.toFixed(2)}%</strong></td>
                    <td class="mono">${fmtUSD(r.totalFee)}</td>
                    <td class="mono" style="font-weight:700;color:var(--accent-dark)">${fmtUSD(r.net)}</td>
                    <td>${p.handlesGlobalTax ? '<span class="badge badge-green">MoR</span>' : '<span class="badge badge-red">DIY</span>'}</td>
                  </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Adjust Volume or International Mix for $${pt.price}</h2></div>
        ${renderCalculator({ defaultPrice: pt.price, defaultOrders: pt.orders, defaultIntl: Math.round(pt.intlShare * 100), defaultSub: pt.isSubscription })}
      </section>

      ${renderSisterBanner(monetization)}
      ${renderAffiliates(monetization)}
    `;

    const canonicalPath = `/pricing/${pt.slug}/`;
    await writePage(
      `pricing/${pt.slug}/index.html`,
      renderLayout({
        title: `${pt.label} Payment Fees: Creem vs Paddle vs Polar vs Stripe | ${monetization.site.name}`,
        description: `Exact payment & Merchant of Record fee breakdown for a ${pt.label} (${best.p.name} lowest at ${best.r.effRate.toFixed(2)}%).`,
        canonicalPath,
        bodyHtml,
        monetization
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.75' });
    llmsLines.push(`- [${pt.label} Fee Breakdown](${domain}${canonicalPath})`);
  }

  // 6. Regional Market & Tax Guides (/markets/<slug>/)
  llmsLines.push('', '## Global SaaS Tax & Market Guides');
  for (const m of markets) {
    const marketBench = { price: 49, orders: 100, intlShare: m.defaultIntlShare, isSubscription: true };
    const marketRanked = providers
      .filter((p) => p.status === 'active')
      .map((p) => ({ p, r: calcFee(p, marketBench) }))
      .sort((x, y) => x.r.totalFee - y.r.totalFee);
    const bestMoR = marketRanked.find((x) => x.p.handlesGlobalTax) || marketRanked[0];
    const stripeBench = marketRanked.find((x) => x.p.id === 'stripe-global');
    const otherMarkets = markets.filter((o) => o.slug !== m.slug).slice(0, 4);

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#markets">Global Tax</a> / ${esc(m.shortTitle)}</div>
        <div class="hero-meta">
          <span class="badge badge-amber">Tax Rate: ${esc(m.taxRate)}</span>
          <span class="badge badge-blue">${Math.round(m.defaultIntlShare * 100)}% Cross-Border Benchmark</span>
          <span class="badge badge-green">Lowest Active MoR: ${esc(bestMoR.p.name)} (${bestMoR.r.effRate.toFixed(2)}%)</span>
        </div>
        <h1>${esc(m.title)}</h1>
        <p class="lead">${esc(m.recommendation)}</p>
      </section>

      <section class="grid-2" style="margin-bottom:20px">
        <div class="card">
          <h3 style="margin-top:0">Registration &amp; Economic Nexus Threshold</h3>
          <p style="margin:0 0 12px;color:var(--text-muted)">${esc(m.threshold)}</p>
          <div style="font-size:0.84rem;color:var(--text-soft)"><strong>DIY Filing Cadence:</strong> ${esc(m.filingCadence)}</div>
        </div>
        <div class="card">
          <h3 style="margin-top:0">B2B Reverse Charge &amp; Local Tax Mechanics</h3>
          <p style="margin:0 0 12px;color:var(--text-muted)">${esc(m.b2bRule)}</p>
          <div style="font-size:0.84rem;color:var(--text-soft)"><strong>Preferred Buyer Payment Rails:</strong> ${esc(m.localPayments)}</div>
        </div>
      </section>

      <section class="grid-2" style="margin-bottom:28px">
        <div class="card">
          <h3 style="margin-top:0">Top Compliance &amp; Margin Pitfalls in ${esc(m.shortTitle)}</h3>
          <ul style="padding-left:18px;margin:0;color:var(--text-muted);font-size:0.9rem">
            ${(m.pitfalls || []).map((pit) => `<li style="margin-bottom:8px">${esc(pit)}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Provider Selection Verdict ($4,900/mo Benchmark)</h3>
          <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem">${esc(m.bestProviderNote)}</p>
          <div style="padding:12px;border-radius:8px;background:var(--surface-muted);font-size:0.85rem">
            <div><strong>${esc(bestMoR.p.name)}:</strong> <span class="mono">${bestMoR.r.effRate.toFixed(2)}%</span> effective (${fmtUSD(bestMoR.r.totalFee)}/mo) — MoR handles local tax.</div>
            ${stripeBench ? `<div style="margin-top:6px"><strong>${esc(stripeBench.p.name)}:</strong> <span class="mono">${stripeBench.r.effRate.toFixed(2)}%</span> effective (${fmtUSD(stripeBench.r.totalFee)}/mo) — excludes CPA &amp; local tax return fees.</div>` : ''}
          </div>
        </div>
      </section>

      <section class="section" id="calculator">
        <div class="section-head">
          <h2>Simulate ${esc(m.shortTitle)} International Fee Impact</h2>
          <p>Pre-set to ${Math.round(m.defaultIntlShare * 100)}% cross-border card share — customize and copy a shareable audit link.</p>
        </div>
        ${renderCalculator({ defaultPrice: 49, defaultOrders: 100, defaultIntl: Math.round(m.defaultIntlShare * 100), defaultSub: true })}
      </section>

      <section class="section">
        <div class="section-head"><h2>Related Global SaaS Tax Guides</h2></div>
        <div class="link-grid">
          ${otherMarkets
            .map(
              (o) => `
            <a class="link-tile" href="/markets/${esc(o.slug)}/">
              <div class="tile-title">${esc(o.shortTitle)}</div>
              <div class="tile-meta">${esc(o.taxRate)}</div>
            </a>`
            )
            .join('')}
        </div>
      </section>

      ${renderAffiliates(monetization)}
      ${renderNewsletter(monetization)}
    `;

    const canonicalPath = `/markets/${m.slug}/`;
    await writePage(
      `markets/${m.slug}/index.html`,
      renderLayout({
        title: `${m.shortTitle} for SaaS & Digital Products (2026 MoR Guide) | ${monetization.site.name}`,
        description: `${m.title}. Threshold: ${m.threshold}. Compare MoR fees vs DIY Stripe compliance.`,
        canonicalPath,
        bodyHtml,
        monetization
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.8' });
    llmsLines.push(`- [${m.title}](${domain}${canonicalPath})`);
  }

  // 6b. Compliance Page for Ad Networks & Affiliate Partners (/legal/)
  const legalBody = `
    <section class="hero">
      <div class="breadcrumb"><a href="/">Home</a> / Legal &amp; Policies</div>
      <div class="hero-meta">
        <span class="badge badge-green">Effective: ${esc(updated)}</span>
        <span class="badge badge-muted">100% Free Tool · Partner &amp; Ad Compliance</span>
      </div>
      <h1>Terms of Use, Privacy Policy &amp; Affiliate Disclosure</h1>
      <p class="lead">
        Operating policies for <strong>${esc(monetization.site.name)}</strong> (${esc(domain)}). All MoR fee calculators, tax guides, and migration checklists are 100% free with no accounts and no direct billing.
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <a class="btn btn-outline" href="#terms">Terms of Use</a>
        <a class="btn btn-outline" href="#privacy">Privacy Policy</a>
        <a class="btn btn-outline" href="#disclosure">Affiliate &amp; Ad Disclosure</a>
      </div>
    </section>

    <section class="section card" id="terms">
      <h2 style="margin-top:0">1. Terms of Use &amp; Tax Disclaimer</h2>
      <ul style="color:var(--text-muted);padding-left:20px;margin:0">
        <li style="margin-bottom:8px"><strong>Not Tax or Legal Advice:</strong> Global VAT, GST, and US economic nexus summaries are provided for general educational and planning purposes only. Always confirm your entity's exact tax obligations with a qualified accountant.</li>
        <li style="margin-bottom:8px"><strong>Free As-Is Tool (No Direct Support):</strong> ${esc(monetization.site.name)} is a free, self-serve static calculator provided "as is" without warranties or dedicated customer support.</li>
        <li><strong>Third-Party Providers:</strong> Any accounts, payouts, or tax handling you sign up for via outbound partner links are governed exclusively by those payment providers' terms, rates, and support teams.</li>
      </ul>
    </section>

    <section class="section card" id="privacy">
      <h2 style="margin-top:0">2. Privacy Policy</h2>
      <ul style="color:var(--text-muted);padding-left:20px;margin:0">
        <li style="margin-bottom:8px"><strong>Local Browser Execution:</strong> Your MRR, order volume, and international buyer percentages run strictly in your browser and are never sent to our servers.</li>
        <li style="margin-bottom:8px"><strong>Analytics &amp; Advertising:</strong> We may use privacy-first aggregate analytics (such as Cloudflare Web Analytics) and third-party ad networks (such as Google AdSense) that use cookies or similar identifiers under their own privacy policies to keep this site free.</li>
        <li><strong>Optional Newsletter:</strong> If you subscribe to automated fee-change briefs, your email is used only for that digest and can be unsubscribed in 1 click.</li>
      </ul>
    </section>

    <section class="section card" id="disclosure">
      <h2 style="margin-top:0">3. Affiliate &amp; Advertising Disclosure</h2>
      <p style="color:var(--text-muted);margin:0">${esc(monetization.disclosure?.affiliateNotice || 'MoRSwitch is 100% free and supported by display ads and affiliate referral links at zero extra cost to you.')}</p>
    </section>
  `;

  await writePage(
    'legal/index.html',
    renderLayout({
      title: `Terms of Use, Privacy Policy & Disclosure | ${monetization.site.name}`,
      description: `Official Terms of Use, Privacy Policy, and Affiliate/Advertising Disclosure for ${monetization.site.name}.`,
      canonicalPath: '/legal/',
      bodyHtml: legalBody,
      monetization
    })
  );
  sitemapUrls.push({ loc: `${domain}/legal/`, priority: '0.4' });

  // 7. SEO & GEO Artifacts
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${updated}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`, 'utf8');
  await fs.writeFile(path.join(DIST, 'llms.txt'), llmsLines.join('\n') + '\n', 'utf8');
  await fs.writeFile(path.join(DIST, '4a8d2f6e1c9b4730b5e2a7c4f8d16395.txt'), '4a8d2f6e1c9b4730b5e2a7c4f8d16395', 'utf8');
  await fs.writeFile(path.join(DIST, 'googleaf7fc26adeb8fb99.html'), 'google-site-verification: googleaf7fc26adeb8fb99.html', 'utf8');
  await fs.writeFile(
    path.join(DIST, '_headers'),
    [
      '/*',
      '  X-Content-Type-Options: nosniff',
      '  X-Frame-Options: DENY',
      '  Referrer-Policy: strict-origin-when-cross-origin',
      '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
      '',
      '/assets/*',
      '  Cache-Control: public, max-age=31536000, immutable',
      '',
      '/data/*',
      '  Cache-Control: public, max-age=3600'
    ].join('\n') + '\n',
    'utf8'
  );

  console.log(`[build] Generated ${sitemapUrls.length} pSEO HTML pages in morswitch/dist/`);
  console.log(`        - 1 Home Hub + 1 Lemon Squeezy Migration Hub`);
  console.log(`        - ${providers.length} Provider Deep-Dive Pages (/providers/<slug>/)`);
  console.log(`        - ${pairs.length} Head-to-Head Comparisons (/compare/<a-vs-b>/)`);
  console.log(`        - ${pricePoints.length} Exact Price-Point Pages (/pricing/<slug>/)`);
  console.log(`        - ${markets.length} Regional Tax & Payout Guides (/markets/<slug>/)`);
}

main().catch((err) => {
  console.error('[build] Failed:', err);
  process.exit(1);
});
