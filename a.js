/* word lists: hide meanings and examples, tap a word to check yourself */
document.addEventListener('DOMContentLoaded',function(){var b=document.querySelector('.wl-test'),wl=document.querySelector('.wordlist');if(!b||!wl)return;b.hidden=false;
b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.textContent=on?'Show all meanings':'Test yourself';wl.classList.toggle('testing',on);wl.querySelectorAll('.term.open').forEach(function(t){t.classList.remove('open');});});
wl.addEventListener('click',function(e){if(!wl.classList.contains('testing'))return;var t=e.target.closest('.term');if(!t||e.target.closest('a'))return;t.classList.toggle('open');});});
/* mark the current page in the nav (no inline script, so the CSP stays as is) */
(function(){var dn=document.querySelector('[data-nav]'); var p=(dn&&dn.getAttribute('data-nav'))||location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/';document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.nav-links a,.menu-panel a').forEach(function(a){var h=(a.getAttribute('href')||'').replace(/\/$/,'');if(h&&h.charAt(0)==='/'&&h!=='/'&&(p===h||p.indexOf(h+'/')===0))a.setAttribute('aria-current','page');});});})();
// Cookieless site analytics: page views + store-button clicks to PostHog (same project as the app).
// No cookies, no localStorage, no person profiles. The id lives in sessionStorage and dies with the tab.
// Only runs on the live host, so previews and local files never send events.
// Each page also sends one $pageleave with time on page, scroll depth and whether the visitor interacted,
// plus browser/OS/device, timezone and language, which together tell real people from crawlers.
(function () {
  if (location.hostname !== 'lexfall.app' || navigator.webdriver) return;
  var KEY = 'phc_wr4FWciirig5FRsyhRkVR8whjEQ7TFaiX6c5WBs7jobW';
  var URL = 'https://us.i.posthog.com/i/v0/e/';

  var sid;
  try { sid = sessionStorage.getItem('lf_sid'); } catch (e) {}
  if (!sid) {
    sid = 'web-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    try { sessionStorage.setItem('lf_sid', sid); } catch (e) {}
  }

  var q = new URLSearchParams(location.search);
  var ref = document.referrer;
  var refHost = '';
  try { refHost = ref ? new window.URL(ref).hostname : ''; } catch (e) {}

  var ua = navigator.userAgent || '';
  var browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
    : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  var os = /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'Mac OS X'
    : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'Chrome OS' : /Linux/.test(ua) ? 'Linux' : 'Other';
  var device = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'Tablet' : /Mobi|iPhone|Android/.test(ua) ? 'Mobile' : 'Desktop';
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var inApp = /Instagram|FBAN|FBAV|TikTok|musical_ly|Bytedance|LinkedInApp|Snapchat|Line\//.exec(ua);

  function base() {
    var p = {
      $lib: 'web', $process_person_profile: false, $session_id: sid,
      $current_url: location.href, $host: location.hostname, $pathname: location.pathname,
      $referrer: ref || '$direct', $referring_domain: refHost || '$direct',
      $screen_width: screen.width, $viewport_width: innerWidth,
      $raw_user_agent: ua, $browser: browser, $os: os, $device_type: device,
      timezone: tz, language: navigator.language || '', touch: navigator.maxTouchPoints > 0
    };
    if (inApp) p.in_app = inApp[0];
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ct'].forEach(function (k) {
      if (q.get(k)) p[k] = q.get(k);
    });
    return p;
  }

  window.lxTrack = function (e, p) { try { send(e, p || {}); } catch (_) {} };
  function send(event, extra) {
    var props = base();
    for (var k in extra) props[k] = extra[k];
    var body = JSON.stringify({ api_key: KEY, event: event, distinct_id: sid, timestamp: new Date().toISOString(), properties: props });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(URL, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(URL, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  var start = Date.now(), maxScroll = 0, interacted = false, left = false;
  function depth() {
    var h = document.documentElement.scrollHeight - innerHeight;
    var d = h > 0 ? Math.round(100 * scrollY / h) : 100;
    if (d > maxScroll) maxScroll = Math.min(100, d);
  }
  function touched() { interacted = true; }
  addEventListener('scroll', function () { depth(); interacted = true; }, { passive: true });
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, touched, { passive: true, capture: true }); });

  function leave() {
    if (left) return;
    left = true;
    depth();
    send('$pageleave', { time_on_page_s: Math.round((Date.now() - start) / 1000), max_scroll_pct: maxScroll, interacted: interacted });
  }
  addEventListener('pagehide', leave);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });

  send('$pageview', {});

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.href;
    var store = /apps\.apple\.com/.test(h) ? 'ios' : /play\.google\.com/.test(h) ? 'android' : /lexfall\.app\/get(\/|$|\?)/.test(h) ? 'get' : '';
    if (!store) return;
    send('store_click', { store: store, href: h, link_text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 80) });
  }, true);
})();
