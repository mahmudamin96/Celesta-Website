const TIMES = ['10:00 AM', '10:30 AM', '11:30 AM', '2:00 PM', '3:30 PM', '4:00 PM'];
export function initBooking() {
  const form = document.querySelector('[data-booking]'); if (!form) return;
  const $ = (s) => form.querySelector(s), cal = $('[data-cal]'), slots = $('[data-slots]'), label = $('[data-slot-label]'), input = form.elements.slot;
  // "Today" in Dhaka, wherever the visitor is
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date()).split('-').map(Number), U = (a, b, c) => new Date(Date.UTC(a, b, c)), today = U(y, m - 1, d);
  let view = U(y, m - 1, 1), day = null, time = null; const lastView = U(y, m + 2, 1), fmt = (dt, o) => dt.toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
  const open = (dt) => dt > today && dt.getUTCDay() < 5;
  if (!Array.from({ length: 31 }, (_, i) => U(y, m - 1, i + 1)).some((x) => x.getUTCMonth() === m - 1 && open(x))) view = U(y, m, 1);
  const upd = () => { input.value = day && time ? `${fmt(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${time} (Dhaka time)` : ''; label.textContent = input.value || (day ? 'Now choose a time' : 'Choose a date and time above'); };
  const drawSlots = () => {
    slots.innerHTML = day ? `<b class="label">${fmt(day, { weekday: 'long', day: 'numeric', month: 'long' })}</b><span class="small">Dhaka time</span>` + TIMES.map((t) => `<button type="button" aria-pressed="${t === time}">${t}</button>`).join('') : '<p class="small">Choose a date to see times. We meet Sunday to Thursday.</p>';
  };
  const drawCal = () => {
    const Y = view.getUTCFullYear(), M = view.getUTCMonth(), n = U(Y, M + 1, 0).getUTCDate();
    $('[data-month]').textContent = fmt(view, { month: 'long', year: 'numeric' }); $('[data-prev]').disabled = view <= U(y, m - 1, 1); $('[data-next]').disabled = view >= lastView;
    cal.innerHTML = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((w) => `<small>${w}</small>`).join('') + '<span></span>'.repeat(view.getUTCDay()) + Array.from({ length: n }, (_, i) => { const dt = U(Y, M, i + 1); return `<button type="button" data-d="${i + 1}" aria-label="${fmt(dt, { weekday: 'long', day: 'numeric', month: 'long' })}" aria-pressed="${+dt === +day}" ${open(dt) ? '' : 'disabled'}>${i + 1}</button>`; }).join('');
  };
  cal.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; day = U(view.getUTCFullYear(), view.getUTCMonth(), +b.dataset.d); time = null; const k = b.dataset.d; drawCal(); drawSlots(); upd(); cal.querySelector(`[data-d="${k}"]`).focus(); window.__celestaStep?.(slots); });
  slots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; time = b.textContent; slots.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); upd(); });
  const go = (k) => { view = U(view.getUTCFullYear(), view.getUTCMonth() + k, 1); drawCal(); };
  $('[data-prev]').addEventListener('click', () => go(-1)); $('[data-next]').addEventListener('click', () => go(1));
  form.addEventListener('sent', () => { day = time = null; drawCal(); drawSlots(); upd(); });
  drawCal(); drawSlots(); upd();
}
