const id='hanabi-df42addb91',base=self.registration.scope
const paths=['./','./hanabi.js','./sumida.bin','./icon-192.png','./icon-512.png','./manifest.webmanifest']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(id)
 await cache.addAll(paths.map(path=>new Request(new URL(path,base),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('hanabi-')&&key!==id)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin)return
 const key=req.mode==='navigate'?base:url.href
 if(!paths.some(p=>new URL(p,base).href===key))return
 event.respondWith(caches.open(id).then(async c=>await c.match(key)||fetch(req)))
})
