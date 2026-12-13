(function () {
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
      const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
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
