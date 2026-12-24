// 화면을 앱처럼 설치하기 위한 최소 서비스워커. 자료는 저장(캐시)하지 않습니다.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
