import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { SplitText } from 'gsap/SplitText'; import { Flip } from 'gsap/Flip'; import Lenis from 'lenis'; import 'lenis/dist/lenis.css'; import { leaveSplash } from './splash.js';
gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });
const $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, fine = matchMedia('(pointer: fine)').matches;

export async function initMotion() {
  // Smooth scrolling, kept in step with ScrollTrigger
  const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -110 } });
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  addEventListener('celesta:lock', (e) => (e.detail ? lenis.stop() : lenis.start()));
  scenes();
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]);
  await leaveSplash(lenis);

  // 1. Headlines rise line by line
  const late = root.classList.contains('shown'); // the safety timer already showed them
  $$('[data-split]').forEach((el) => {
    const hero = !!el.closest('[data-hero]'); if (late && hero) return;
    SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: hero ? 1.1 : 0.95, ease: 'expo.out', stagger: 0.09, ...(hero ? {} : { scrollTrigger: { trigger: el, start: 'top 88%', once: true } }) }) });
  });
  root.classList.add('shown');

  // 2. Hero details follow the headline, and the hero settles as you scroll past
  if (!late) { const h = $$('[data-hero-in]'); if (h.length) gsap.from(h, { y: 28, autoAlpha: 0, stagger: 0.07, delay: 0.3, clearProps: 'transform,opacity,visibility' }); const p = $$('[data-hero-pic]'); if (p.length) gsap.from(p, { clipPath: 'inset(100% 0 0 0 round 32px)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' }); }
  $$('[data-hero]').forEach((el) => gsap.to(el.querySelectorAll('.hero-row, .segs'), { y: -50, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: el, start: 'bottom 55%', end: 'bottom top', scrub: true } }));

  // 3. Card groups arrive together, one group at a time
  $$('[data-stagger]').forEach((g) => { if (g.getBoundingClientRect().top > innerHeight * 0.9) gsap.from(g.children, { y: 48, autoAlpha: 0, stagger: 0.08, clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: g, start: 'top 86%', once: true } }); });

  // 4. Photographs open up and drift
  $$('[data-zoom]').forEach((el) => gsap.from(el, { scale: 0.9, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.6 } }));
  $$('[data-parallax]').forEach((el) => gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // About page: the story lights up as you read, the paired cards meet, the portrait opens and its mark turns with the scroll
  $$('[data-read]').forEach((el) => SplitText.create(el, { type: 'words', onSplit: (s) => gsap.from(s.words, { opacity: 0.22, stagger: 0.05, duration: 0.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 } }) }));
  gsap.matchMedia().add('(min-width: 821px)', () => { $$('[data-duo]').forEach((g) => gsap.from(g.children, { x: (i) => (i ? 90 : -90), rotation: (i) => (i ? 2.5 : -2.5), ease: 'none', scrollTrigger: { trigger: g, start: 'top 95%', end: 'top 55%', scrub: 0.5 } })); });
  $$('[data-open]').forEach((el) => gsap.from(el, { clipPath: 'inset(18% 14% 18% 14% round 32px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: 0.5 } }));
  $$('[data-turn]').forEach((el) => gsap.fromTo(el, { rotation: -60 }, { rotation: 40, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));

  // Client quotes: words rise line by line when a slide opens
  const quote = (el, st) => { const q = el.querySelector('blockquote p'), s = SplitText.create(q, { type: 'lines', mask: 'lines' }), tl = gsap.timeline({ ...st, onComplete: () => s.revert() }); tl.from(s.lines, { yPercent: 110, stagger: 0.07, duration: 0.8, ease: 'expo.out' }).from(el.querySelectorAll('.qface, figcaption > span:last-child, .qresult'), { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.6, clearProps: 'transform,opacity,visibility' }, 0.1); el._tl = tl; el._s = s; };
  window.__celestaQuote = (el) => { $$('[data-qslide]').forEach((o) => { if (o._tl) { o._tl.progress(1).kill(); o._s.revert(); o._tl = null; } }); quote(el, {}); };
  $$('[data-qslide].on').forEach((el) => quote(el, { scrollTrigger: { trigger: el, start: 'top 75%', once: true } }));
  $$('[data-quotes]').forEach((r) => { if ($$('[data-qslide]', r).length === 1) gsap.from(r.querySelector('[data-qline]'), { scaleX: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: r, start: 'top 55%', once: true } }); });

  // Footer name rises letter by letter as the page ends
  $$('[data-wordmark]').forEach((w) => gsap.from(w.querySelectorAll('span'), { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.06, clearProps: 'transform', scrollTrigger: { trigger: w, start: 'top 98%', once: true } }));

  // 5. Numbers count, charts grow
  $$('[data-count]').forEach((el) => {
    const { count, pre = '', post = '' } = el.dataset, dp = (count.split('.')[1] ?? '').length, o = { v: 0 }, end = el.textContent;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: +count, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = pre + o.v.toFixed(dp) + post), onComplete: () => (el.textContent = end) }) });
  });
  $$('[data-bars], .dash [data-vbars]').forEach((c) => gsap.from(c.querySelectorAll('i'), { scaleY: 0, stagger: 0.04, duration: 0.8, clearProps: 'transform', scrollTrigger: { trigger: c, start: 'top 88%', once: true } }));
  $$('[data-hbars]').forEach((c) => gsap.from(c.querySelectorAll('i'), { scaleX: 0, stagger: 0.1, clearProps: 'transform', scrollTrigger: { trigger: c, start: 'top 88%', once: true } }));

  // 6. Client logos move steadily and pause when you point at them
  $$('[data-marquee]').forEach((m) => {
    const ul = m.firstElementChild, w = ul.scrollWidth, copy = ul.innerHTML; ul.insertAdjacentHTML('beforeend', copy + (w < innerWidth ? copy : '')); [...ul.children].slice(ul.children.length / (w < innerWidth ? 3 : 2)).forEach((li) => li.setAttribute('aria-hidden', 'true'));
    $$('img', ul).forEach((i) => (i.loading = 'eager'));
    const t = gsap.to(ul, { x: -w, duration: w / 45, ease: 'none', repeat: -1 }); ScrollTrigger.create({ trigger: m, onToggle: (s) => (s.isActive ? t.play() : t.pause()) }); m.addEventListener('mouseenter', () => gsap.to(t, { timeScale: 0, duration: 0.4 })); m.addEventListener('mouseleave', () => gsap.to(t, { timeScale: 1, duration: 0.6 }));
  });

  // 7. Questions open smoothly
  $$('[data-acc]').forEach((d) => d.querySelector('summary').addEventListener('click', (e) => {
    e.preventDefault(); const a = d.querySelector('.a'), open = d.open && !d._closing; gsap.killTweensOf(a); d._closing = open;
    if (open) gsap.to(a, { height: 0, paddingBottom: 0, duration: 0.35, onComplete: () => { d.open = false; d._closing = false; gsap.set(a, { clearProps: 'all' }); } });
    else { const h = d.open ? a.offsetHeight : 0; d.open = true; gsap.set(a, { clearProps: 'all' }); gsap.from(a, { height: h, paddingBottom: 0, duration: 0.45, clearProps: 'all' }); }
    a.style.overflow = 'hidden';
  }));

  // 8. Filters rearrange cards instead of jumping
  window.__celestaFlip = (items, run) => {
    const s = Flip.getState(items); run();
    Flip.from(s, { duration: 0.55, ease: 'power3.inOut', absolute: false, scale: false, onEnter: (e) => gsap.fromTo(e, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, clearProps: 'all' }), onComplete: () => ScrollTrigger.refresh() });
  };
  window.__celestaStep = (el) => gsap.from(el.children, { autoAlpha: 0, y: 14, stagger: 0.04, duration: 0.4, clearProps: 'all' });

  // 9. Buttons lean towards the pointer
  if (fine) $$('.cta .btn, .hero .row .btn').forEach((b) => { const x = gsap.quickTo(b, 'x', { duration: 0.5 }), y = gsap.quickTo(b, 'y', { duration: 0.5 }); b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.12); y((e.clientY - r.top - r.height / 2) * 0.25); }); b.addEventListener('pointerleave', () => { x(0); y(0); }); });

  const bar = document.querySelector('[data-progress]'); if (bar) gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.prose', start: 'top 60%', end: 'bottom 70%', scrub: 0.3 } });
  path();
  addEventListener('load', () => ScrollTrigger.refresh());
}

