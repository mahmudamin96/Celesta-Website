// WhatsApp chat window: write a message, then continue in WhatsApp (phones) or scan a QR code (computers).
const box = document.querySelector('[data-chat]');
if (box) {
  const $ = (s) => box.querySelector(s), steps = [...box.querySelectorAll('[data-step]')], msg = $('[data-msg]'), topics = [...box.querySelectorAll('[data-topic]')], openers = [...document.querySelectorAll('.wa')];
  const phone = matchMedia('(hover: none) and (pointer: coarse)'); let from = null, lib;
  const qr = () => (lib ??= import('qrcode-generator').catch((e) => { lib = null; throw e; }));
  const link = () => `${box.dataset.base}?text=${encodeURIComponent(msg.value.trim() || box.dataset.text)}`;
  const sync = () => { $('[data-go]').href = $('[data-web]').href = link(); topics.forEach((b) => b.setAttribute('aria-pressed', b.dataset.topic === msg.value)); };
  const step = (n) => steps.forEach((s) => (s.hidden = s.dataset.step !== n));
  const hours = () => { // Office hours are Dhaka time (UTC+6)
    const d = new Date(Date.now() + 6 * 36e5), h = d.getUTCHours() + d.getUTCMinutes() / 60, on = box.dataset.days.split(',').includes(String(d.getUTCDay())) && h >= +box.dataset.from && h < +box.dataset.to;
    const p = $('[data-state]'); p.dataset.hours ??= p.textContent; p.classList.toggle('on', on); p.textContent = on ? 'Open now' : `Closed now. ${p.dataset.hours}`;
  };
  const set = (on, focus = true) => {
    box.hidden = !on; openers.forEach((o) => o.setAttribute('aria-expanded', on)); document.documentElement.classList.toggle('chatting', on);
    if (on) { if (!phone.matches) qr().catch(() => {}); hours(); step('write'); sync(); (phone.matches ? $('#chat-h') : msg).focus({ preventScroll: true }); } else if (focus) from?.focus({ preventScroll: true });
  };
  openers.forEach((o) => {
    o.setAttribute('role', 'button'); o.setAttribute('aria-haspopup', 'dialog'); o.setAttribute('aria-controls', 'wa-chat'); o.setAttribute('aria-expanded', 'false'); o.setAttribute('aria-label', 'Chat on WhatsApp');
    o.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); const on = box.hidden; if (on) from = o.classList.contains('wa-menu') ? document.querySelector('.burger') : o; set(on); });
    o.addEventListener('keydown', (e) => e.key === ' ' && (e.preventDefault(), o.click()));
  });
  $('[data-chat-x]').addEventListener('click', () => set(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && !box.hidden && set(false));
  msg.addEventListener('input', sync);
  topics.forEach((b) => b.addEventListener('click', () => { msg.value = b.dataset.topic; sync(); }));
  $('[data-back]').addEventListener('click', () => { step('write'); msg.focus(); });
  $('[data-web]').addEventListener('click', () => set(false, false));
  $('[data-go]').addEventListener('click', async (e) => {
    if (phone.matches) return set(false, false);
    e.preventDefault(); const url = link(), long = url.length > 700; // very long links make a code that is hard to scan
    try {
      const { default: qrcode } = await qr(), q = qrcode(0, 'M'); q.addData(long ? box.dataset.base : url); q.make();
      $('[data-qr]').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      $('[data-scan-note]').textContent = long ? 'Point your phone camera at the code to open our chat. Your message is too long for the code, so type it there.' : 'Point your phone camera at the code. WhatsApp opens with your message ready to send.';
      step('scan'); $('[data-scan-h]').focus({ preventScroll: true });
    } catch { window.open(url, '_blank', 'noopener'); }
  });
}
