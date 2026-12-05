self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){}
 const jobs=[self.registration.showNotification(d.title||'CapitalFlow',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'cf',renotify:true,data:{url:d.url||'./'}})];
 if(typeof d.count==='number'&&self.navigator){
  try{jobs.push(d.count>0?self.navigator.setAppBadge(d.count):self.navigator.clearAppBadge())}catch(_){}
 }
 e.waitUntil(Promise.all(jobs.map(p=>Promise.resolve(p).catch(()=>{}))));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
  for(const c of l){if('focus' in c)return c.focus()}
  return self.clients.openWindow((e.notification.data&&e.notification.data.url)||'./');
 }));
});
