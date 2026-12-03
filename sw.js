// Divano – service worker solo per le notifiche (nessuna cache)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Divano',{body:d.body||'Hai una novità su Divano',icon:'/icon-512.png',badge:'/icon.png',tag:d.tag||undefined,data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'/',self.location.origin).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){if(w.navigate)w.navigate(url).catch(()=>{});return w.focus()}}return self.clients.openWindow(url)}))});
