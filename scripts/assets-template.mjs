export const CSS_CONTENT = `:root {
  --bg: #f7faf9;
  --surface: #ffffff;
  --surface-muted: #f0f5f3;
  --border: #dce6e2;
  --border-strong: #c2d1cb;
  --text: #0b1f1a;
  --text-muted: #3f5750;
  --text-soft: #607870;
  --primary: #0b1f1a;
  --accent: #059669;
  --accent-dark: #047857;
  --accent-soft: #ecfdf5;
  --blue: #2563eb;
  --blue-soft: #eff6ff;
  --amber: #d97706;
  --amber-soft: #fffbeb;
  --red: #dc2626;
  --red-soft: #fef2f2;
  --radius: 12px;
  --shadow: 0 1px 3px rgba(11, 31, 26, 0.06), 0 1px 2px rgba(11, 31, 26, 0.04);
  --shadow-lg: 0 10px 25px -5px rgba(11, 31, 26, 0.08);
}

* { box-sizing: border-box; }
html, body {
  margin: 0; padding: 0;
  background: var(--bg); color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--accent-dark); text-decoration: none; }
a:hover { text-decoration: underline; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
.container { max-width: 1180px; margin: 0 auto; padding: 0 20px; }

.site-header {
  position: sticky; top: 0; z-index: 40;
  background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}
.header-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 62px; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 800; font-size: 1.1rem; color: var(--text); letter-spacing: -0.02em; }
.brand:hover { text-decoration: none; }
.brand-mark {
  width: 28px; height: 28px; border-radius: 8px;
  background: linear-gradient(135deg, #064e3b, #10b981);
  color: #fff; display: grid; place-items: center; font-size: 0.82rem; font-weight: 800;
}
.header-right { display: flex; align-items: center; gap: 10px; }
.lang-switch {
  appearance: none;
  background: var(--surface-muted);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text);
  cursor: pointer;
}
.lang-switch:hover { border-color: var(--accent); }
.nav-links { display: flex; align-items: center; gap: 18px; font-size: 0.9rem; font-weight: 500; }
.nav-links a { color: var(--text-muted); }
.nav-links a:hover { color: var(--text); text-decoration: none; }

.badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 9px; border-radius: 999px; font-size: 0.74rem; font-weight: 600;
}
.badge-green { background: var(--accent-soft); color: var(--accent-dark); border: 1px solid #a7f3d0; }
.badge-blue { background: var(--blue-soft); color: var(--blue); border: 1px solid #bfdbfe; }
.badge-amber { background: var(--amber-soft); color: var(--amber); border: 1px solid #fde68a; }
.badge-red { background: var(--red-soft); color: var(--red); border: 1px solid #fecaca; }
.badge-muted { background: var(--surface-muted); color: var(--text-muted); border: 1px solid var(--border); }

.hero { padding: 34px 0 22px; }
.hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
.hero h1 { margin: 0 0 12px; font-size: clamp(1.75rem, 3.2vw, 2.55rem); line-height: 1.15; letter-spacing: -0.03em; }
.hero p.lead { margin: 0; max-width: 800px; font-size: 1.04rem; color: var(--text-muted); }

.alert-banner {
  margin: 18px 0; padding: 14px 18px; border-radius: var(--radius);
  background: #fffbeb; border: 1px solid #fde68a; color: #92400e;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
}

.sponsor-banner {
  margin: 18px 0 24px; padding: 14px 18px; border-radius: var(--radius);
  background: linear-gradient(90deg, #064e3b 0%, #0b1f1a 100%);
  color: #f8fafc; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;
}
.sponsor-banner .sp-tag { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.08em; color: #6ee7b7; }
.sponsor-banner .sp-title { font-weight: 700; font-size: 0.96rem; }
.sponsor-banner .sp-desc { font-size: 0.84rem; color: #d1fae5; }

.sister-banner {
  margin: 26px 0; padding: 16px 20px; border-radius: var(--radius);
  background: linear-gradient(90deg, #eff6ff 0%, #f0fdf4 100%);
  border: 1px solid #bfdbfe; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;
}

.newsletter-box {
  margin: 34px 0; padding: 24px; border-radius: var(--radius);
  background: #0b1f1a; color: #f8fafc;
  display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 20px; align-items: center;
}
.newsletter-box h2 { margin: 0 0 6px; font-size: 1.25rem; color: #fff; }
.newsletter-box p { margin: 0; font-size: 0.9rem; color: #cbd5e1; }
.newsletter-form { display: flex; gap: 8px; flex-wrap: wrap; }
.newsletter-form input[type="email"] {
  flex: 1; min-width: 200px; padding: 10px 12px; border-radius: 8px;
  border: 1px solid #335248; background: #133028; color: #fff; font-size: 0.9rem;
}
.newsletter-msg { font-size: 0.82rem; color: #6ee7b7; margin-top: 8px; width: 100%; }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 9px 15px; border-radius: 8px; font-size: 0.88rem; font-weight: 600;
  border: 1px solid transparent; cursor: pointer; transition: all 0.15s ease; text-decoration: none;
}
.btn:hover { text-decoration: none; transform: translateY(-1px); }
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: var(--accent-dark); }
.btn-dark { background: var(--primary); color: #fff; }
.btn-outline { background: #fff; color: var(--text); border-color: var(--border-strong); }
.btn-outline:hover { background: var(--surface-muted); }
.btn-light { background: #fff; color: var(--primary); }

.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 22px; box-shadow: var(--shadow);
}
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.calc-layout { display: grid; grid-template-columns: 380px 1fr; gap: 20px; align-items: start; }

@media (max-width: 960px) {
  .calc-layout, .grid-2, .grid-3, .grid-4, .newsletter-box { grid-template-columns: 1fr; }
  .nav-links { display: none; }
}

.field { margin-bottom: 14px; }
.field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.field label { display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem; font-weight: 600; color: var(--text-muted); margin-bottom: 5px; }
.field input[type="number"], .field select {
  width: 100%; padding: 9px 11px; border: 1px solid var(--border-strong); border-radius: 8px; font-size: 0.9rem; background: #fff; color: var(--text);
}
.field input[type="range"] { width: 100%; accent-color: var(--accent); }
.toggle-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px; border-radius: 8px; background: var(--surface-muted); border: 1px solid var(--border); margin-bottom: 12px; font-size: 0.85rem;
}

.kpi-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
@media (max-width: 720px) { .kpi-grid { grid-template-columns: 1fr; } }
.kpi { padding: 14px; border-radius: 10px; background: var(--surface-muted); border: 1px solid var(--border); }
.kpi .kpi-label { font-size: 0.74rem; font-weight: 700; color: var(--text-soft); text-transform: uppercase; letter-spacing: 0.04em; }
.kpi .kpi-value { font-size: 1.45rem; font-weight: 800; margin-top: 4px; letter-spacing: -0.02em; }
.kpi .kpi-sub { font-size: 0.78rem; color: var(--text-muted); margin-top: 2px; }

.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; }
table { width: 100%; border-collapse: collapse; font-size: 0.87rem; }
th, td { padding: 11px 13px; text-align: left; border-bottom: 1px solid var(--border); white-space: nowrap; }
th { background: var(--surface-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-soft); font-weight: 700; }
tr:last-child td { border-bottom: none; }
tr.row-winner td { background: #ecfdf5; }
tr.row-sunset td { opacity: 0.75; background: #fef2f2; }

.section { margin: 34px 0; }
.section-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
.section-head h2 { margin: 0; font-size: 1.35rem; letter-spacing: -0.02em; }
.section-head p { margin: 0; color: var(--text-muted); font-size: 0.92rem; }

.aff-card {
  display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
  padding: 18px; border-radius: var(--radius); background: #fff; border: 1px solid var(--border); box-shadow: var(--shadow);
}
.aff-card h3 { margin: 6px 0 4px; font-size: 1rem; }
.aff-card p { margin: 0; font-size: 0.85rem; color: var(--text-muted); }

.link-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.link-tile {
  display: block; padding: 14px 16px; border-radius: 10px; background: #fff; border: 1px solid var(--border); color: var(--text);
}
.link-tile:hover { border-color: var(--accent); box-shadow: var(--shadow); text-decoration: none; }
.link-tile .tile-title { font-weight: 700; font-size: 0.92rem; margin-bottom: 4px; }
.link-tile .tile-meta { font-size: 0.8rem; color: var(--text-soft); }

.breadcrumb { font-size: 0.84rem; color: var(--text-soft); margin-bottom: 10px; }
.breadcrumb a { color: var(--text-muted); }
.faq-list details { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; }
.faq-list summary { font-weight: 700; cursor: pointer; }
.faq-list p { margin: 8px 0 0; color: var(--text-muted); font-size: 0.9rem; }

.disclosure-bar {
  margin-top: 14px; padding: 11px 14px; border-radius: 8px;
  background: var(--surface-muted); border: 1px solid var(--border);
  font-size: 0.8rem; color: var(--text-muted); line-height: 1.5;
}
.site-footer { margin-top: 56px; padding: 32px 0; border-top: 1px solid var(--border); background: #fff; color: var(--text-soft); font-size: 0.85rem; }
.footer-grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px; }

@media print {
  .site-header, .site-footer, .no-print, .newsletter-box, .sponsor-banner { display: none !important; }
}
`;

