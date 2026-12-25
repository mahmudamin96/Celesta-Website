import gsap from 'gsap';

// Waits for the welcome intro to finish (or for a tap, key or scroll), then opens the page.
// Resolves as the curtain starts to lift, so the hero headline can rise behind it.
export async function leaveSplash(lenis) {
  const root = document.documentElement, el = document.querySelector('[data-splash]');
  if (!el || !root.classList.contains('has-splash')) return;
  lenis.stop();
  let skip; const skipped = new Promise((r) => { skip = () => r(true); });
  const wheel = (e) => { e.preventDefault(); skip(); }, off = new AbortController(), o = { signal: off.signal };
  el.addEventListener('pointerdown', skip, o); addEventListener('keydown', skip, o); addEventListener('wheel', wheel, { ...o, passive: false }); addEventListener('touchmove', wheel, { ...o, passive: false });
  const intro = async () => {
    while (!root.classList.contains('splash-go')) await new Promise((r) => setTimeout(r, 30));
    await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))); await new Promise((r) => setTimeout(r, 250));
  };
  const fast = await Promise.race([skipped, intro()]);
  if (!root.classList.contains('has-splash')) { off.abort(); lenis.start(); return; } // the safety timer got here first
  window.__splashOut = true;
  const done = () => { root.classList.remove('has-splash', 'splash-go'); el.classList.add('done'); off.abort(); lenis.start(); };
  const [back, front] = el.querySelectorAll('.splash-bg path'), logo = el.querySelector('.splash-logo'), home = document.querySelector('.site-head .logo img');
  const curtain = (path) => { const s = { y: 100, c: 0 }, draw = () => path.setAttribute('d', `M0 0H100V${s.y}Q50 ${s.y + s.c} 0 ${s.y}Z`); return [s, draw]; };
  const tl = gsap.timeline({ onComplete: done }), a = logo.getBoundingClientRect(), b = home.getBoundingClientRect();
  tl.to('.splash-line, .splash-glow', { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 0);
  if (b.width && b.bottom > 0) tl.to(logo, { x: b.left - a.left, y: b.top - a.top, scale: b.width / a.width, transformOrigin: '0 0', duration: 1, ease: 'expo.inOut' }, 0.05);
  else tl.to(logo, { autoAlpha: 0, y: -40, duration: 0.4 }, 0);
  [[front, 0.15], [back, 0.27]].forEach(([p, at]) => { const [s, draw] = curtain(p); tl.to(s, { y: 0, duration: 0.95, ease: 'power3.inOut', onUpdate: draw }, at).to(s, { keyframes: { c: [0, -26, 0] }, duration: 0.95, ease: 'none' }, at); });
  if (fast) tl.timeScale(1.5);
  await new Promise((r) => setTimeout(r, fast ? 200 : 350));
}
