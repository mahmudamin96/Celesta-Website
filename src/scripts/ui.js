const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function initUi() {
  // Mobile menu
  const burger = $('.burger'), menu = $('#menu'), rest = [$('main'), $('.site-foot')];
  const setMenu = (on) => {
    menu.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); rest.forEach((el) => (el.inert = on));
    document.documentElement.style.overflow = on ? 'hidden' : ''; window.dispatchEvent(new CustomEvent('celesta:lock', { detail: on }));
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  matchMedia('(min-width: 1181px)').addEventListener('change', (e) => e.matches && setMenu(false));

  // Services and Tools dropdowns for keyboard and touch
  $$('.has-sub').forEach((li) => {
    const b = $('button', li), set = (on) => { li.classList.toggle('open', on); b.setAttribute('aria-expanded', on); };
    b.addEventListener('click', () => set(!li.classList.contains('open')));
    li.addEventListener('focusout', (e) => !li.contains(e.relatedTarget) && set(false));
    document.addEventListener('pointerdown', (e) => !li.contains(e.target) && set(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menu.classList.contains('open')) { setMenu(false); burger.focus(); }
    $$('.has-sub.open').forEach((li) => { li.classList.remove('open'); $('button', li).setAttribute('aria-expanded', false); $('button', li).focus(); });
  });

  // Header: solid after scrolling, hides on the way down
  const head = $('[data-head]'); let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY; head.classList.toggle('solid', y > 80);
    if (Math.abs(y - last) > 6) { head.classList.toggle('away', y > last && y > 400 && !menu.classList.contains('open')); last = y; }
  }, { passive: true });

  // Video dialog
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const d = document.getElementById(b.dataset.open), src = d.dataset.video;
    if (src && !$('iframe', d)) { const f = document.createElement('iframe'); f.src = src; f.title = 'Introduction to Celesta'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; $('.frame', d).replaceChildren(f); $('.frame', d).style.padding = 0; }
    d.showModal();
  }));
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => (e.target === d || e.target.closest('[data-close]')) && d.close());
    d.addEventListener('close', () => $('iframe', d) && ($('iframe', d).src += ''));
  });

  // Filters and search
  $$('[data-filters]').forEach((root) => {
    const chips = $$('[data-f]', root), box = $('[data-items]', root), items = $$('[data-cat]', box), empty = $('[data-empty]', root), search = $('[data-search]', root), total = $('[data-total]', root);
    let f = 'all';
    const apply = () => {
      const q = (search?.value ?? '').trim().toLowerCase(); let n = 0;
      const run = () => { items.forEach((el) => { const ok = (f === 'all' || el.dataset.cat === f) && (!q || el.textContent.toLowerCase().includes(q)); el.hidden = !ok; n += ok; }); if (empty) empty.hidden = n > 0; if (total) total.textContent = n === 1 ? '1 result' : `${n} results`; box.dataset.on = q ? 'search' : f; };
      const flip = window.__celestaFlip; flip ? flip(items, run) : run();
    };
    chips.forEach((c) => c.addEventListener('click', () => { f = c.dataset.f; chips.forEach((x) => x.setAttribute('aria-pressed', x === c)); apply(); }));
    search?.addEventListener('input', apply);
  });

  // Table of contents highlight
  const links = $$('.toc a');
  if (links.length) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && links.forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-20% 0px -70%' });
    links.forEach((a) => { const t = document.getElementById(a.hash.slice(1)); t && io.observe(t); });
  }

  // Service guide
  const quiz = $('[data-quiz]'); if (quiz) initQuiz(quiz);
}

function initQuiz(box) {
  const Q = [
    ['Which best describes you?', [['startups', 'I am building a startup'], ['smes', 'I run a growing business'], ['enterprises', 'I lead a team in a large company'], ['government', 'I work in government or development']]],
    ['What do you need most right now?', [['money', 'Funding or financial clarity'], ['ops', 'Smoother daily operations'], ['digital', 'Better systems, AI or data'], ['research', 'Research and evidence']]],
    ['How soon do you want to start?', [['now', 'This month'], ['soon', 'In the next three months'], ['later', 'I am still exploring']]],
  ];
  const who = { startups: '/services/startups-ventures/', smes: '/services/small-medium-businesses/', enterprises: '/services/enterprises-corporations/', government: '/services/government-development-organizations/' };
  const S = { money: 'Business Readiness & Fundraising', ops: 'Operations & BPO', digital: 'Digital, AI & Data', research: 'Research & Impact' };
  const tool = { startups: ['Runway calculator', '/tools/runway/'], smes: ['BPO cost calculator', '/tools/bpo-cost/'], enterprises: ['AI ROI calculator', '/tools/ai-roi/'], government: ['Research scope estimator', '/tools/research-scope/'] };
  let i = 0, a = [];
  const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
  const draw = (focus) => {
    if (i < Q.length) {
      box.innerHTML = `<div class="row" style="justify-content:space-between"><h3 tabindex="-1">${Q[i][0]}</h3><span class="small mag">${i + 1} of ${Q.length}</span></div><div class="opts">${Q[i][1].map(([k, l]) => `<button type="button" class="opt" data-k="${k}">${l}</button>`).join('')}</div>${i ? '<div><button type="button" class="link" data-back>Back</button></div>' : ''}`;
    } else {
      const [w, need, when] = a, book = when !== 'later';
      box.innerHTML = `<div><p class="small mag">Our suggestion</p><h3 tabindex="-1">${S[need]}</h3></div><p>${book ? 'A 30-minute consultation is the quickest way to check the fit and agree a first step.' : 'Start with a free tool, then speak with an advisor when you are ready.'}</p><div class="opts"><a class="opt" href="${book ? '/book-a-consultation/' : tool[w][1]}">${book ? 'Book a Consultation' : tool[w][0]} ${arrow}</a><a class="opt" href="${who[w]}">See this service in detail ${arrow}</a></div><div><button type="button" class="link" data-reset>Start again</button></div>`;
    }
    if (focus) box.querySelector('h3').focus({ preventScroll: true });
    window.__celestaStep?.(box);
  };
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { a[i] = b.dataset.k; i++; } else if ('back' in b.dataset) i--; else { i = 0; a = []; }
    draw(true);
  });
  draw();
}