export const CLIENT_JS_CONTENT = `(function () {
  function t(key, fallback) { return window.__MS_I18N__ ? window.__MS_I18N__.t(key, fallback) : fallback; }
  function initI18n() { window.__MS_I18N__?.initI18n(); }
  function fmtUSD(n) {
    if (!Number.isFinite(n)) return '$0';
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (abs >= 1000) return sign + '$' + abs.toLocaleString('en-US', { maximumFractionDigits: 0 });
    return sign + '$' + abs.toFixed(2);
  }

  function calcProvider(p, cfg) {
    const gross = cfg.price * cfg.orders;
    const txPercent =
      p.basePercent +
      p.intlSurcharge * cfg.intlShare +
      (cfg.isSubscription ? p.subSurcharge : 0);
    const txFees = gross * txPercent + cfg.orders * p.fixedFee;
    const totalFee = txFees + (p.monthlyPlatformFee || 0);
    const net = Math.max(0, gross - totalFee);
    const effRate = gross > 0 ? (totalFee / gross) * 100 : 0;
    return { provider: p, gross, totalFee, net, effRate };
  }

  function initCalculator(providers) {
    const root = document.getElementById('ms-calc');
    if (!root) return;

    const priceIn = document.getElementById('ms-price');
    const ordersIn = document.getElementById('ms-orders');
    const intlIn = document.getElementById('ms-intl');
    const intlVal = document.getElementById('ms-intl-val');
    const subIn = document.getElementById('ms-sub');
    const morOnlyIn = document.getElementById('ms-mor-only');
    const currentSel = document.getElementById('ms-current');
    const tbody = document.getElementById('ms-rank-tbody');

    if (currentSel && currentSel.options.length === 0) {
      providers.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        currentSel.appendChild(opt);
      });
      currentSel.value = root.dataset.defaultCurrent || 'lemon-squeezy';
    }

    // Hydrate calculator state from shareable URLSearchParams if present
    const qs = new URLSearchParams(window.location.search);
    if (qs.has('price') && priceIn) priceIn.value = String(Math.max(1, Number(qs.get('price')) || 29));
    if (qs.has('orders') && ordersIn) ordersIn.value = String(Math.max(1, Number(qs.get('orders')) || 120));
    if (qs.has('intl') && intlIn) intlIn.value = String(Math.min(100, Math.max(0, Number(qs.get('intl')) || 50)));
    if (qs.has('sub') && subIn) subIn.checked = qs.get('sub') !== '0';
    if (qs.has('mor') && morOnlyIn) morOnlyIn.checked = qs.get('mor') !== '0';
    if (qs.has('cur') && currentSel && providers.some((p) => p.id === qs.get('cur'))) {
      currentSel.value = qs.get('cur');
    }

    let lastResults = [];

    function render() {
      const cfg = {
        price: Math.max(1, Number(priceIn.value) || 29),
        orders: Math.max(1, Number(ordersIn.value) || 100),
        intlShare: Math.min(1, Math.max(0, Number(intlIn.value) / 100)),
        isSubscription: Boolean(subIn.checked),
        morOnly: Boolean(morOnlyIn.checked),
        currentId: currentSel.value
      };

      intlVal.textContent = Math.round(cfg.intlShare * 100) + '%';
      const allRes = providers.map((p) => calcProvider(p, cfg));
      const activePool = allRes.filter((r) => {
        if (r.provider.status === 'sunset') return false;
        if (cfg.morOnly && !r.provider.handlesGlobalTax) return false;
        return true;
      });
      activePool.sort((a, b) => a.totalFee - b.totalFee);
      const winner = activePool[0];
      const currentRes = allRes.find((r) => r.provider.id === cfg.currentId) || allRes[0];

      const annualSaved = winner && currentRes ? Math.max(0, (currentRes.totalFee - winner.totalFee) * 12) : 0;

      document.getElementById('ms-kpi-gross').textContent = fmtUSD(cfg.price * cfg.orders) + '/mo';
      document.getElementById('ms-kpi-winner').textContent = winner ? winner.provider.name : '—';
      document.getElementById('ms-kpi-winner-sub').textContent = winner
        ? t('dyn.effPrefix', 'Effective fee: ') + winner.effRate.toFixed(2) + '% (' + fmtUSD(winner.totalFee) + '/mo)'
        : '';
      document.getElementById('ms-kpi-save').textContent = fmtUSD(annualSaved) + '/yr';
      document.getElementById('ms-kpi-save-sub').textContent =
        t('dyn.switchPrefix', 'Switching from ') + (currentRes?.provider.name || 'current') + ' → ' + (winner?.provider.name || 'best');

      const displayList = [...allRes].sort((a, b) => {
        if (a.provider.status === 'sunset' && b.provider.status !== 'sunset') return 1;
        if (b.provider.status === 'sunset' && a.provider.status !== 'sunset') return -1;
        return a.totalFee - b.totalFee;
      });
      lastResults = displayList;

      tbody.innerHTML = displayList
        .map((r) => {
          const isWinner = winner && r.provider.id === winner.provider.id;
          const isSunset = r.provider.status === 'sunset';
          const rowClass = isWinner ? 'row-winner' : isSunset ? 'row-sunset' : '';
          const taxBadge = r.provider.handlesGlobalTax
            ? '<span class="badge badge-green">' + t('dyn.morYes', 'MoR Tax Included') + '</span>'
            : '<span class="badge badge-red">' + t('dyn.morNo', 'DIY Tax Liability') + '</span>';
          const tag = isWinner
            ? ' <span class="badge badge-green">' + t('dyn.lowest', 'Lowest Fee') + '</span>'
            : isSunset
            ? ' <span class="badge badge-red">' + t('dyn.sunset', 'Sunset') + '</span>'
            : '';
          return (
            '<tr class="' + rowClass + '">' +
            '<td><a href="/providers/' + r.provider.slug + '/"><strong>' + r.provider.name + '</strong></a>' + tag +
            '<div style="font-size:0.75rem;color:var(--text-soft)">' + r.provider.headline + '</div></td>' +
            '<td class="mono"><strong>' + r.effRate.toFixed(2) + '%</strong></td>' +
            '<td class="mono">' + fmtUSD(r.totalFee) + '/mo</td>' +
            '<td class="mono" style="font-weight:700;color:var(--accent-dark)">' + fmtUSD(r.net) + '/mo</td>' +
            '<td>' + taxBadge + '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    [priceIn, ordersIn, intlIn, subIn, morOnlyIn, currentSel].forEach((el) => el?.addEventListener('input', render));
    window.addEventListener('ms:langchange', render);

    document.getElementById('ms-btn-csv')?.addEventListener('click', () => {
      const rows = [
        ['Provider', 'Status', 'Effective Fee %', 'Monthly Fees (USD)', 'Monthly Net Take-Home (USD)', 'Handles Global Tax'],
        ...lastResults.map((r) => [
          r.provider.name,
          r.provider.status,
          r.effRate.toFixed(2) + '%',
          r.totalFee.toFixed(2),
          r.net.toFixed(2),
          r.provider.handlesGlobalTax ? 'Yes (MoR)' : 'No (DIY)'
        ])
      ];
      const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'morswitch-saas-fee-audit.csv';
      a.click();
    });

    document.getElementById('ms-btn-print')?.addEventListener('click', () => window.print());

    const shareBtn = document.getElementById('ms-btn-share');
    shareBtn?.addEventListener('click', async () => {
      const params = new URLSearchParams();
      params.set('price', String(Math.max(1, Number(priceIn.value) || 29)));
      params.set('orders', String(Math.max(1, Number(ordersIn.value) || 120)));
      params.set('intl', String(Math.min(100, Math.max(0, Number(intlIn.value) || 50))));
      params.set('sub', subIn.checked ? '1' : '0');
      params.set('mor', morOnlyIn.checked ? '1' : '0');
      params.set('cur', currentSel.value);
      const url = window.location.origin + window.location.pathname + '?' + params.toString() + '#calculator';
      try {
        window.history.replaceState(null, '', '?' + params.toString());
        await navigator.clipboard.writeText(url);
        const orig = t('btn.share', 'Copy Share Link');
        shareBtn.textContent = t('btn.copied', 'Audit Link Copied!');
        setTimeout(() => { shareBtn.textContent = t('btn.share', orig); }, 2200);
      } catch {
        window.prompt('Copy your shareable MoR audit link:', url);
      }
    });

    render();
  }

  function initClickTracking() {
    document.querySelectorAll('[data-track]').forEach((el) => {
      el.addEventListener('click', () => {
        const label = el.getAttribute('data-track');
        if (typeof window.plausible === 'function') {
          window.plausible('Outbound Click', { props: { target: label } });
        }
      });
    });
  }

  function initNewsletter() {
    document.querySelectorAll('.newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        if (!form.getAttribute('action')) {
          e.preventDefault();
          const email = form.querySelector('input[type="email"]')?.value?.trim();
          const msg = form.querySelector('.newsletter-msg');
          if (!email) return;
          if (msg) msg.textContent = 'Saved locally (' + email + '). Set newsletter.formAction in config/monetization.json for live emails.';
          form.reset();
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    initI18n();
    initNewsletter();
    initClickTracking();
    try {
      const res = await fetch('/data/providers-client.json');
      const data = await res.json();
      initCalculator(data.providers);
    } catch (e) {
      console.error('MoRSwitch init error:', e);
    }
  });
})();
`;
