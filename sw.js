// 앱 화면만 저장해 두고, 시세는 항상 바이낸스에서 새로 받아요
const C='sonar-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const put=res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res};
  if(u.origin===location.origin){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  if(/(^|\.)(cdn\.jsdelivr\.net|unpkg\.com)$/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