// The four steps light up as the arrow travels. The 3D scene reads the same progress value.
function path() {
  const sec = document.querySelector('[data-path]'); if (!sec) return; const steps = $$('.pstep', sec);
  const set = (p) => { sec.dataset.p = p; steps.forEach((s, i) => s.classList.toggle('on', p >= i / 3 - 0.02 && p > 0.005)); };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 821px)', () => { const fits = sec.offsetHeight <= innerHeight + 40; const st = ScrollTrigger.create({ trigger: sec, start: fits ? 'center center' : 'top 45%', end: fits ? '+=130%' : 'bottom 85%', pin: fits, scrub: true, refreshPriority: 1, onUpdate: (s) => set(Math.min(1, s.progress * 1.12)) }); return () => st.kill(); });
  mm.add('(max-width: 820px)', () => { const st = ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 75%', scrub: true, onUpdate: (s) => set(s.progress) }); return () => st.kill(); });
}

// 3D loads only when its section is close, and only where WebGL works.
function scenes() {
  const els = $$('[data-scene]'); if (!els.length) return;
  try { if (!document.createElement('canvas').getContext('webgl2')) return; } catch { return; }
  if (navigator.connection?.saveData) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); import('./scenes.js').then((m) => m.start(e.target)).catch((err) => console.warn('3D scene skipped:', err)); }), { rootMargin: '500px 0px' });
  els.forEach((el) => io.observe(el));
}
