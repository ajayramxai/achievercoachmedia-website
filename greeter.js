/* The walking AI greeter just above the stats line. It walks, stops, looks at the visitor, waves or does namaste,
   and pops one message at a time. Messages live in content.js (greeter.messages). You shouldn't need to edit this file. */
(() => {
  const S = window.SITE, G = S.greeter;
  const strip = document.getElementById('walker');
  if (!G || !G.enabled || !G.messages || !G.messages.length || !strip) { if (strip) strip.remove(); return; }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bot = strip.querySelector('.bot'), bub = strip.querySelector('.gbubble'), txt = bub.querySelector('.gtxt');
  const emo = strip.querySelector('.gemoji');
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let active = true, x = 0, stop = false;

  /* only run while the hero is on screen and the tab is visible */
  new IntersectionObserver(([e]) => { active = e.isIntersecting; }, { threshold: 0 }).observe(strip);
  const waitActive = async () => { while (!active || document.hidden) await sleep(400); };

  const W = () => strip.clientWidth, BW = () => bot.offsetWidth;
  /* desktop: it lives in the empty space above the stats, from the "Since 2021" column to the right edge
     (so it never covers the buttons). Phones: its own strip, full width. */
  function range() {
    const st = document.querySelectorAll('#stats .stat'), sr = strip.getBoundingClientRect();
    if (getComputedStyle(strip).position === 'absolute' && st.length > 1) {
      const lo = st[1].getBoundingClientRect().left - sr.left + 8, hi = st[st.length - 1].getBoundingClientRect().right - sr.left - BW();
      return [lo, Math.max(lo, hi)];
    }
    return [0, W() - BW()];
  }
  const at = f => { const [lo, hi] = range(); return lo + f * (hi - lo); };
  const place = px => { x = px; bot.style.transform = `translateX(${px}px)`; };
  const setState = (...cls) => { bot.className = 'bot ' + cls.join(' '); };

  async function walkTo(target) {
    const [lo, hi] = range(); target = Math.max(lo, Math.min(hi, target));
    if (still) { place(target); return; }
    const dir = target > x ? 1 : -1;
    setState('walking', dir > 0 ? 'look-r' : 'look-l');
    let last = performance.now();
    await new Promise(res => {
      const step = now => {
        if (stop) return res();
        const dt = Math.min(64, now - last); last = now;
        if (active && !document.hidden) {
          const nx = x + dir * 0.115 * dt;                       /* ~115 px a second */
          if ((dir > 0 && nx >= target) || (dir < 0 && nx <= target)) { place(target); return res(); }
          place(nx);
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function showBubble(m) {
    txt.innerHTML = m.text;
    bub.classList.toggle('link', !!m.link);
    bub.dataset.link = m.link || '';
    bub.hidden = false;
    const bw = bub.offsetWidth, w = W(), b = BW();
    let left = x + b + 10;                                          /* to the right of the bot... */
    let side = 'r';
    if (left + bw > w) { left = x - bw - 10; side = 'l'; }          /* ...or to the left if it doesn't fit */
    if (left < 0) { left = Math.max(0, Math.min(w - bw, x + b / 2 - bw / 2)); side = 'top'; }
    bub.style.left = left + 'px';
    bub.dataset.side = side;
    bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop');
  }
  const hideBubble = () => { bub.classList.remove('pop'); bub.classList.add('out'); return sleep(260).then(() => { bub.hidden = true; bub.classList.remove('out'); }); };

  bub.addEventListener('click', () => {
    const l = bub.dataset.link; if (!l) return;
    if (l === 'book') { if (window.openBooking) window.openBooking(); else if (S.bookingUrl) window.open(S.bookingUrl, '_blank', 'noopener'); return; }
    const el = document.querySelector(l); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* where it stops: fractions of the strip width, in turn */
  const SPOTS = [0.72, 0.52, 0.8, 0.6, 0.36, 0.55, 0.22, 0.45];

  async function run() {
    await sleep(900);
    place(still ? at(0.72) : range()[1] + BW());                    /* walks in from the right */
    bot.style.opacity = 1;
    let i = 0;
    while (!stop) {
      await waitActive();
      const m = G.messages[i % G.messages.length];
      await walkTo(at(SPOTS[i % SPOTS.length]));
      setState('facing', m.gesture || '');                            /* turns to the visitor */
      emo.textContent = m.gesture === 'namaste' ? '🙏' : m.gesture === 'wave' ? '👋' : '';
      emo.classList.toggle('on', !!emo.textContent);
      await sleep(still ? 0 : 350);
      showBubble(m);
      await sleep(m.hold || 3800);
      await hideBubble();
      emo.classList.remove('on');
      setState('facing');
      await sleep(still ? 900 : 500);
      i++;
    }
  }
  run();
})();
