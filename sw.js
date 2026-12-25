// Cache this release's generic cover. The launcher stores only the encrypted file.
const cacheName='white-door-4cc0f114b36aca2064fd',home=self.registration.scope
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 const page=await fetch(home,{cache:'no-store'})
 if(!page.ok||!(await page.clone().text()).includes('4cc0f114b36aca2064fd'))throw Error('Edition not ready')
 await cache.put(home,page)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 if(await cache.match(home+'gift.bin?v=4cc0f114b36aca2064fd')){
  for(const name of await caches.keys())if(/^white-door-[a-f0-9]{20}$/.test(name)&&name!==cacheName)await caches.delete(name)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate')return
 const target=new URL(event.request.url)
 target.hash='';target.search=''
 if(target.href!==home&&target.href!==home+'index.html')return
 event.respondWith((async()=>{
  try{
   const fresh=await fetch(event.request)
   if(fresh.ok)return fresh
   return await (await caches.open(cacheName)).match(home)||fresh
  }catch{return (await caches.open(cacheName)).match(home)}
 })())
})
