const C='boulder-v28',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/title.woff2','fonts/notes.woff2','fonts/text.woff2','fonts/text-bold.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
// always ask the server first (skipping the browser's 10-minute cache), fall back to the saved copy offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;
  // fonts never change within a version, so they come from the phone
  if(same&&e.request.url.includes('/fonts/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}
  e.respondWith(fetch(same?new Request(e.request,{cache:'no-store'}):e.request).then(r=>{if(r.ok&&same){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
