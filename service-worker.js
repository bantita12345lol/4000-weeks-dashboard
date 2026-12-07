/* IE Career Lab service worker. Caches only the app's own files and fonts — never user data (that lives in IndexedDB). */
const VERSION = '3.2.0';
const CACHE = 'iecl-shell-' + VERSION;
const ASSETS = ["./", "index.html", "manifest.json", "css/style.css?v=3.2.0", "icons/icon-192.png", "icons/icon-512.png", "js/content-ie.js?v=3.2.0", "js/content-ie2.js?v=3.2.0", "js/content-plc.js?v=3.2.0", "js/content-auto.js?v=3.2.0", "js/content-lang.js?v=3.2.0", "js/content-ai.js?v=3.2.0", "js/content-iemap.js?v=3.2.0", "js/content-frm.js?v=3.2.0", "js/content-pbi.js?v=3.2.0", "js/content-pbi2.js?v=3.2.0", "js/content-interview.js?v=3.2.0", "js/content-workout.js?v=3.2.0", "js/store.js?v=3.2.0", "js/app-core.js?v=3.2.0", "js/app-learn.js?v=3.2.0", "js/learn-loop.js?v=3.2.0", "js/app-career.js?v=3.2.0", "js/plc-lab.js?v=3.2.0", "js/life-core.js?v=3.2.0", "js/life-time.js?v=3.2.0", "js/life-os.js?v=3.2.0", "js/career-resume.js?v=3.2.0", "js/portfolio.js?v=3.2.0", "js/ai-week.js?v=3.2.0", "js/ie-map.js?v=3.2.0", "js/frm-week.js?v=3.2.0", "js/claude28.js?v=3.2.0", "js/pbi.js?v=3.2.0", "js/pbi-lab.js?v=3.2.0", "js/tracker-seed.js?v=3.2.0", "js/tracker-core.js?v=3.2.0", "js/subjects.js?v=3.2.0", "js/priority.js?v=3.2.0", "js/view-today.js?v=3.2.0", "js/view-week.js?v=3.2.0", "js/view-phase.js?v=3.2.0", "js/exams.js?v=3.2.0", "js/career-ready.js?v=3.2.0", "js/health.js?v=3.2.0", "js/view-stats.js?v=3.2.0", "js/curriculum.js?v=3.2.0", "js/msc.js?v=3.2.0", "js/comm.js?v=3.2.0", "js/career-extra.js?v=3.2.0", "js/nav.js?v=3.2.0", "js/app-data.js?v=3.2.0"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('iecl-') && k !== CACHE && k !== 'iecl-fonts').map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (/\/legacy(\/|$)/.test(url.pathname)) return; /* old 4,000 Weeks page is served straight from the network */
    if (req.mode === 'navigate') { e.respondWith(caches.match('index.html').then((r) => r || fetch(req)).catch(() => caches.match('index.html'))); return; }
    e.respondWith(caches.match(req).then((r) => r || fetch(req)));
    return;
  }
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open('iecl-fonts').then((c) => c.match(req).then((hit) => { const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit); return hit || net; })));
  }
});
