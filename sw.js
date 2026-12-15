/* 전선 도체 계산기 서비스워커.
   - 첫 방문에 화면 파일을 모두 저장해 두고, 이후에는 인터넷이 없어도 연다.
   - 새 판: 열 때마다 백그라운드로 받아 저장소만 갱신한다(stale-while-revalidate). 그래서 새 판은 '다음에 열 때' 보인다.
   - 이 파일(sw.js) 자체가 바뀌면 브라우저가 새 서비스워커를 설치하고, 열려 있는 탭이 모두 닫힌 뒤(다음 실행) 켜진다. skipWaiting 을 쓰지 않는다.
   VERSION 을 올리면 낡은 저장소를 지운다. APK 파일은 크기가 커서 일부러 저장하지 않는다. */
var VERSION = 'wire-calc-v4';
var SHELL = [
  './', 'index.html', 'install.html', 'guide.html', 'i18n.js', 'ui.js', 'env.js', 'manifest.webmanifest',
  'guide/calc-ko.png', 'guide/calc-zh.png', 'guide/calc-en.png', 'guide/share-ko.png', 'guide/share-zh.png', 'guide/share-en.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'qr/install-qr.svg', 'qr/wire-calc-install-qr.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* 한 파일 실패해도 나머지는 저장 */ }); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.apk$/i.test(url.pathname)) return;           // APK 는 저장하지 않는다
  if (/apk-info\.json$/i.test(url.pathname)) {        // 파일 정보(apk-info.json)는 항상 네트워크에서 받는다(저장본을 먼저 주지 않고, 저장도 하지 않는다)
    e.respondWith(fetch(req).catch(function () { return new Response('', { status: 504, statusText: 'offline' }); }));
    return;
  }
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(function () { return null; });
      if (hit) { e.waitUntil(net); return hit; }       // 저장본을 바로 보여 주고 뒤에서 갱신
      return net.then(function (res) {
        if (res) return res;
        if (req.mode === 'navigate') return cache.match('index.html');
        return new Response('', { status: 504, statusText: 'offline' });
      });
    });
  }));
});
