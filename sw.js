/* Winner Mindset Academy : l'application s'ouvre sans réseau.
   - page : version en ligne si elle arrive en moins de 4 s, sinon version gardée
   - cours (adresse avec ?v=) et images : version gardée d'abord
   - Firebase (données des apprenants) : jamais gardé ici */
const P=":"+new URL("./",self.location.href).pathname, SHELL="wma-shell"+P, DATA="wma-data"+P, LIBS="wma-libs"+P;
const CORE=["./","manifest.webmanifest","icon-192.png","simulateur.html","consignes.html","simulateurs.html"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(self.clients.claim()); });
async function firstCache(req,name,key){
  const c=await caches.open(name), hit=await c.match(key||req); if(hit) return hit;
  const r=await fetch(req); if(r.ok||r.type==="opaque") c.put(key||req,r.clone()).catch(()=>{}); return r;
}
async function page(req,url){
  const c=await caches.open(SHELL), key=/\/$|index\.html$/.test(url.pathname)?new URL("./",self.registration.scope).href:url.origin+url.pathname;
  /* no-cache : le navigateur redemande toujours à GitHub s'il y a une nouvelle version (sinon il garde l'ancienne 10 minutes) */
  const net=fetch(url.origin+url.pathname+url.search,{cache:"no-cache",credentials:"same-origin"}).then(r=>{ if(r.redirected) return Response.redirect(r.url); if(r.ok) c.put(key,r.clone()).catch(()=>{}); return r; });
  try{ return await Promise.race([net,new Promise((_,ko)=>setTimeout(()=>ko(new Error("lent")),4000))]); }
  catch(e){ net.catch(()=>{}); return (await c.match(key)) || net; }
}
self.addEventListener("fetch",e=>{
  const q=e.request; if(q.method!=="GET") return; const u=new URL(q.url);
  if(u.origin===location.origin){
    if(q.mode==="navigate") return e.respondWith(page(q,u));
    if(/\/videos\/data\//.test(u.pathname) && u.search) return e.respondWith(firstCache(q,DATA));
    if(/\.(jpg|png|svg)$/.test(u.pathname)) return e.respondWith(firstCache(q,DATA,u.origin+u.pathname));
    if(/manifest\.webmanifest$/.test(u.pathname)) return e.respondWith(firstCache(q,SHELL));
    return;
  }
  if(/^(www\.gstatic\.com|cdnjs\.cloudflare\.com|fonts\.gstatic\.com|fonts\.googleapis\.com)$/.test(u.hostname)) e.respondWith(firstCache(q,LIBS));
});
