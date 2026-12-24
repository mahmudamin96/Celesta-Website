import { tools, defaults } from '../data/tools.js';
const num = (s) => { const v = String(s).replace(/[,\s৳]/g, ''); return v === '' ? NaN : Number(v); };

export function initCalc() {
  document.querySelectorAll('[data-calc]').forEach((form) => {
    const t = tools.find((x) => x.slug === form.dataset.calc), full = !!form.querySelector('[data-out=b1]'); let result = null;
    const chart = form.querySelector('[data-chart]'), out = (k, v) => { const el = form.querySelector(`[data-out=${k}]`); if (el && el.textContent !== v) el.textContent = v; };
    const read = () => {
      const v = defaults(t); let ok = true;
      for (const f of t.fields) {
        const el = form.elements[f.id]; if (!el) continue;
        const n = num(el.value), min = f.min ?? 0, max = f.max ?? 1e12; let msg = '';
        if (!Number.isFinite(n)) msg = 'Enter a number.'; else if (n < min) msg = `Enter ${min} or more.`; else if (n > max) msg = `Enter ${max.toLocaleString('en-US')} or less.`;
        el.setAttribute('aria-invalid', !!msg); const e = form.querySelector(`#${f.id}-e`); if (full && e) e.textContent = msg; if (msg) ok = false; v[f.id] = n;
      }
      return ok && v;
    };
    const draw = () => {
      const v = read(); if (!v) return; const r = (result = t.compute(v));
      for (const k of ['a', 'b']) r[k].forEach((s, i) => out(k + i, s));
      if (r.chart.bars) {
        const max = Math.max(1, ...r.chart.bars.map((b) => b[1])), nolab = 'nolabels' in chart.dataset; let bars = chart.matches('.bars') ? chart : chart.querySelector('.bars');
        while (bars.children.length > r.chart.bars.length) bars.lastChild.remove();
        r.chart.bars.forEach(([l, val, lt], i) => {
          let d = bars.children[i]; if (!d) { d = document.createElement('div'); d.append(document.createElement('i')); if (!nolab) d.append(document.createElement('span')); d.firstChild.style.height = '0%'; bars.append(d); d.offsetHeight; }
          d.className = lt ? 'lt' : ''; d.querySelector('i').style.height = `${(val / max) * (nolab ? 100 : 88)}%`; const s = d.querySelector('span'); if (s) s.textContent = r.chart.bars.length > 14 && i % 2 ? '\u00a0' : l;
        });
      } else {
        const max = Math.max(1, ...r.chart.rows.map((x) => x[1]));
        r.chart.rows.forEach(([, val, s], i) => { const d = chart.querySelectorAll('.hbars > div')[i]; d.querySelector('b').textContent = s; d.querySelector('i').style.width = `${(val / max) * 100}%`; });
      }
    };
    form.addEventListener('input', draw);
    form.addEventListener('focusout', (e) => { const n = num(e.target.value); if (e.target.matches('.affix input') && Number.isFinite(n)) e.target.value = n.toLocaleString('en-US', { maximumFractionDigits: 2 }); });
    form.addEventListener('submit', (e) => e.preventDefault());
    form.querySelector('[data-print]')?.addEventListener('click', () => print());
    form.querySelector('[data-discuss]')?.addEventListener('click', () => {
      result ??= t.compute(defaults(t));
      // Kept in this tab only, never in the address bar
      try { sessionStorage.setItem('celesta-note', `${t.page}: ${result.a[0].toLowerCase()} ${result.a[1]}; ${result.b[0].toLowerCase()} ${result.b[1]}. I would like to discuss this result.`); } catch {}
      location.href = '/book-a-consultation/';
    });
  });
}
