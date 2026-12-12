'use strict';
const VERSION='leonida-offline-v13';
// Release 13: add the chronological 100% completion checklist to online and offline app shells.
// Keep caches stable across app releases so offline tiles survive service-worker updates.
const SHELL='leonida-offline-shell',TILES='leonida-offline-tiles',TILE_META='leonida-offline-tile-meta',DATA='leonida-offline-data',VENDOR='leonida-offline-vendor';
const ROOT=new URL(self.registration.scope);
const SOURCE='https://fbritoferreira.github.io/gta6';
const vendor={
 '/__vendor/leaflet.css':'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
 '/__vendor/leaflet.js':'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
 '/__vendor/cluster.css':'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css',
 '/__vendor/cluster-default.css':'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css',
 '/__vendor/cluster.js':'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js'
};
const data={
 '/__data/locations.json':SOURCE+'/data/locations.json',
 '/__data/places.json':SOURCE+'/data/places.json',
 '/__data/categories.json':SOURCE+'/data/categories.json',
 '/data/achievements.json':new URL('data/achievements.json',ROOT).href,
 '/data/missables.json':new URL('data/missables.json',ROOT).href,
 '/data/100-checklist.json':new URL('data/100-checklist.json',ROOT).href
};
let stopRequested=false;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 await migrateLegacyTiles();
 const shellFiles=['./','./index.html','./manifest.webmanifest','./icon-180-opt.png','./icon-192-opt.png','./icon-512-opt.png'];
 await Promise.all(shellFiles.map(path=>refreshAsset(new Request(new URL(path,self.registration.scope)),path,SHELL).catch(()=>null)));
 await Promise.all(Object.entries(vendor).map(([p,url])=>refreshAsset(new Request(new URL('.'+p,self.registration.scope)),url,VENDOR).catch(()=>null)));
 await Promise.all(Object.entries(data).map(([p,url])=>refreshAsset(new Request(new URL('.'+p,self.registration.scope)),url,DATA).catch(()=>null)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();})()));
self.addEventListener('message',e=>{
 const m=e.data||{};
 if(m.type==='DOWNLOAD_ALL'&&Array.isArray(m.tiles))e.waitUntil(downloadAll(m.tiles));
 if(m.type==='STOP_DOWNLOAD')stopRequested=true;
 if(m.type==='CLEAR_TILES')e.waitUntil(caches.delete(TILES));
});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scopePath=new URL(self.registration.scope).pathname;
 if(u.origin!==location.origin||e.request.method!=='GET')return;
 const relPath='/'+u.pathname.slice(scopePath.length);
 if(relPath.startsWith('/__tiles/')){e.respondWith(tileRequest(e.request,u));return;}
 if(vendor[relPath]){e.respondWith(assetRequest(e.request,vendor[relPath],VENDOR));return;}
 if(data[relPath]){e.respondWith(assetRequest(e.request,data[relPath],DATA));return;}
 if(e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok)(await caches.open(SHELL)).put('./index.html',r.clone());return r;}catch(_){return (await caches.match('./index.html'))||(await caches.match('./'));}})());return;}
});
async function refreshAsset(req,url,cacheName){const c=await caches.open(cacheName);try{const r=await fetch(url,{mode:'cors',cache:'no-cache'});if(r.ok)await c.put(req,r.clone());const hit=await c.match(req);return r.ok?r:(hit||r);}catch(err){const hit=await c.match(req);if(hit)return hit;throw err;}}
async function assetRequest(req,url,cacheName){const c=await caches.open(cacheName);const hit=await c.match(req);if(hit)return hit;return refreshAsset(req,url,cacheName);}
async function migrateLegacyTiles(){const target=await caches.open(TILES);const names=await caches.keys();for(const name of names){if(!/-tiles$/.test(name)||name===TILES)continue;const source=await caches.open(name);for(const request of await source.keys()){if(!(await target.match(request))){const response=await source.match(request);if(response)await target.put(request,response);}}}}
async function tileRequest(req,u){const c=await caches.open(TILES);const hit=await c.match(req);if(hit)return hit;const rel=u.pathname.split('/__tiles/')[1];const r=await fetch(SOURCE+'/tiles/'+rel,{mode:'cors'});if(r.ok)await c.put(req,r.clone());return r;}
async function notify(payload){const clients=await self.clients.matchAll({includeUncontrolled:true});clients.forEach(c=>c.postMessage(payload));}
async function downloadAll(tiles){
 stopRequested=false;
 const c=await caches.open(TILES),meta=await caches.open(TILE_META);
 let done=0,failed=0,bytes=0,updated=0,unchanged=0;const total=tiles.length;
 let next=0;const workers=Array.from({length:4},async()=>{
  while(!stopRequested){
   const i=next++;if(i>=total)return;const t=tiles[i];
   const key=new URL('./__tiles/'+t.p,self.registration.scope).href;
   const metaKey=new Request(new URL('./__tilemeta/'+encodeURIComponent(t.p),self.registration.scope));
   try{
    const cached=await c.match(key),known=await meta.match(metaKey);
    const knownSha=known?await known.text():null;
    if(cached&&knownSha===t.sha){done++;unchanged++;bytes+=t.s||0;}
    else if(cached&&!knownSha){
     // Adopt tiles downloaded by older versions without forcing a full re-download.
     await meta.put(metaKey,new Response(t.sha));done++;unchanged++;bytes+=t.s||0;
    }else{
     let response;
     for(let attempt=0;attempt<3;attempt++){
      try{response=await fetch(SOURCE+'/tiles/'+t.p,{mode:'cors',cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);break;}
      catch(err){if(attempt===2)throw err;await new Promise(res=>setTimeout(res,350*(attempt+1)));}
     }
     await c.put(key,response.clone());
     await meta.put(metaKey,new Response(t.sha));
     done++;updated++;bytes+=t.s||0;
    }
   }catch(err){failed++;}
   if(done%10===0||done+failed===total)await notify({type:'DOWNLOAD_PROGRESS',done,failed,total,bytes,updated,unchanged,stopped:stopRequested});
  }
 });
 await Promise.all(workers);
 await notify({type:'DOWNLOAD_COMPLETE',done,failed,total,bytes,updated,unchanged,stopped:stopRequested});
}
