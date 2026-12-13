/* The corner companion: the same robot as the hero greeter. Once the visitor scrolls past the top it sits in the
   bottom-right corner. Point at (or tap) a testimonial, result, reel, video or plan and it rests its chin on its hands
   and says one line about it. When a video plays it turns and watches with popcorn. Lines live in content.js
   (buddy.lines). Visitors can hide it with the small x. You shouldn't need to edit this file. */
(() => {
  const S = window.SITE, B = S.buddy;
  const src = document.querySelector('#walker .bot svg');
  if (!B || !B.enabled || !src) return;
  try { if (localStorage.getItem('acm-buddy-off') === '1') return; } catch (e) {}

  const L = B.lines || {};
  const touch = matchMedia('(hover: none)').matches;
  const fill = (t, o) => (t || '').replace(/\{(\w+)\}/g, (_, k) => o[k] == null ? '' : o[k]);
  const txt = (root, sel) => ((root.querySelector(sel) || {}).textContent || '').trim();
  const lower1 = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;

  /* ---------- build it ---------- */
  const el = document.createElement('div');
  el.className = 'buddy';
  el.innerHTML = '<div class="bbubble" hidden aria-live="polite"></div>' +
    '<div class="bot idle" aria-hidden="true"><span class="gemoji"></span></div>' +
    '<button class="bclose" type="button" aria-label="Hide the helper">×</button>';
  const bot = el.querySelector('.bot'), bub = el.querySelector('.bbubble'), emo = el.querySelector('.gemoji');
  bot.appendChild(src.cloneNode(true));
  document.body.appendChild(el);

  /* Netlify's free-plan "Powered by Netlify" pill sits in the same corner: stand on top of it instead of behind it.
     The pill is the visible part (clip-path) of a fixed iframe at bottom-right; if it ever goes away, so does the lift. */
  let badge = null;
  const fitBadge = () => {
    if (!badge || !badge.isConnected) { el.style.removeProperty('bottom'); return; }
    const h = badge.offsetHeight, y = +((/M\s*[\d.]+\s+([\d.]+)/.exec(badge.style.clipPath || '') || [])[1] || 3);
    if (!h || h > 120) return;                                          /* badge opened into its big card: stay put */
    el.style.bottom = Math.max(16, Math.round(h - y - 6)) + 'px';     /* feet just on the pill (svg has ~6px under the feet) */
  };
  const hook = () => {
    const f = document.getElementById('nl-badge-frame'); if (!f || f === badge) return !!f;
    badge = f; fitBadge();
    new MutationObserver(fitBadge).observe(f, { attributes: true, attributeFilter: ['style'] });   /* it settles to its final size after load */
    return true;
  };
  if (!hook()) {
    const mo = new MutationObserver(() => { if (hook()) mo.disconnect(); });
    mo.observe(document.body, { childList: true });
    setTimeout(() => mo.disconnect(), 20000);
  }
  addEventListener('resize', fitBadge);

  let on = false, dead = false, watching = null, busyUntil = 0, hideT = 0, helloDone = false;
  const pose = p => { bot.className = 'bot ' + p; };

  /* eyes (and a little head lean) turn toward whatever it is talking about or watching */
  function look(target) {
    if (!target || !target.getBoundingClientRect) { bot.style.removeProperty('--ex'); bot.style.removeProperty('--ey'); return; }
    const r = target.getBoundingClientRect(), b = bot.getBoundingClientRect();
    const dx = r.left + r.width / 2 - (b.left + b.width / 2), dy = r.top + r.height / 2 - (b.top + b.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    bot.style.setProperty('--ex', (dx / d * 3.6).toFixed(2) + 'px');
    bot.style.setProperty('--ey', (dy / d * 2.6 - .4).toFixed(2) + 'px');
    bot.style.setProperty('--lean', (dx < 0 ? -7 : 7) + 'deg');
  }

  function say(html, p, target, hold) {
    if (!html || dead) return;
    clearTimeout(hideT);
    look(target); pose(p);
    emo.classList.remove('on');
    bub.innerHTML = html; bub.hidden = false;
    bub.classList.remove('pop', 'out'); void bub.offsetWidth; bub.classList.add('pop');
    busyUntil = Date.now() + 4500;                                   /* never chatty: one line every ~4.5 s at most */
    hideT = setTimeout(() => {
      bub.classList.add('out');
      setTimeout(() => { bub.hidden = true; bub.classList.remove('out'); }, 260);
      if (!watching) { pose('idle'); look(null); }
    }, hold || 3600);
  }

  /* ---------- show it once the visitor scrolls past the top ---------- */
  function setOn(v) {
    if (dead || v === on) return;
    on = v; el.classList.toggle('on', v);
    if (!v) { bub.hidden = true; return; }
    if (!helloDone) { helloDone = true; setTimeout(() => on && !watching && say(touch ? L.helloTouch : L.hello, 'wave', null, 4200), 700); }
  }
  const hero = document.querySelector('.hero-band');
  if (hero) new IntersectionObserver(([e]) => setOn(e.intersectionRatio < .2 && e.boundingClientRect.top < 0), { threshold: [0, .2, .5] }).observe(hero);
  else setOn(true);

  /* ---------- what it can talk about (first match wins) ---------- */
  const RULES = [
    ['.pf', t => { const p = S.testimonials[+t.dataset.i]; return p && fill(L.testimonial, { name: p.name, role: lower1(p.role), result: p.result }); }, 'each'],
    ['#tCore', () => L.highlight, 'once'],
    ['.js-book', () => L.book, 'once'],
    ['#resultsGrid .res', t => fill(L.result, { client: txt(t, '.who b'), number: txt(t, 'strong'), label: txt(t, 'p') }), 'each'],
    ['#reelGrid .reel', t => fill(L.reel, { name: txt(t, '.info b'), desc: txt(t, '.desc') }), 'each'],
    ['.ycard', t => fill(L.youtube, { title: txt(t, '.info b'), type: txt(t, '.info span') }), 'each'],
    ['#longTile', () => L.longform, 'once'],
    ['#baPlayer', () => L.beforeAfter, 'once'],
    ['.moment', t => fill(L.moment, { who: t.dataset.who, note: t.dataset.note }), 'each'],
    ['.tier', t => t.classList.contains('hot') ? L.tierRecommended : fill(L.tier, { name: txt(t, 'h3'), price: txt(t, '.price strong'), per: txt(t, '.price span') }), 'each'],
    ['.t-num', () => L.clips, 'once'],
    ['.fd-photo', () => L.founder, 'once'],
  ];
  const match = node => {
    if (!node || !node.closest || el.contains(node)) return null;
    for (const r of RULES) { const t = node.closest(r[0]); if (t) return { t, r }; }
    return null;
  };
  const seen = new WeakSet(), seenOnce = new Set();
  function react(t, r) {
    if (!on || dead || watching) return;
    const done = r[2] === 'once' ? seenOnce.has(r[0]) : seen.has(t);
    if (done || Date.now() < busyUntil) return;
    const html = r[1](t); if (!html) return;
    r[2] === 'once' ? seenOnce.add(r[0]) : seen.add(t);
    say(html, 'think', t);
  }

  if (!touch) {                                                      /* mouse: after it rests ~0.6 s on something */
    let cur = null, dwell = 0;
    document.addEventListener('mouseover', e => {
      const m = match(e.target), t = m && m.t;
      if (t === cur) return;
      cur = t; clearTimeout(dwell);
      if (m) dwell = setTimeout(() => react(m.t, m.r), 600);
    });
  } else {                                                           /* phones: on tap (video taps go to "watching") */
    document.addEventListener('click', e => {
      if (e.target.closest('.pf,#tCore,.ycard .thumb,#longTile,.reel .rframe,.phone,.moment,#baSound,[data-proof],#vmodal')) return;
      const m = match(e.target); if (m) react(m.t, m.r);
    });
  }

  /* ---------- watching videos with the visitor ---------- */
  function watch(target) {
    if (!on || dead) return;
    watching = target; clearTimeout(hideT);
    bub.hidden = true;
    look(target); pose('watch');
    emo.textContent = '🍿'; emo.classList.add('on');
  }
  function unwatch(ended) {
    if (!watching) return;
    watching = null; emo.classList.remove('on');
    if (ended && L.watchEnd) say(L.watchEnd, 'wave', null, 3600); else { pose('idle'); look(null); }
  }
  const isPlayer = v => v && v.tagName === 'VIDEO' && v.controls;    /* only real players, not the muted loops */
  document.addEventListener('play', e => { if (isPlayer(e.target)) watch(e.target.closest('.player') || e.target); }, true);
  document.addEventListener('pause', e => { if (isPlayer(e.target) && !e.target.ended) unwatch(false); }, true);
  document.addEventListener('ended', e => { if (isPlayer(e.target)) unwatch(true); }, true);

  /* YouTube plays inside an iframe we can't listen to: watch while it stays on screen, up to 2 minutes */
  let ytT = 0;
  const ytIO = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting && watching === en.target) { unwatch(false); ytIO.unobserve(en.target); }
  }));
  document.addEventListener('click', e => {
    const t = e.target.closest('.ycard .thumb[data-id], #longTile'); if (!t) return;
    const box = t.closest('.ycard') || t;
    setTimeout(() => { watch(box); ytIO.observe(box); }, 250);
    clearTimeout(ytT); ytT = setTimeout(() => { if (watching === box) unwatch(false); }, 120000);
  }, true);

  /* keep the eyes on the video while the page scrolls */
  let raf = 0;
  addEventListener('scroll', () => { if (watching && !raf) raf = requestAnimationFrame(() => { raf = 0; look(watching); }); }, { passive: true });

  /* ---------- the little x ---------- */
  el.querySelector('.bclose').addEventListener('click', () => {
    try { localStorage.setItem('acm-buddy-off', '1'); } catch (e) {}
    dead = true; on = false; el.remove();
  });
})();
