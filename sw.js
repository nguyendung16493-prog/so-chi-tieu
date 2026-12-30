// Đổi số bản này mỗi khi cập nhật app
const DAU='so-chi-tieu-',BAN=DAU+'v1';
const TEP=["./", "manifest.webmanifest", "icon-180.png", "f/b-latin-400.woff2", "f/b-latin-500.woff2", "f/b-latin-600.woff2", "f/b-latin-700.woff2", "f/b-latin-ext-400.woff2", "f/b-latin-ext-500.woff2", "f/b-latin-ext-600.woff2", "f/b-latin-ext-700.woff2", "f/b-vietnamese-400.woff2", "f/b-vietnamese-500.woff2", "f/b-vietnamese-600.woff2", "f/b-vietnamese-700.woff2"];
// App khác cùng địa chỉ gốc có thể dọn mất kho này, nên mỗi lần mở có mạng thì nạp lại phần thiếu
const nap=async()=>{const c=await caches.open(BAN);await Promise.all(TEP.map(async u=>{if(!await c.match(u))await c.add(new Request(u,{cache:'reload'}))}))};
self.addEventListener('install',e=>e.waitUntil(nap().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(DAU)&&x!==BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(BAN);
      try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok){await c.put('./',r.clone());e.waitUntil(nap().catch(()=>{}))}return r}
      catch{return(await c.match('./'))||Response.error()}
    })());return;
  }
  e.respondWith(caches.open(BAN).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
