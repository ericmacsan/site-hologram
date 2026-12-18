/* hologram · casa — comportamentos da Home e do One */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // navegação: fio de progresso e borda ao rolar
  const nav = document.querySelector('.nav');
  const prog = document.querySelector('.nav .prog');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    if (prog) prog.style.transform = `scaleX(${p})`;
    if (nav) nav.classList.toggle('scrolled', h.scrollTop > 8);
    lit();
  };

  // frase que acende palavra por palavra
  const litEls = [...document.querySelectorAll('.lit')];
  litEls.forEach(el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(t); return; }
            const s = document.createElement('span');
            s.className = 'w' + (node.dataset && node.dataset.c ? ' c-' + node.dataset.c : '');
            s.textContent = t; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  });
  function lit() {
    litEls.forEach(el => {
      const ws = el.querySelectorAll('.w');
      if (reduce) { ws.forEach(w => w.classList.add('on')); return; }
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * .82 - r.top) / (r.height + vh * .35)));
      const n = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // revelar ao rolar
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  // geometria viva: de tempos em tempos um módulo gira
  const mods = [...document.querySelectorAll('.geo .m[data-gira]')];
  if (mods.length && !reduce) {
    let i = 0;
    setInterval(() => {
      const m = mods[i % mods.length];
      m.classList.toggle('flip');
      i += 1 + Math.floor(Math.random() * 2);
    }, 1600);
  }

  // qual é o seu momento
  const opts = [...document.querySelectorAll('.opt')];
  const panels = [...document.querySelectorAll('.res [data-p]')];
  const res = document.querySelector('.res');
  function pick(o) {
    opts.forEach(x => { x.setAttribute('aria-selected', x === o); x.tabIndex = x === o ? 0 : -1; });
    const k = o.dataset.k;
    panels.forEach(p => { p.hidden = p.dataset.p !== k; if (!p.hidden) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); } });
    if (res) res.className = 'res ' + k;
    const c = getComputedStyle(document.documentElement);
    if (res) { res.style.setProperty('--c', c.getPropertyValue('--' + k)); res.style.setProperty('--c-c', c.getPropertyValue('--' + k + '-c')); res.style.setProperty('--c-p', c.getPropertyValue('--' + k + '-p')); }
    opts.forEach(x => x.style.setProperty('--c-c', c.getPropertyValue('--' + x.dataset.k + '-c')));
  }
  opts.forEach((o, i) => {
    o.addEventListener('click', () => pick(o));
    o.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const n = opts[(i + (e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length];
        n.focus(); pick(n);
      }
    });
  });
  if (opts.length) pick(opts[0]);
})();

/* vitrine de projetos: cada projeto sobe e cobre o anterior durante a rolagem */
(() => {
  const track = document.querySelector('.obras-track'); if (!track) return;
  const obras = [...track.querySelectorAll('.obra')], n = obras.length;
  const cats = [...track.querySelectorAll('.obras-cats li')], cnt = track.querySelector('.obras-count b');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), eo = x => 1 - Math.pow(1 - x, 3);
  let act = -1, tick = false;
  function playOnly(i) {
    obras.forEach((o, k) => o.querySelectorAll('video').forEach(v => {
      if (k === i || k === i + 1) { if (v.preload === 'none') v.preload = 'auto'; }
      if (k === i) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
    }));
  }
  function setActive(i) {
    if (i === act) return; act = i;
    cnt.textContent = String(i + 1).padStart(2, '0');
    const c = obras[i].dataset.cat; cats.forEach(li => li.classList.toggle('on', li.dataset.cat === c));
    playOnly(i);
  }
  function frame() {
    tick = false;
    const r = track.getBoundingClientRect(), vh = innerHeight;
    const span = r.height - track.querySelector('.obras-pin').offsetHeight - vh * .25; const p = cl(-r.top / Math.max(1, span));
    const f = p * (n - 1); // posição contínua entre projetos
    obras.forEach((o, i) => {
      const e = i === 0 ? 1 : eo(cl(f - (i - 1)));           // entrada
      const cov = cl(f - i);                                    // coberto pelo seguinte
      o.style.transform = i === 0 ? `scale(${1 - .06 * cov})` : `translate3d(0,${(1 - e) * 100}%,0) scale(${1 - .06 * cov})`;
      o.style.setProperty('--dim', (cov * .55).toFixed(3));
      const loc = f - i; // parallax das peças
      o.querySelectorAll('.pc').forEach((pc, k) => { pc.style.transform = `translate3d(0,${(-loc * (18 + k * 16)).toFixed(1)}px,0) rotate(${((k % 2 ? 1 : -1) * (1.2 + k * .6) * (1 - e)).toFixed(2)}deg)`; });
    });
    setActive(Math.round(cl(f, 0, n - 1)));
  }
  if (RM) { obras.forEach(o => o.querySelectorAll('video').forEach(v => v.removeAttribute('loop'))); setActive(0); return; }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame);
  const vis = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) obras.forEach(o => o.querySelectorAll('video').forEach(v => v.pause())); else playOnly(act); }));
  vis.observe(track);
  frame();
})();
