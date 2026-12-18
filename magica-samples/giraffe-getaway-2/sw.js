/* Magica Edition sample service worker — quiet updates, no mid-visit takeover, cleans only its own caches */
const __NC=r=>{try{const u=new URL(r.url);return u.origin==location.origin&&(r.mode=='navigate'||/(\/|\.html?|\.m?js|\.css|\.json)$/.test(u.pathname))?{cache:'no-cache'}:{}}catch(e){return {}}};
const CACHE='gg2-magica-sample-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./", "index.html", "style.css?v=2", "game.js?v=9", "manifest.json", "icon-192.png", "fonts/lilita.woff2", "fonts/baloo.woff2", "art/meta.json?v=3"])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gg2-magica-sample-')&&k!==CACHE).map(k=>caches.delete(k)))))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,__NC(e.request)).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request,{ignoreSearch:false}).then(m=>m||caches.match(e.request,{ignoreSearch:true}))))});
