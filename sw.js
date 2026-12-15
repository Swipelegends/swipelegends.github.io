// Swipe Legends · tiene il gioco nel telefono, così si apre anche senza internet.
// Il numero di versione lo scrive strumenti/costruisci-sito.sh: quando cambia, il telefono scarica tutto di nuovo.
const VER='swipe-legends-180', FILES=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('swipe-legends-')&&k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  const page=e.request.mode==='navigate';
  e.respondWith(caches.open(VER).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
