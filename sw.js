"use strict";
const scope=self.registration.scope;
const prefix="equation-practice-"+scope+"-";
const cacheKey=prefix+"v18";
const files=["./","./index.html","./help.html","./manifest.webmanifest","./pwa.js","./problem-bank.js","./icon-192.png","./icon-512.png","./icon-maskable.png","./apple-touch-icon.png"].map(path=>new URL(path,scope).href);
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheKey).then(cache=>cache.addAll(files))));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for (const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheKey) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 const url=new URL(event.request.url);url.hash="";
 if(event.request.method!=="GET"||!files.includes(url.href)) return;
 event.respondWith((async()=>{const cache=await caches.open(cacheKey);return await cache.match(url.href)||fetch(event.request)})());
});
