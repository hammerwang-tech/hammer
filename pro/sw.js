// 千錘百練 Pro：先用手機裡存好的版本開啟；新版在背景整包下載好才換
var C='hammerpro-2.64',MP='hammerpro-mp-1.4.0',MED='media-491dd0f797.js',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){
  // no-cache＝向網站確認有沒有變，沒變就不重抓
  return c.addAll(F.map(function(u){return new Request(u,{cache:'no-cache'})})).then(function(){return MED&&caches.match(MED).then(function(h){return h?c.put(MED,h):c.add(MED)})}) // 語音和照片沒變就沿用
}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('hammerpro-')===0&&x.indexOf('hammerpro-mp-')!==0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
  if(e.request.url.indexOf(self.registration.scope+'mp/')===0){e.respondWith(caches.open(MP).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(h){return h||fetch(e.request).then(function(r){if(r.status===200)c.put(e.request,r.clone());return r})})}));return}
  var nav=e.request.mode==='navigate';
  e.respondWith(caches.open(C).then(function(c){return c.match(nav?'./':e.request,{ignoreSearch:true})}).then(function(h){return h||fetch(e.request)}))});
