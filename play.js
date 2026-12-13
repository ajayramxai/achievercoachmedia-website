/* "Play the edit" — opens the Stop the Scroll game (/play/) full screen over the site, with a close button.
   Any link with class "js-play" opens it. The game itself lives in play/index.html
   (built from Claude Main/Games/Stop the Scroll/stop-the-scroll.html by build.py). */
(function () {
  var css = '.playov{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;background:#0C0B0A;' +
    'padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}' +
    '.playov[hidden]{display:none}' +
    '.playov-bar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.playov-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;height:46px;padding:0 10px 0 16px;border-bottom:1px solid #2C2824;' +
    'font:500 11px "Geist Mono",ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:#9C948A}' +
    '.playov-x{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px;border-radius:999px;border:1px solid #2C2824;background:#1A1715;color:#F4F1EB;' +
    'font:600 12px "Geist",system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer}' +
    '.playov-x:hover{border-color:#9C948A}.playov-x span{font-size:18px;line-height:1}' +
    '.playov iframe{flex:1;min-height:0;width:100%;border:0;display:block;background:#0C0B0A}' +
    'nav ul a.nav-play{color:#FF8A3D;font-weight:500}nav ul a.nav-play:hover{color:#FFC24A}' +
    '@media (max-width:1060px){nav ul a.nav-play{border-color:#FF4D2E;color:#FF8A3D}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var ov = null, frame = null, lastFocus = null;
  var track = function (name, params) { try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {} };

  function build() {
    ov = document.createElement('div');
    ov.className = 'playov'; ov.hidden = true;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Stop the Scroll, the editing game');
    ov.innerHTML = '<div class="playov-bar"><span>The editing game</span>' +
      '<button type="button" class="playov-x" aria-label="Close the game"><span aria-hidden="true">×</span>Close</button></div>';
    document.body.appendChild(ov);
    ov.querySelector('.playov-x').addEventListener('click', close);
  }
  function open(from) {
    if (!ov) build();
    if (!ov.hidden) return;
    lastFocus = document.activeElement;
    frame = document.createElement('iframe');
    frame.src = 'play/'; frame.title = 'Stop the Scroll'; frame.allow = 'autoplay; fullscreen';
    ov.appendChild(frame);
    ov.hidden = false; document.documentElement.style.overflow = 'hidden';
    frame.addEventListener('load', function () { try { frame.contentWindow.focus(); } catch (e) {} });
    track('game_open', { from: from || 'menu' });
  }
  function close() {
    if (!ov || ov.hidden) return;
    ov.hidden = true; document.documentElement.style.overflow = '';
    if (frame) { frame.remove(); frame = null; }   // removing the frame also stops the music
    if (location.hash === '#play') history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-play');
    if (!a) return;
    e.preventDefault(); open(a.getAttribute('data-from') || 'menu');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data === 'sts-close') close(); });
  if (location.hash === '#play') open('link');
  window.openGame = open;
})();
