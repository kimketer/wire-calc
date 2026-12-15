/* 접속 환경 판별 + 환경별 안내 구성. 화면 없이 순수 함수라 node 로도 시험한다.
   문구 자체는 i18n.js 한 곳에 있고, 여기서는 어떤 환경에 어떤 문구 열쇠를 쓰는지만 정한다.
   외부 주소·통계·글꼴 없음. ES5 만 사용(낡은 WebView 대비). */
(function (root) {
  'use strict';

  /* ---- 환경 판별. 위에서부터 먼저 맞는 것이 이긴다. ---- */
  function detect(ua, hasNative) {
    ua = String(ua || '');
    var android = /Android/i.test(ua);
    var ios = /iPhone|iPad|iPod/i.test(ua);
    if (hasNative || /WireCalcApp/i.test(ua)) return 'apk-app';
    if (/MicroMessenger/i.test(ua)) return ios ? 'wechat-ios' : (android ? 'wechat-android' : 'wechat-other');
    if (/KAKAOTALK/i.test(ua)) return ios ? 'kakao-ios' : 'kakao-android';
    if (/OpenHarmony|ArkWeb/i.test(ua)) return 'harmony-next';
    if (ios) return /CriOS|FxiOS|EdgiOS|OPiOS|GSA\//i.test(ua) ? 'ios-other' : 'ios-safari';
    if (android) {
      if (/SamsungBrowser/i.test(ua)) return 'samsung';
      if (/HuaweiBrowser|HMSCore|HarmonyOS/i.test(ua)) return 'huawei';
      if (/MiuiBrowser|XiaoMi\/MiuiBrowser/i.test(ua)) return 'xiaomi';
      if (/HeyTapBrowser|OppoBrowser|OPPOBrowser/i.test(ua)) return 'oppo';
      if (/VivoBrowser/i.test(ua)) return 'vivo';
      if (/HonorBrowser|HihonorBrowser/i.test(ua)) return 'honor';
      if (/UCBrowser|UCWEB|MQQBrowser|QQBrowser|Quark|baiduboxapp|BIDUBrowser|360(SE|EE|Browser)|QihooBrowser/i.test(ua)) return 'cn-browser';
      if (/Firefox\//i.test(ua)) return 'android-firefox';
      if (/EdgA\//i.test(ua)) return 'android-edge';
      if (/Chrome\//i.test(ua)) return 'android-chrome';
      return 'android-other';
    }
    return 'desktop';
  }

  /* open = 먼저 다른 브라우저로 열어야 하는가. apk = APK 내려받기를 보일 수 있는가. steps = i18n 열쇠(st.*), note = i18n 열쇠(nt.*) 또는 null */
  var T = {
    'wechat-android': { open: true, apk: false, steps: ['st.wcMenu', 'st.wcBrowser', 'st.afterOpen'], note: 'nt.wcBlock' },
    'wechat-ios': { open: true, apk: false, steps: ['st.wcMenu', 'st.wcSafari', 'st.iosAdd'], note: 'nt.wcIos' },
    'wechat-other': { open: true, apk: false, steps: ['st.wcMenu', 'st.wcBrowser'], note: null },
    'kakao-android': { open: true, apk: false, steps: ['st.kkMenuA', 'st.kkOther', 'st.afterOpen'], note: 'nt.kkBlock' },
    'kakao-ios': { open: true, apk: false, steps: ['st.kkMenuI', 'st.kkSafari', 'st.iosAdd'], note: null },
    'android-chrome': { open: false, apk: true, steps: ['st.chrome1', 'st.chrome2'], note: 'nt.chrome' },
    'android-edge': { open: false, apk: true, steps: ['st.edge1'], note: 'nt.generic' },
    'android-firefox': { open: false, apk: true, steps: ['st.ff1'], note: 'nt.generic' },
    'samsung': { open: false, apk: true, steps: ['st.sam1', 'st.sam2'], note: 'nt.generic' },
    'huawei': { open: false, apk: true, steps: ['st.hw1', 'st.hw2'], note: 'nt.next' },
    'harmony-next': { open: false, apk: false, steps: ['st.next1', 'st.next2'], note: 'nt.generic' },
    'xiaomi': { open: false, apk: true, steps: ['st.apkBest', 'st.addDesk'], note: 'nt.generic' },
    'oppo': { open: false, apk: true, steps: ['st.apkDown', 'st.addDesk'], note: 'nt.generic' },
    'vivo': { open: false, apk: true, steps: ['st.apkDown', 'st.addDesk'], note: 'nt.generic' },
    'honor': { open: false, apk: true, steps: ['st.apkDown', 'st.addDesk'], note: 'nt.generic' },
    'cn-browser': { open: false, apk: true, steps: ['st.apkDownBest', 'st.cnOther'], note: null },
    'android-other': { open: false, apk: true, steps: ['st.apkDown', 'st.otherChrome'], note: null },
    'ios-safari': { open: false, apk: false, steps: ['st.iosShare', 'st.iosAdd2', 'st.iosAdd3'], note: 'nt.ios' },
    'ios-other': { open: false, apk: false, steps: ['st.iosO1', 'st.iosO2'], note: null },
    'desktop': { open: false, apk: true, steps: ['st.deskMenu', 'st.deskScan'], note: null },
    'apk-app': { open: false, apk: false, steps: ['st.appShare'], note: null }
  };

  var ORDER = ['wechat-android', 'wechat-ios', 'kakao-android', 'kakao-ios', 'android-chrome', 'samsung', 'huawei', 'harmony-next',
    'xiaomi', 'oppo', 'vivo', 'honor', 'cn-browser', 'ios-safari', 'ios-other', 'desktop'];

  /* 고른 언어의 안내 글 {title, steps:[…], note|null}. tr = WireI18n.t */
  function text(id, tr) {
    var e = T[id] || T['android-other'], steps = [], i;
    for (i = 0; i < e.steps.length; i++) steps.push(tr(e.steps[i]));
    return { title: tr('env.t.' + (T[id] ? id : 'android-other')), steps: steps, note: e.note ? tr(e.note) : null };
  }

  var api = { detect: detect, TEXT: T, ORDER: ORDER, text: text };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WireEnv = api;
})(typeof window !== 'undefined' ? window : this);
