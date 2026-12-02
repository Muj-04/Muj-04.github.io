const CACHE = 'portfolio-v1';
const ASSETS = ["/", "index.html", "Mujahed_Alabed_CV.pdf", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",  "img/cv-compare-t.jpg",  "img/cv-compare.jpg",  "img/cv-form-t.jpg",  "img/cv-form.jpg",  "img/cv-home-t.jpg",  "img/cv-home.jpg",  "img/cv-result-t.jpg",  "img/cv-result.jpg",  "img/smm-ablation-t.jpg",  "img/smm-ablation.jpg",  "img/smm-pareto-t.jpg",  "img/smm-pareto.jpg",  "img/smm-shap-t.jpg",  "img/smm-shap.jpg",  "img/ss-ai-t.jpg",  "img/ss-ai.jpg",  "img/ss-annotate-t.jpg",  "img/ss-annotate.jpg",  "img/ss-dashboard-t.jpg",  "img/ss-dashboard.jpg",  "img/ss-login-t.jpg",  "img/ss-login.jpg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Network first so updates show right away; fall back to cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});
