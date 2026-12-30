/* word lists: group jump bar, "Test yourself" with a reveal counter (built here when a page lacks the markup) */
document.addEventListener('DOMContentLoaded',function(){var wl=document.querySelector('.wordlist');if(!wl)return;
var hs=[].slice.call(wl.querySelectorAll('h3'));hs.forEach(function(h){if(!h.id)h.id='g-'+h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-');});
var tools=wl.querySelector('.wl-tools');
if(!tools&&hs.length){tools=document.createElement('div');tools.className='wl-tools';var nav='<nav class="wl-jump" aria-label="Groups">';
hs.forEach(function(h){var n=0,e=h.nextElementSibling;while(e&&e.tagName!=='H3'){if(e.classList.contains('term'))n++;else n+=e.querySelectorAll?e.querySelectorAll('.term').length:0;e=e.nextElementSibling;}nav+='<a href="#'+h.id+'">'+h.textContent+' <span>'+n+'</span></a>';});
tools.innerHTML=nav+'</nav><button type="button" class="wl-test" aria-pressed="false">Test yourself</button>';wl.insertBefore(tools,wl.firstChild);}
if(!tools)return;var b=tools.querySelector('.wl-test');b.hidden=false;var terms=wl.querySelectorAll('.term'),total=terms.length;
var pb=document.createElement('i');pb.className='wl-prog';pb.setAttribute('aria-hidden','true');tools.appendChild(pb);if(matchMedia('(min-width:900px)').matches){var pr=document.createElement('button');pr.type='button';pr.className='wl-print';pr.textContent='Print';pr.addEventListener('click',function(){window.print();});tools.appendChild(pr);}var cnt=document.createElement('span');cnt.className='wl-count';cnt.setAttribute('aria-live','polite');tools.appendChild(cnt);
function upd(){var n=wl.querySelectorAll('.term.open').length;cnt.textContent=wl.classList.contains('testing')?n+' of '+total+' checked':'';pb.style.transform='scaleX('+(wl.classList.contains('testing')&&total?n/total:0)+')';
var done=wl.querySelector('.wl-done');if(wl.classList.contains('testing')&&n===total&&!done){var cta=document.getElementById('get');done=document.createElement('p');done.className='wl-done';done.innerHTML='All '+total+' checked. <a href="#get">Keep these words in the app</a>.';wl.appendChild(done);}}
b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.textContent=on?'Show all meanings':'Test yourself';wl.classList.toggle('testing',on);[].forEach.call(wl.querySelectorAll('.term.open'),function(t){t.classList.remove('open');});var d=wl.querySelector('.wl-done');if(d)d.remove();upd();});
wl.addEventListener('click',function(e){if(!wl.classList.contains('testing'))return;var t=e.target.closest('.term');if(!t||e.target.closest('a'))return;t.classList.toggle('open');upd();});
if('IntersectionObserver' in window){var links=tools.querySelectorAll('.wl-jump a');var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){[].forEach.call(links,function(a){if(a.getAttribute('href')==='#'+en.target.id){a.setAttribute('aria-current','true');var n=a.parentNode;if(n.scrollWidth>n.clientWidth)n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.offsetWidth/2,behavior:'smooth'});}else a.removeAttribute('aria-current');});}});},{rootMargin:'-30% 0px -60% 0px'});hs.forEach(function(h){io.observe(h);});}
});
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
