// Cookieless site analytics: page views + store-button clicks to PostHog (same project as the app).
// No cookies, no localStorage, no person profiles. The id lives in sessionStorage and dies with the tab.
// Only runs on the live host, so previews and local files never send events.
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

  function base() {
    var p = {
      $lib: 'web', $process_person_profile: false, $session_id: sid,
      $current_url: location.href, $host: location.hostname, $pathname: location.pathname,
      $referrer: ref || '$direct', $referring_domain: refHost || '$direct',
      $screen_width: screen.width, $viewport_width: innerWidth
    };
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ct'].forEach(function (k) {
      if (q.get(k)) p[k] = q.get(k);
    });
    return p;
  }

  function send(event, extra) {
    var props = base();
    for (var k in extra) props[k] = extra[k];
    var body = JSON.stringify({ api_key: KEY, event: event, distinct_id: sid, timestamp: new Date().toISOString(), properties: props });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(URL, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(URL, { method: 'POST', body: body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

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
