/* Macht die App ohne Empfang nutzbar. Mit Internet wird immer die neueste Version geladen. */
const CACHE='training-12-wochen';
const FONTS=['./fonts/playfair-display-italic-variable.ttf','./fonts/playfair-display-variable.ttf'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./',...FONTS])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const font=FONTS.some(path=>e.request.url.endsWith(path.substring(1)));
  if(e.request.mode!=='navigate'&&!font)return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const key=font?e.request:'./';
    try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),4000);
      const r=await fetch(e.request.url,{cache:'no-cache',signal:ctl.signal});clearTimeout(t);
      if(r.ok)await c.put(key,r.clone());return r;
    }catch(x){return (await c.match(key))||Response.error()}
  })());
});
