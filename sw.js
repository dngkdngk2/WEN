// 인터넷이 되면 늘 새 파일을 쓰고, 안 되면 지난번에 받아 둔 파일로 연다
const CACHE='wen-804cfe0a65',FILES=["./", "app.js", "apple-touch-icon.png", "ask.js", "bamboo.js", "engine.js", "fonts/black-han-sans.woff2", "fonts/gothic-a1-500.woff2", "fonts/gothic-a1-800.woff2", "home.js", "icon-192.png", "icon-512.png", "index.html", "lots.js", "lots3d.js", "manifest.webmanifest", "memes.js", "menu.js", "places.js", "sound.js", "why.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wen-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,b)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
