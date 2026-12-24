// Client quotes: next, previous, swipe and a timed line that pauses on hover, focus, off screen, or with the button.
const root = document.querySelector('[data-quotes]'), slides = root ? [...root.querySelectorAll('[data-qslide]')] : [];
if (slides.length > 1) {
  const TIME = 9000, still = matchMedia('(prefers-reduced-motion: reduce)').matches, pause = root.querySelector('[data-qpause]'), num = root.querySelector('[data-qn]');
  let at = 0, t = 0, last = 0, stopped = still, hover = false, seen = false;
  const line = () => slides[at].querySelector('[data-qline]'), draw = () => (line().style.transform = `scaleX(${stopped ? 1 : Math.min(1, t / TIME)})`);
  const go = (n) => {
    at = (n + slides.length) % slides.length; t = 0;
    slides.forEach((s, i) => { const on = i === at; s.classList.toggle('on', on); s.inert = !on; on ? s.removeAttribute('aria-hidden') : s.setAttribute('aria-hidden', 'true'); });
    num.textContent = String(at + 1).padStart(2, '0'); draw(); window.__celestaQuote?.(slides[at]);
  };
  const live = () => num.closest('p').setAttribute('aria-live', stopped ? 'polite' : 'off');
  const stop = (v) => { stopped = v; pause.setAttribute('aria-pressed', v); pause.setAttribute('aria-label', v ? 'Play slides' : 'Pause slides'); draw(); live(); };
  root.querySelector('[data-qnext]').addEventListener('click', () => go(at + 1)); root.querySelector('[data-qprev]').addEventListener('click', () => go(at - 1)); pause.addEventListener('click', () => { t = 0; stop(!stopped); });
  const panel = root.querySelector('.qpanel'); panel.addEventListener('pointerenter', (e) => (hover = e.pointerType === 'mouse')); panel.addEventListener('pointerleave', () => (hover = false));
  let x = null, y = 0; panel.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true }); panel.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx < 0 ? 1 : -1)); });
  const tick = (n) => { if (!seen) return; const d = Math.min(100, n - last); last = n; if (!stopped && !hover && !root.querySelector('.qpanel :focus-visible')) { t += d; t >= TIME ? go(at + 1) : draw(); } requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) { last = performance.now(); requestAnimationFrame(tick); } }, { threshold: 0.35 }).observe(root);
  stop(still);
}
