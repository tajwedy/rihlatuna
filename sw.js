/* العمل دون إنترنت: رياض القرآن */
const C='rihla-v1',F='rihla-fonts',B=new URL('./',self.location).pathname,p2=n=>String(n).padStart(2,'0');
const CORE=['','config.js','tools.js','mushaf.html','quran.json','manifest.webmanifest','logo.svg','icon-180.png','icon-192.png','c/mt.json','c/1.json','c/3.json','c/4.json'];
const REST=[...Array(31)].flatMap((_,i)=>['g/'+p2(i+1)+'.json','m/'+p2(i+1)+'.json']).concat('cards.js','rx.json','aq.woff2');
const key=u=>{const x=new URL(u);let p=x.pathname;if(p===B+'index.html')p=B;return x.origin+p};
/* التخزين لا يعطّل الفتح: إن امتلأت المساحة أو رفض المتصفح يصل الملف كما هو */
const put=(u,r)=>{if(r&&r.ok&&r.type==='basic'){const k=r.clone();caches.open(C).then(c=>c.put(key(u),k)).catch(()=>{})}return r};
const net=u=>fetch(key(u),{cache:'no-cache'}).then(r=>put(u,r));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.allSettled(CORE.map(x=>net(new URL(B+x,self.location).href))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rihla-')&&k!==C&&k!==F)await caches.delete(k);await self.clients.claim();(async()=>{const c=await caches.open(C);for(const x of REST){const u=new URL(B+x,self.location).href;if(!await c.match(key(u)))try{await net(u)}catch(q){return}}})()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.hostname==='verses.quran.foundation'&&u.search)return;
 if(u.hostname==='verses.quran.foundation'&&u.pathname.includes('/fonts/')){e.respondWith((async()=>{let c=null;try{c=await caches.open(F);const h=await c.match(q.url);if(h)return h}catch(x){}const r=await fetch(q);if(c&&r.ok&&r.type!=='opaque')c.put(q.url,r.clone()).catch(()=>{});return r})());return}
 if(u.origin!==self.location.origin||!u.pathname.startsWith(B)||q.headers.has('range')||u.searchParams.has('r'))return;
 const st=/\/(g|m|t)\/\d+\.json$|quran\.json$|icon-\d+\.png$/.test(u.pathname);
 e.respondWith((async()=>{let h;try{h=await (await caches.open(C)).match(key(q.url))}catch(x){return fetch(q)}if(st&&h){e.waitUntil(net(q.url).catch(()=>{}));return h}const n=net(q.url);if(!h)return n;e.waitUntil(n.catch(()=>{}));
  return Promise.race([n.then(r=>r.ok?r:h),new Promise(r=>setTimeout(()=>r(h),6000))]).catch(()=>h)})())});
