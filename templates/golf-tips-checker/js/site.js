(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header + menu */
  const onScroll = () => root.classList.toggle('stuck', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = open => { root.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width:1081px)').addEventListener('change', e => e.matches && setMenu(false));

  /* entrances */
  const seen = (els, fn, opt) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opt); els.forEach(el => io.observe(el)); };
  const risers = $$('.split-h,.folder,.v-pic,blockquote,.follow-t,.ticks,.vip-buy,.b,.plan,.call,.season-top,.season-low');
  risers.forEach(el => el.classList.add('rise'));
  seen(risers, el => el.classList.add('in'), { rootMargin: '0px 0px -8% 0px' });
  seen($$('.chart'), el => el.classList.add('seen'), { threshold: .25 });

  /* statement lights up word by word as it scrolls through */
  const say = $('.reveal-words');
  if (say && !calm) {
    const wrapText = n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.append(s); }); n.replaceWith(f); } else if (n.classList.contains('pic')) n.classList.add('w'); else [...n.childNodes].forEach(wrapText); };
    [...say.childNodes].forEach(wrapText);
    const words = $$('.w', say);
    const light = () => { const r = say.getBoundingClientRect(), k = (innerHeight * .88 - r.top) / (r.height + innerHeight * .28); words.forEach((w, i) => w.classList.toggle('on', i / words.length < k)); };
    addEventListener('scroll', light, { passive: true }); addEventListener('resize', light); light();
  }

  /* hero parallax */
  const par = $$('[data-par]');
  if (par.length && !calm) addEventListener('scroll', () => { if (scrollY < 1200) par.forEach(p => p.style.transform = `translateY(${scrollY * -p.dataset.par * 3}px)`); }, { passive: true });

  /* how it works: tabs drive the shot across the hole */
  const tabs = $$('.holes [role=tab]');
  if (tabs.length) {
    const live = $('.shot.live'), stops = [0.002, .36, .69, 1]; let touched = false;
    const go = (i, focus) => {
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = i !== j; });
      $$('.pin').forEach((p, j) => p.classList.toggle('on', j === i)); live.style.setProperty('--p', stops[i]); if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => { t.addEventListener('click', () => { touched = true; go(i); });
      t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); touched = true; go((i + d + tabs.length) % tabs.length, true); } }); });
    go(0);
    if (!calm) seen([$('.course-map')], () => [1, 2, 3].forEach(i => setTimeout(() => touched || go(i), i * 2600)), { threshold: .45 });
  }

  /* season chart hover, touch and arrow keys */
  $$('.chart').forEach(c => {
    const pts = JSON.parse($('script', c).textContent), svg = $('svg', c), box = $('.chart-in', c), tip = $('.tip', c), cur = $('.cur', c), W = +c.dataset.w, H = +c.dataset.h; let at = pts.length - 1;
    const sgn = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2);
    const show = i => { at = i; const [x, y, e, p, t] = pts[i], k = box.clientWidth / W; cur.removeAttribute('hidden'); $('line', cur).setAttribute('x1', x); $('line', cur).setAttribute('x2', x); $('circle', cur).setAttribute('cx', x); $('circle', cur).setAttribute('cy', y);
      tip.replaceChildren(Object.assign(document.createElement('b'), { textContent: e }), i ? `${sgn(p)} pts, running total ${sgn(t)}` : 'Running total 0.00'); tip.hidden = false;
      const w = tip.offsetWidth; tip.style.transform = `translate(${Math.min(Math.max(0, x * k - w / 2), box.clientWidth - w)}px,${Math.min(y * k + 18, H * k - 50)}px)`; };
    const hide = () => { cur.setAttribute('hidden', ''); tip.hidden = true; };
    const from = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W; let b = 0; pts.forEach((p, i) => { if (Math.abs(p[0] - x) < Math.abs(pts[b][0] - x)) b = i; }); show(b); };
    svg.addEventListener('pointermove', from); svg.addEventListener('pointerdown', from); svg.addEventListener('pointerleave', hide);
    const sc = $('.chart-scroll', c); sc.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(Math.max(0, Math.min(pts.length - 1, at + d))); sc.scrollLeft = pts[at][0] * box.clientWidth / W - sc.clientWidth / 2; } }); sc.addEventListener('blur', hide);
  });

  /* tip sheet search + sort */
  const rows = $('.rows.full');
  if (rows) {
    const items = $$('li', rows), press = (b) => $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('[data-sort]').forEach(b => b.addEventListener('click', () => { press(b); const k = b.dataset.sort, o = k === 't' ? 'h' : 't'; items.sort((a, z) => z.dataset[k] - a.dataset[k] || z.dataset[o] - a.dataset[o]).forEach((li, i) => { rows.append(li); $('.pos', li).textContent = i + 1; }); }));
    $('.find input').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); let n = 0; items.forEach(li => { li.hidden = !li.dataset.name.includes(q); n += !li.hidden; }); $('.none').hidden = n > 0; });
  }
  /* event filter */
  $$('[data-filter] button').forEach(b => b.addEventListener('click', () => { $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.events li').forEach(li => li.hidden = b.dataset.f !== 'all' && li.dataset.f !== b.dataset.f); }));
  /* sortable table */
  $$('.sortable').forEach(t => $$('thead button', t).forEach(b => b.addEventListener('click', () => { const th = b.closest('th'), i = th.cellIndex, asc = th.getAttribute('aria-sort') === 'descending'; $$('th', t).forEach(h => h.removeAttribute('aria-sort')); th.setAttribute('aria-sort', asc ? 'ascending' : 'descending'); const v = r => parseFloat(r.cells[i].textContent); $$('tbody tr', t).sort((a, z) => asc ? v(a) - v(z) : v(z) - v(a)).forEach(r => t.tBodies[0].append(r)); })));

  /* each way dead heat calculator */
  const calc = $('.calc');
  if (calc) {
    const val = id => parseFloat($('#' + id).value), gbp = n => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
    const run = () => {
      const pos = val('pos'), tied = val('tied'), places = val('places'), t = val('terms'), odds = val('on') / val('od'), stake = val('stake');
      const out = $('.c-n'), sub = $('.c-p'), why = $('.c-x'), viz = $('.c-viz');
      if (![pos, tied, places].every(n => Number.isInteger(n) && n >= 1) || !isFinite(odds) || odds < 0 || !(stake >= 0)) { out.textContent = '–'; sub.textContent = ''; viz.replaceChildren(); why.textContent = 'Check the numbers: positions, players and places need to be whole numbers of 1 or more.'; return; }
      const paid = Math.max(0, Math.min(tied, places - pos + 1)), win = pos === 1 ? stake * (odds + 1) / tied : 0, place = stake * (paid / tied) * (odds / t + 1), total = win + place, cost = stake * 2;
      out.textContent = gbp(total); sub.textContent = `${total >= cost ? 'Profit' : 'Loss'} of ${gbp(Math.abs(total - cost))} on a ${gbp(cost)} bet`; $('#st-n').textContent = `${gbp(stake)} each way costs ${gbp(cost)}.`;
      const last = Math.min(Math.max(places, pos + tied - 1), 16); viz.replaceChildren(...Array.from({ length: last }, (_, i) => { const el = document.createElement('i'), n = i + 1; el.textContent = n; if (n <= places) el.classList.add('pd'); if (n >= pos && n < pos + tied) el.classList.add('me'); if (n === places + 1) el.classList.add('cut'); return el; }));
      why.textContent = !paid ? `${ord(pos)} is outside the ${places} paid places, so nothing comes back.` : (pos === 1 ? `Win part ${gbp(win)}${tied > 1 ? `, shared between ${tied}` : ''}. ` : '') + (paid < tied ? `Place dead heat ${paid}/${tied}: ${paid} paid place${paid > 1 ? 's' : ''} shared between ${tied} players.` : `Place part ${gbp(place)}, paid in full.`);
    };
    calc.addEventListener('input', run); calc.addEventListener('submit', e => e.preventDefault()); run();
  }

  /* forms: set data-endpoint on each form to the address that receives it */
  $$('.form').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault(); const st = $('.f-st', f);
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (!f.dataset.endpoint) { st.textContent = 'This form is not connected yet, so nothing was sent. Please message @GolfTipsChecker on X.'; return; }
    try { const r = await fetch(f.dataset.endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; f.reset(); st.textContent = 'Sent. Thank you, we will be in touch.'; }
    catch { st.textContent = 'That did not send. Please try again, or message @GolfTipsChecker on X.'; }
  }));
})();
