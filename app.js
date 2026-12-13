/* Builds the page from content.js. You shouldn't need to edit this file to update content. */
(() => {
  const S = window.SITE, ICONS = window.ICONS || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const initials = s => s.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const plain = s => String(s).replace(/<[^>]+>/g, '').replace(/\*/g, '');
  const stars = t => String(t).replace(/\*([^*]+)\*/g, '<span>$1</span>');
  const SAMPLE = !!S.showSampleLabels;
  const bookingSet = S.bookingUrl && !/your-link/.test(S.bookingUrl);

  /* ---------- lazy videos: load + play only while on screen ---------- */
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        if (v.dataset.auto !== 'off') v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    }
  }, { rootMargin: '200px' }) : null;
  const loopVideo = (src, cls = '', poster = '') =>
    `<video class="${cls}" data-src="${src}" ${poster ? `poster="${poster}"` : ''} muted loop playsinline preload="none"></video>`;
  const watchVideos = root => $$('video[data-src]', root).forEach(v => vio ? vio.observe(v) : (v.src = v.dataset.src));

  /* ---------- analytics: the clicks that matter (Google tag in index.html) ---------- */
  const track = (name, params) => { try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {} };
  document.addEventListener('click', e => {
    const t = e.target.closest('.js-trial');                         /* free-edit buttons go to the /trial page */
    if (t) { const sec = t.closest('section, nav, footer, .cta'); track('sample_edit_click', { location: (sec && (sec.id || sec.tagName.toLowerCase())) || 'hero' }); return; }
    const a = e.target.closest('.js-book');
    if (a) { const sec = a.closest('section, nav, footer'); track(a.id === 'heroBtn1' ? 'sample_edit_click' : 'book_call_click', { location: (sec && (sec.id || sec.tagName.toLowerCase())) || 'hero' }); return; }
    const y = e.target.closest('.ycard .thumb[data-id], #longTile');
    if (y) track('youtube_play', { video: y.dataset.id || 'stripe-documentary' });
  }, true);
  document.addEventListener('play', e => {                           /* only real players with sound, not the muted loops */
    const v = e.target; if (!v || v.tagName !== 'VIDEO' || !v.controls) return;
    const file = (v.currentSrc || v.src || '').split('/').pop().replace('.mp4', '');
    track(v.closest('#vmodal') ? 'reel_play' : v.id === 'baVideo' ? 'before_after_play' : 'testimonial_play', { video: file });
  }, true);

  /* ---------- top menu: highlight the section on screen (on phones the chip row also slides it into view) ---------- */
  const navLinks = $$('nav ul a[href^="#"]'), navUl = $('nav ul');
  const navSecs = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  let navOn = null;
  const navMark = () => {
    const y = innerHeight * 0.35; let cur = null;
    navSecs.forEach(s => { if (s.getBoundingClientRect().top <= y) cur = s; });
    if (cur && cur.getBoundingClientRect().bottom < 0) cur = null;
    const a = cur ? navLinks.find(l => l.getAttribute('href') === '#' + cur.id) : null;
    if (a === navOn) return; navOn = a;
    navLinks.forEach(l => l.classList.toggle('on', l === a));
    if (a && navUl.scrollWidth > navUl.clientWidth) navUl.scrollTo({ left: a.parentElement.offsetLeft - 16, behavior: 'smooth' });
  };
  let navRaf = 0; addEventListener('scroll', () => { if (!navRaf) navRaf = requestAnimationFrame(() => { navRaf = 0; navMark(); }); }, { passive: true });
  navMark();

  /* ---------- "Book a call" opens Calendly in a pop-up on the site (new tab if Calendly can't load) ---------- */
  let calLoading = null;
  const loadCalendly = () => calLoading || (calLoading = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
    s.onload = () => (window.Calendly ? res() : rej()); s.onerror = () => { calLoading = null; rej(); }; document.head.appendChild(s);
  }));
  window.openBooking = () => {
    if (!bookingSet) return;
    const url = S.bookingUrl + (S.bookingUrl.includes('?') ? '&' : '?') + 'hide_gdpr_banner=1';
    loadCalendly().then(() => window.Calendly.initPopupWidget({ url })).catch(() => window.open(S.bookingUrl, '_blank', 'noopener'));
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('.js-book');
    if (!a || !bookingSet || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   /* cmd/ctrl-click still opens a new tab */
    e.preventDefault(); window.openBooking();
  });
  addEventListener('message', e => {                                 /* Calendly tells the page when a call is actually booked */
    if (e.origin !== 'https://calendly.com' || !e.data || typeof e.data.event !== 'string') return;
    if (e.data.event === 'calendly.event_scheduled') track('call_booked');
    else if (e.data.event === 'calendly.date_and_time_selected') track('booking_time_picked');
  });

  /* ---------- basics ---------- */
  $$('.js-book').forEach(a => { if (bookingSet) { a.href = S.bookingUrl; a.target = '_blank'; a.rel = 'noopener'; } });
  $('#heroEyebrow').textContent = S.hero.eyebrow;
  $('#heroHead').textContent = S.hero.headline;
  $('#heroAccent').textContent = S.hero.headlineAccent;
  $('#heroIntro').innerHTML = S.hero.intro;
  $('#heroBtn1').textContent = S.hero.primaryButton;
  $('#heroBtn2').textContent = S.hero.secondaryButton;
  $('#stats').innerHTML = S.stats.map(s => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('');
  $('#ctaEmail').textContent = S.email; $('#ctaEmail').href = 'mailto:' + S.email;
  $('#footEmail').href = 'mailto:' + S.email;
  $('#footIg').href = S.instagram;
  $('#footDomain').textContent = S.domain;
  $('#company').textContent = S.company;
  $('#year').textContent = new Date().getFullYear();
  const F = S.founder || {};
  const fl = [['Instagram', F.instagram], ['YouTube', F.youtube], ['LinkedIn', F.linkedin]].filter(x => x[1]);
  $('#founderLinks').innerHTML = fl.length ? `Founder ${F.name || ''}: ` + fl.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(' · ') : '';
  if (!SAMPLE) $$('.js-sample').forEach(e => e.remove());

  /* ---------- player popup: reels with sound, screenshots full size ----------
     Not a top-layer modal on purpose: the corner robot stays visible and "watches" along. */
  const vm = $('#vmodal'), vmBox = $('#vmBox'), vmTxt = $('#vmTxt');
  let vmList = [], vmI = 0, vmLastFocus = null;
  function vmShow(i) {
    vmI = (i + vmList.length) % vmList.length;
    const it = vmList[vmI], old = $('video', vmBox);
    if (old) old.pause();
    vmBox.className = 'vm-box ' + (it.img ? 'is-img' : 'is-vid');
    vmBox.innerHTML = it.img
      ? `<img src="${it.img}" alt="${plain(it.title || '')}">`
      : `<video src="${it.video}" poster="${it.poster || ''}" controls autoplay playsinline></video>`;
    vmTxt.innerHTML = `<b>${it.title || ''}</b>${it.sub ? `<span>${it.sub}</span>` : ''}`;
    const nav = vmList.length > 1; $('#vmPrev').hidden = !nav; $('#vmNext').hidden = !nav;
  }
  function vmOpen(list, i) {
    vmList = list; vmLastFocus = document.activeElement;
    vm.show(); document.documentElement.classList.add('vm-on');
    vmShow(i); $('#vmClose').focus({ preventScroll: true });
  }
  function vmCloseNow() {
    const v = $('video', vmBox); if (v) v.pause();                     /* the pause lets the robot stop watching */
    setTimeout(() => { vmBox.innerHTML = ''; }, 60);
    vm.close(); document.documentElement.classList.remove('vm-on');
    if (vmLastFocus) vmLastFocus.focus({ preventScroll: true });
  }
  $('#vmClose').addEventListener('click', vmCloseNow);
  $('#vmPrev').addEventListener('click', () => vmShow(vmI - 1));
  $('#vmNext').addEventListener('click', () => vmShow(vmI + 1));
  vm.addEventListener('click', e => { if (e.target === vm) vmCloseNow(); });
  addEventListener('keydown', e => {
    if (!vm.open) return;
    if (e.key === 'Escape') vmCloseNow();
    else if (e.key === 'ArrowRight' && vmList.length > 1) vmShow(vmI + 1);
    else if (e.key === 'ArrowLeft' && vmList.length > 1) vmShow(vmI - 1);
  });
  document.addEventListener('click', e => {                           /* "See the screenshot" links */
    const b = e.target.closest('[data-proof]'); if (!b) return;
    vmOpen([{ img: b.dataset.proof, title: b.dataset.title || 'Screenshot from the client account' }], 0);
  });

  /* ---------- side-scrolling rows with left / right arrows ---------- */
  function rail(row) {
    const box = row.closest('.rail'), prev = $('.prev', box), next = $('.next', box);
    const upd = () => {
      const max = row.scrollWidth - row.clientWidth - 2;
      prev.disabled = row.scrollLeft <= 2; next.disabled = row.scrollLeft >= max;
      box.classList.toggle('no-scroll', max <= 0);
    };
    const go = d => row.scrollBy({ left: d * row.clientWidth * .85, behavior: 'smooth' });
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    row.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); addEventListener('load', upd);
    $$('img', row).forEach(i => i.addEventListener('load', upd));   /* widths settle once screenshots load */
    upd(); return upd;
  }

  /* ---------- reels ---------- */
  const reelItem = r => ({ video: r.video, poster: r.poster, title: r.name, sub: `${r.client} · ${r.length}` });
  $('#reelCount').textContent = S.reels.filter(r => r.row !== false).length;
  $('#reelFilter').innerHTML = S.reelFilters.map((f, i) =>
    `<button class="chip-btn" aria-pressed="${i === 0}" data-cat="${f.id}">${f.label}</button>`).join('');
  $('#reelGrid').innerHTML = S.reels.map((r, i) => r.row === false ? '' : `
    <article class="reel" data-cat="${r.category}" data-i="${i}">
      <button class="rframe" type="button" aria-label="Watch ${plain(r.name)}, ${plain(r.client)}">
        ${loopVideo(r.preview || r.video, 'pv', r.poster)}
        <span class="len">${r.length || ''}</span>
        <span class="rplay" aria-hidden="true"><i></i></span>
      </button>
      <div class="info"><b>${r.name}</b><span>${r.client}</span></div>
      <p class="desc">${r.description}</p>
    </article>`).join('');
  watchVideos($('#reelGrid'));
  const reelRail = rail($('#reelGrid'));
  $('#reelGrid').addEventListener('click', e => {
    const card = e.target.closest('.rframe') && e.target.closest('.reel'); if (!card) return;
    const shown = $$('#reelGrid .reel:not([hidden])');
    vmOpen(shown.map(c => reelItem(S.reels[+c.dataset.i])), shown.indexOf(card));
  });
  $('#reelFilter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#reelFilter button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#reelGrid .reel').forEach(c => c.hidden = !(b.dataset.cat === 'all' || c.dataset.cat === b.dataset.cat));
    $('#reelGrid').scrollTo({ left: 0 }); reelRail();
  });

  /* three real reels in the "Reels · 9:16" tile near the top */
  const BENTO = ['adam-offer', 'history-bialystok', 'aaron-bezos'].map(k => S.reels.findIndex(r => r.video.includes('/' + k + '.'))).filter(i => i >= 0);
  $('#bentoPhones').innerHTML = BENTO.map(i => { const r = S.reels[i];
    return `<button class="phone" type="button" data-i="${i}" aria-label="Watch ${plain(r.name)}">${loopVideo(r.preview || r.video, '', r.poster)}<span class="meta">${r.client.split(' · ')[0]}</span></button>`; }).join('');
  watchVideos($('#bentoPhones'));
  $('#bentoPhones').addEventListener('click', e => {
    const b = e.target.closest('.phone'); if (!b) return;
    vmOpen(BENTO.map(i => reelItem(S.reels[i])), BENTO.indexOf(+b.dataset.i));
  });

  /* ---------- YouTube ---------- */
  const BGS = ['linear-gradient(120deg,#0b0f18 0 40%,#16233f)', 'linear-gradient(120deg,#170c0b 0 40%,#45201a)', 'linear-gradient(120deg,#0b1410 0 40%,#173c30)',
               'linear-gradient(120deg,#14101b 0 40%,#35244d)', 'linear-gradient(120deg,#0d1218 0 40%,#22344a)', 'linear-gradient(120deg,#16110b 0 40%,#4a3518)'];
  $('#ytTabs').innerHTML = S.youtubeTabs.map((t, i) => `<button aria-pressed="${i === 0}" data-yt="${t.id}">${t.label}</button>`).join('');
  $('#ytGrids').innerHTML = S.youtubeTabs.map((t, ti) => `<div class="yt" id="yt-${t.id}" ${ti ? 'hidden' : ''}>` +
    S.youtube.filter(y => y.group === t.id).slice(0, 6).map((y, i) => {
      const id = (y.youtubeId || '').trim();
      const inner = id
        ? `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`
        : `${t.id === 'pod' ? `<div class="cut face f${1 + (i * 2) % 6}" style="border-radius:50% 50% 0 0"></div>` : ''}<div class="ttl">${stars(y.title)}</div><div class="grain"></div>`;
      return `<article class="ycard">
        <button class="thumb" ${id ? `data-id="${id}"` : 'disabled'} style="background:${BGS[(i + ti * 3) % BGS.length]}" aria-label="Play ${plain(y.title)}">
          ${inner}<span class="dur">${y.duration}</span><span class="play"><i></i></span>
        </button>
        <div class="info"><b>${plain(y.title)}</b><span>${y.type}</span></div>
      </article>`;
    }).join('') + '</div>').join('');
  const FL = S.featuredLongform, flId = FL && (FL.youtubeId || '').trim();
  if (flId) {
    const w = $('#longTile');
    w.innerHTML = `<button class="lt-btn" aria-label="Play ${plain(FL.title)}"><img src="https://i.ytimg.com/vi/${flId}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${flId}/hqdefault.jpg'"><span class="lt-play"><i></i></span><span class="lt-cap">${FL.label}</span></button>`;
    w.addEventListener('click', () => {
      if (w.querySelector('iframe')) return;
      w.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${flId}?autoplay=1&rel=0" title="${plain(FL.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });
  }
  $('#ytGrids').addEventListener('click', e => {
    const b = e.target.closest('.thumb[data-id]'); if (!b) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.title = b.getAttribute('aria-label');
    const box = document.createElement('div'); box.className = 'thumb playing'; box.appendChild(f);
    b.replaceWith(box);
  });
  $('#ytTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#ytTabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
    S.youtubeTabs.forEach(t => $('#yt-' + t.id).hidden = t.id !== b.dataset.yt);
  });

  /* ---------- before / after: finished showcase videos ---------- */
  const baV = $('#baVideo'), baBox = $('#baPlayer');
  let baI = 0, baSeen = false;
  $('#baPick').innerHTML = S.beforeAfter.map((b, i) => `<button class="chip-btn" aria-pressed="${i === 0}" data-i="${i}">${b.label}</button>`).join('');
  function showBA(i) {
    const d = S.beforeAfter[i]; baI = i;
    baBox.classList.remove('sound'); baV.controls = false; baV.muted = true; baV.loop = true;
    baV.poster = d.poster || ''; $('#baName').textContent = d.name;
    if (baSeen) { baV.src = d.video; baV.play().catch(() => {}); }
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!baSeen) { baSeen = true; showBA(baI); } else if (baV.muted) baV.play().catch(() => {}); }
    else if (!baV.paused) baV.pause();
  }, { rootMargin: '200px' }).observe(baBox);
  else { baSeen = true; }
  $('#baSound').addEventListener('click', () => {
    if (!baSeen) { baSeen = true; baV.src = S.beforeAfter[baI].video; }
    baBox.classList.add('sound'); baV.muted = false; baV.loop = false; baV.controls = true;
    baV.pause(); baV.currentTime = 0; baV.play().catch(() => {});    /* fresh "play" so the corner robot watches too */
  });
  baV.addEventListener('ended', () => { if (baBox.classList.contains('sound')) showBA(baI); });
  $('#baPick').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#baPick button').forEach(x => x.setAttribute('aria-pressed', x === b));
    showBA(+b.dataset.i);
  });
  showBA(0);
  $('#wave').innerHTML = [6, 14, 22, 10, 26, 18, 8, 20, 12, 24, 16, 6].map(h => `<i style="height:${h}px"></i>`).join('');

  /* ---------- results ---------- */
  const CHART = {
    growth: '<path d="M0 55 C40 52 70 46 100 36 S160 12 200 4 L200 60 L0 60Z" fill="rgba(255,77,46,.14)"/><path d="M0 55 C40 52 70 46 100 36 S160 12 200 4" fill="none" stroke="#FF4D2E" stroke-width="2"/>',
    spike: '<g fill="#262A33"><rect x="0" y="40" width="20" height="20" rx="3"/><rect x="30" y="34" width="20" height="26" rx="3"/><rect x="60" y="42" width="20" height="18" rx="3"/><rect x="90" y="30" width="20" height="30" rx="3"/><rect x="150" y="38" width="20" height="22" rx="3"/><rect x="180" y="36" width="20" height="24" rx="3"/></g><rect x="120" y="2" width="20" height="58" rx="3" fill="#FF4D2E"/>',
    line: '<path d="M0 52 L40 48 L80 40 L120 30 L160 18 L200 8" fill="none" stroke="#7FA8FF" stroke-width="2"/><circle cx="196" cy="9" r="3.5" fill="#7FA8FF"/>',
    duration: '<rect x="0" y="16" width="70" height="12" rx="6" fill="#262A33"/><rect x="0" y="38" width="170" height="12" rx="6" fill="#FF4D2E"/>',
  };
  /* each result: face + platform logo, the growth, then a slim "Now" strip with a small rising curve */
  const PLAT = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.25" fill="#fff"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 7.8v8.4l7-4.2z" fill="#fff"/></svg>',
  };
  /* growth graph: stretches to the card width at a fixed height, so it always reads as a rising line */
  const chart = i => `<div class="now-chart"><svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="nowg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4D2E" stop-opacity=".34"/><stop offset="1" stop-color="#FF4D2E" stop-opacity="0"/></linearGradient></defs>`
    + `<path d="M0 76 C70 75 120 70 165 56 S250 16 300 6 L300 80 L0 80Z" fill="url(#nowg${i})"/><path d="M0 76 C70 75 120 70 165 56 S250 16 300 6" fill="none" stroke="#FF6A3D" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><span class="tip"></span></div>`;
  $('#resultsGrid').innerHTML = S.results.map((r, i) => { const n = r.now || {}, yt = n.platform === 'youtube';
    return `
    <div class="res">${SAMPLE && r.sample ? '<span class="sample">SAMPLE RESULT</span>' : ''}
      <div class="res-top"><span class="av" style="background:${r.color}">${r.photo ? `<img src="${r.photo}" alt="">` : initials(r.client)}</span>
        <div class="res-who"><b>${r.client}</b><span>${r.detail}</span></div>${n.platform ? `<span class="plat ${n.platform}" title="${yt ? 'YouTube' : 'Instagram'}">${PLAT[n.platform] || ''}</span>` : ''}</div>
      <strong>${r.number}</strong><p>${r.label}</p>
      ${r.now ? `<div class="now"><div class="now-head"><span class="live"><i></i>Now</span><b class="now-num">${n.count}</b><span class="now-unit">${yt ? 'subscribers' : 'followers'}</span></div>${chart(i)}</div>` : `<svg viewBox="0 0 200 60" aria-hidden="true">${CHART[r.chart] || CHART.growth}</svg>`}
      ${n.note ? `<span class="now-note">${n.note}</span>` : ''}
      <div class="ba-mini"><span>${r.before || ''}</span>${r.after ? `<span>${r.after}</span>` : ''}${n.asOf ? `<span class="chk">Checked ${n.asOf}</span>` : ''}</div>
      ${r.proof ? `<button class="proof-link" type="button" data-proof="${r.proof}" data-title="${r.client}'s Instagram insights">See the screenshot →</button>` : ''}
    </div>`; }).join('');

  /* ---------- client moments ---------- */
  const M = S.moments || [];
  if (M.length && $('#momentsRow')) {
    $('#momentsRow').innerHTML = M.map((m, i) => `<button class="moment" type="button" data-i="${i}" data-who="${m.who}" data-note="${m.note}">
      <img src="${m.img}" alt="Message from ${m.who}"><span class="m-cap"><b>${m.who}</b> · ${m.note}</span></button>`).join('');
    rail($('#momentsRow'));
    $('#momentsRow').addEventListener('click', e => {
      const b = e.target.closest('.moment'); if (!b) return;
      vmOpen(M.map(m => ({ img: m.img, title: m.who, sub: m.note })), +b.dataset.i);
    });
  } else if ($('#moments')) $('#moments').hidden = true;

  /* ---------- testimonial orbit ---------- */
  const T = S.testimonials, H = S.highlight && S.highlight.video ? S.highlight : null;
  $('#tCount').textContent = T.length;
  if (H) $('#tPlay').hidden = false;
  const outer = T.slice(0, 8), inner = T.slice(8);
  const face = p => p.photo ? `<img src="${p.photo}" alt="" loading="lazy">` : `<span class="face ${p.face}"></span>`;
  function ring(el, list, offset) {
    el.innerHTML = list.map((p, k) => {
      const i = T.indexOf(p), a = (k / list.length) * Math.PI * 2 + offset;
      return `<button class="pf" style="left:${50 + 50 * Math.cos(a)}%;top:${50 + 50 * Math.sin(a)}%" data-i="${i}" aria-pressed="false" aria-label="Play testimonial from ${p.name}, ${p.role}">${face(p)}<span class="ini">${String(i + 1).padStart(2, '0')}</span></button>`;
    }).join('');
  }
  ring($('#ringOuter'), outer, -Math.PI / 2);
  ring($('#ringInner'), inner, -Math.PI / 4);
  function feature(i, play) {
    const p = i < 0 ? H : T[i], pst = p.poster || p.photo;
    $('#featPlayer').innerHTML = p.video
      ? `<video src="${p.video}" ${pst ? `poster="${pst}"` : ''} controls playsinline preload="metadata"></video>`
      : `<div class="face ${p.face}"></div><div class="pbtn"><i></i></div><span class="tc">${p.length}</span>`;
    $('#featQuote').textContent = i < 0 ? p.quote : '"' + p.quote + '"';
    $('#featMetric').textContent = p.result;
    $('#featName').textContent = p.name;
    $('#featRole').textContent = p.role;
    const av = $('#featAv');
    av.innerHTML = i < 0 ? '<img src="assets/logo-mark.png" alt="">' : p.photo ? `<img src="${p.photo}" alt="">` : initials(p.name);
    av.style.background = i < 0 ? '#14161C' : p.color;
    $('#tCore').classList.toggle('on', i < 0);
    $$('.pf').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
    if (play && p.video) $('#featPlayer video').play().catch(() => {});
  }
  $('#orbit').addEventListener('click', e => { const b = e.target.closest('.pf'); if (b) feature(+b.dataset.i, true); });
  $('#tCore').addEventListener('click', () => { if (H) feature(-1, true); });
  feature(H ? -1 : 0, false);
  if (H && S.hero.watchLink) {
    $('#heroWatchTxt').textContent = S.hero.watchLink; $('#heroWatch').hidden = false;
    $('#heroWatch').addEventListener('click', e => {
      e.preventDefault(); feature(-1, true);
      $('.feat').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- reviews wall ---------- */
  $('#rateScore').textContent = S.rating.score;
  $('#rateSrc').textContent = `from ${S.rating.count} client reviews on ${S.rating.sources}`;
  const card = r => `<div class="rv"><div class="stars">★★★★★</div><p>"${r.text}"</p><div class="who"><span class="av" style="background:#262A33">${r.anon ? '✓' : initials(r.name)}</span><div><b>${r.name}</b><span>${r.place}${SAMPLE ? ' · Sample review' : ''}</span></div></div></div>`;
  const fill = (el, list) => {
    let row = list; while (row.length < 8) row = row.concat(list);   // long enough to loop smoothly
    const h = row.map(card).join('');
    el.innerHTML = h + h.replace(/class="rv"/g, 'class="rv dup" aria-hidden="true"');
  };
  const half = Math.ceil(S.reviews.length / 2);
  fill($('#trackA'), S.reviews.slice(0, half));
  fill($('#trackB'), S.reviews.slice(half).length ? S.reviews.slice(half) : S.reviews);

  /* ---------- about the founder ---------- */
  const A = S.about, fdSec = $('#founder');
  if (A && A.enabled !== false && fdSec) {
    $('#fdPhoto').src = A.photo; $('#fdPhoto').alt = A.tag || 'Founder';
    $('#fdTag').textContent = A.tag || '';
    $('#fdHead').innerHTML = A.headline || '';
    $('#fdSteps').innerHTML = (A.steps || []).map(s => `<li><span class="fd-yr">${s.when}</span><p>${s.text}</p></li>`).join('');
    $('#fdBtn').textContent = A.button || 'Book a call';
    if (A.instagram) { $('#fdIg').href = A.instagram; $('#fdIg').textContent = A.instagramLabel || 'Instagram'; } else $('#fdIg').hidden = true;
  } else if (fdSec) fdSec.hidden = true;

  /* ---------- pricing ---------- */
  const tier = t => `
    <div class="tier ${t.recommended ? 'hot' : ''}">
      <div class="top"><span class="tag">${t.tag}</span>${t.recommended ? '<span class="badge">Recommended</span>' : ''}</div>
      <h3>${t.name}</h3>
      ${S.showPrices === false ? '' : `<div class="price"><strong>${t.price}</strong>${t.per ? `<span>${t.per}</span>` : ''}</div>`}
      <p class="for">${t.for}</p>
      <ul>${t.items.map(x => x.startsWith('+ ') ? `<li class="plus">${x.slice(2)}</li>` : `<li>${x}</li>`).join('')}</ul>
      <a class="btn ${t.recommended ? 'btn-primary' : 'btn-ghost'} js-book" href="${bookingSet ? S.bookingUrl : '#book'}" ${bookingSet ? 'target="_blank" rel="noopener"' : ''}>${t.button}</a>
    </div>`;
  $('#pkg-editing').innerHTML = S.pricing.editing.map(tier).join('');
  $('#pkg-management').innerHTML = S.pricing.management.map(tier).join('');
  $('#flow').innerHTML = S.managementSteps.map((s, i) => `<div><span class="mono">${String(i + 1).padStart(2, '0')}</span><b>${s}</b></div>`).join('');
  $('#pkgNote').textContent = S.pricingNotes.editing;
  $$('[data-pkg]').forEach(b => b.addEventListener('click', () => {
    $$('[data-pkg]').forEach(x => x.setAttribute('aria-pressed', x === b));
    const m = b.dataset.pkg === 'management';
    $('#pkg-editing').hidden = m; $('#pkg-management').hidden = !m; $('#flow').hidden = !m;
    $('#pkgNote').textContent = S.pricingNotes[b.dataset.pkg];
  }));

  /* ---------- tools + FAQ ---------- */
  $('#toolsGrid').innerHTML = S.tools.map(t => {
    const ic = ICONS[t.icon];
    const tile = ic ? `<i class="ico" style="${ic.style}">${ic.svg}</i>` : `<i class="ico" style="background:var(--panel-2)">${initials(t.name)}</i>`;
    return `<div class="tool">${tile}<b>${t.name}</b><span>${t.use}</span></div>`;
  }).join('');
  $('#faqList').innerHTML = S.faq.map((f, i) => `<details ${i ? '' : 'open'}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');

  /* ---------- hero background: slow flowing lines ---------- */
  const c = $('#heroLines'), ctx = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, t = 0, run = true, raf;
  function size() { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const N = 22;
    for (let i = 0; i < N; i++) {
      const k = i / (N - 1);
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, 'rgba(255,77,46,0)');
      g.addColorStop(.35, `rgba(255,77,46,${.12 + .4 * (1 - k)})`);
      g.addColorStop(.75, `rgba(127,168,255,${.12 + .36 * k})`);
      g.addColorStop(1, 'rgba(127,168,255,0)');
      ctx.strokeStyle = g; ctx.lineWidth = i % 6 === 0 ? 1.4 : .8;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const u = x / w;
        const y = h * (.5 + .28 * Math.sin(u * 2.2 + t * .6 + k * 1.6))
                + h * .1 * Math.sin(u * 5.1 - t * .9 + k * 3.2)
                + (k - .5) * h * .42 * (.6 + .4 * Math.sin(u * 3 + t * .3));
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  }
  function loop() { t += .004; draw(); if (run) raf = requestAnimationFrame(loop); }
  size(); draw();
  new ResizeObserver(() => { size(); draw(); }).observe(c);
  if (!still) new IntersectionObserver(([e]) => { run = e.isIntersecting; cancelAnimationFrame(raf); if (run) loop(); }).observe(c);

  /* ---------- tiny robot leaning on the top "Book a call" button (desktop): waves every few seconds ---------- */
  const navBot = $('.navbot'), botSvg = $('#walker .bot svg');
  if (navBot && botSvg) {
    navBot.innerHTML = '<span class="bot"></span>';
    const nb = navBot.firstChild; nb.appendChild(botSvg.cloneNode(true));
    if (!still) {
      const hi = () => { nb.classList.add('wave'); setTimeout(() => nb.classList.remove('wave'), 2200); };
      setTimeout(hi, 1600); setInterval(() => { if (!document.hidden) hi(); }, 9000);
    }
  }
})();
