var C="efteqad-v2";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||r.mode==="navigate")return;var u=new URL(r.url);
  if(!(u.origin===location.origin||u.hostname==="www.gstatic.com"||u.hostname==="cdnjs.cloudflare.com"))return;
  e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){
    var f=fetch(r).then(function(n){if(n&&n.ok)c.put(r,n.clone());return n}).catch(function(){return m});
    return m||f})}))});
