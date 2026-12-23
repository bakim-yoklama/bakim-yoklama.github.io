var C="qr-1",P="index.html";
var U=["https://","ctdktnaotjdeonajhcut",".supabase",".co/rest/v1/audit_log"].join(""),K=["sb","publishable_bfd5O0ONXDHxDsqbcrZEtw_yWyKy-pC"].join("_"),H={apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json",Prefer:"return=minimal"};
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add(new Request(P,{cache:"reload"}))}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  if(e.request.mode!=="navigate"||new URL(e.request.url).origin!==location.origin)return;
  var net=fetch(P,{cache:"no-cache"}).then(function(r){if(r.ok){var k=r.clone();return caches.open(C).then(function(c){return c.put(P,k)}).then(function(){return r})}return r});
  e.waitUntil(net.catch(function(){}));
  e.respondWith(caches.match(P).then(function(m){return m||net}));
});
function idb(){return new Promise(function(ok,no){var r=indexedDB.open("bt_qr",1);r.onupgradeneeded=function(){r.result.createObjectStore("kv")};r.onsuccess=function(){ok(r.result)};r.onerror=no})}
function get(){return idb().then(function(d){return new Promise(function(ok){var q=d.transaction("kv").objectStore("kv").get("pend");q.onsuccess=function(){ok(q.result||[])};q.onerror=function(){ok([])}})})}
function put(a){return idb().then(function(d){return new Promise(function(ok){var t=d.transaction("kv","readwrite");t.objectStore("kv").put(a,"pend");t.oncomplete=ok})})}
function send(){return get().then(function(a){if(!a.length)return;var w=a[0];
  return fetch(U+"?select=id&action=eq."+encodeURIComponent(w.action)+"&user_name=eq."+encodeURIComponent(w.user_name)+"&at=eq."+encodeURIComponent(w.at),{headers:H}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(x){
    return x.length?null:fetch(U,{method:"POST",headers:H,body:JSON.stringify(w)}).then(function(r){if(!r.ok)throw 0})}).then(function(){return put(a.slice(1))}).then(send)})}
self.addEventListener("sync",function(e){if(e.tag==="qr")e.waitUntil(self.clients.matchAll({type:"window"}).then(function(c){if(!c.length)return send()}))});
