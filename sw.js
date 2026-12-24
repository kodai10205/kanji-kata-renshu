const V='kanji-kata-v1';
const SHELL=['./','index.html','manifest.webmanifest','fonts/KleeOne-SemiBold.woff2','fonts/ZenMaruGothic-Medium.woff2','fonts/ZenMaruGothic-Bold.woff2','fonts/ZenMaruGothic-Black.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
    if(m){net.catch(()=>{});return m}
    return net.catch(()=>caches.match('index.html'));
  }))});
