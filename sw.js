/* 예전 웹 앱이 저장해 둔 앱 파일을 비우고 스스로 물러난다. 사용자의 기록은 지우지 않는다. */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')).map(x=>caches.delete(x)))).then(()=>registration.unregister())));
