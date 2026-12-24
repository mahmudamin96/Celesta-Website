import { market } from '../data/site.js';
export const measures = {
  funding: { title: 'Startup funding in Bangladesh', note: 'One $110M deal, the ShopUp and Sary merger into SILQ Group, drove the 2025 rise', f: (v) => `$${v}M` },
  deals: { title: 'Startup deals in Bangladesh', note: 'Fewer deals closed in 2025, but they were much larger on average', f: (v) => String(v) },
  avg: { title: 'Average deal size', note: 'Total funding divided by the number of deals', f: (v) => `$${v.toFixed(1)}M` },
};
export function initDash() {
  document.querySelector('[data-csv]')?.addEventListener('click', () => {
    const csv = ['Period,Funding (USD million),Deals,Average deal (USD million),Largest deal', ...market.rows.map((r) => `${r.label},${r.funding},${r.deals},${r.avg},"${r.top}"`), `Source,${market.source}`].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'bangladesh-startup-funding.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  const box = document.querySelector('[data-dash]'); if (!box) return;
  const chips = [...box.querySelectorAll('[data-m]')], cols = [...box.querySelectorAll('.vbars > div')];
  chips.forEach((c) => c.addEventListener('click', () => {
    const k = c.dataset.m, m = measures[k], max = Math.max(...market.rows.map((r) => r[k]));
    chips.forEach((x) => x.setAttribute('aria-pressed', x === c)); box.querySelector('[data-dash-title]').textContent = m.title; box.querySelector('[data-dash-note]').textContent = m.note;
    cols.forEach((d, i) => { const v = market.rows[i][k]; d.querySelector('b').textContent = m.f(v); d.querySelector('i').style.height = `${(v / max) * 74}%`; });
    box.dispatchEvent(new CustomEvent('measure', { detail: k }));
  }));
}
