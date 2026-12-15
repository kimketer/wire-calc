/* 접속 환경 판별 + 설치 안내 문구. 화면 없이 순수 함수라 node 로도 시험한다(tools/test_env.js).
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

  /* 환경별 안내. open = 먼저 다른 브라우저로 열어야 하는가. apk = APK 내려받기를 보일 수 있는가. */
  var T = {
    'wechat-android': {
      ko: '위챗 안에서 열렸습니다', zh: '当前在微信内打开', open: true, apk: false,
      steps: [
        ['오른쪽 위 “···” 를 누르세요', '点右上角“···”'],
        ['“브라우저에서 열기”(在浏览器中打开) 를 누르세요', '选择“在浏览器中打开”'],
        ['열린 브라우저에서 이 화면의 안내를 따라 설치하세요', '在系统浏览器中按本页提示安装']
      ],
      note: ['위챗은 앱(APK) 내려받기를 막습니다. 꼭 브라우저로 여세요.', '微信会拦截 APK 下载，请务必用浏览器打开。']
    },
    'wechat-ios': {
      ko: '위챗 안에서 열렸습니다', zh: '当前在微信内打开', open: true, apk: false,
      steps: [
        ['오른쪽 위 “···” 를 누르세요', '点右上角“···”'],
        ['“Safari에서 열기”(在 Safari 中打开) 를 누르세요', '选择“在 Safari 中打开”'],
        ['Safari 아래 공유 버튼 → “홈 화면에 추가”', '在 Safari 点底部分享按钮 → “添加到主屏幕”']
      ],
      note: ['아이폰은 APK 가 없습니다. 홈 화면에 추가하면 앱처럼 씁니다.', 'iPhone 没有 APK，添加到主屏幕后即可像 App 一样使用。']
    },
    'wechat-other': {
      ko: '위챗 안에서 열렸습니다', zh: '当前在微信内打开', open: true, apk: false,
      steps: [['오른쪽 위 “···” → “브라우저에서 열기”', '右上角“···” → “在浏览器中打开”']], note: null
    },
    'kakao-android': {
      ko: '카카오톡 안에서 열렸습니다', zh: '当前在 KakaoTalk 内打开', open: true, apk: false,
      steps: [
        ['오른쪽 위(또는 아래)의 메뉴(점 세 개·≡)를 누르세요', '点右上角（或下方）的菜单'],
        ['“다른 브라우저로 열기” 를 누르세요', '选择“用其他浏览器打开”'],
        ['열린 브라우저에서 이 화면의 안내를 따라 설치하세요', '在浏览器中按本页提示安装']
      ],
      note: ['카카오톡 안 브라우저에서는 앱 내려받기·설치가 막힐 수 있습니다.', 'KakaoTalk 内置浏览器可能无法下载或安装。']
    },
    'kakao-ios': {
      ko: '카카오톡 안에서 열렸습니다', zh: '当前在 KakaoTalk 内打开', open: true, apk: false,
      steps: [
        ['메뉴(점 세 개·공유 아이콘)를 누르세요', '点菜单（三个点或分享图标）'],
        ['“Safari로 열기” 를 누르세요', '选择“用 Safari 打开”'],
        ['Safari 아래 공유 버튼 → “홈 화면에 추가”', '在 Safari 点分享按钮 → “添加到主屏幕”']
      ],
      note: null
    },
    'android-chrome': {
      ko: '안드로이드 크롬', zh: '安卓 Chrome', open: false, apk: true,
      steps: [
        ['오른쪽 위 메뉴(점 세 개) → “앱 설치” 또는 “홈 화면에 추가”', '点右上角菜单（三个点）→“安装应用”或“添加到主屏幕”'],
        ['“설치” 를 누르면 홈 화면에 아이콘이 생깁니다', '点“安装”，主屏幕会出现图标']
      ],
      note: ['메뉴 이름은 크롬 버전에 따라 조금 다를 수 있습니다.', '菜单名称因 Chrome 版本略有不同。']
    },
    'android-edge': {
      ko: '안드로이드 엣지', zh: '安卓 Edge', open: false, apk: true,
      steps: [['메뉴(≡) → “휴대폰에 추가” 또는 “홈 화면에 추가”', '菜单（≡）→“添加到手机”或“添加到主屏幕”']],
      note: ['메뉴 이름은 확인하지 못했습니다. 안 보이면 아래 APK 를 쓰세요.', '菜单名称未能核实；若找不到，请使用下方 APK。']
    },
    'android-firefox': {
      ko: '안드로이드 파이어폭스', zh: '安卓 Firefox', open: false, apk: true,
      steps: [['메뉴(점 세 개) → “설치” 또는 “홈 화면에 추가”', '菜单（三个点）→“安装”或“添加到主屏幕”']],
      note: ['메뉴 이름은 확인하지 못했습니다. 안 보이면 아래 APK 를 쓰세요.', '菜单名称未能核实；若找不到，请使用下方 APK。']
    },
    'samsung': {
      ko: '삼성 인터넷', zh: '三星浏览器', open: false, apk: true,
      steps: [
        ['주소창 오른쪽의 + 아이콘이 보이면 눌러 “홈 화면”을 고르세요', '若地址栏右侧有“+”图标，点它并选择“主屏幕”'],
        ['+ 아이콘이 없으면 오른쪽 아래(또는 위) 메뉴 → “현재 페이지 추가” → “홈 화면”', '没有“+”时：菜单 →“添加页面到”→“主屏幕”']
      ],
      note: ['삼성 인터넷의 한국어 메뉴 이름은 버전마다 다릅니다(공식 개발자 문서는 영어 기준).', '三星浏览器各版本菜单名称不同（官方开发者文档为英文）。']
    },
    'huawei': {
      ko: '화웨이 브라우저', zh: '华为浏览器', open: false, apk: true,
      steps: [
        ['구글 서비스가 없는 화웨이 폰은 아래 APK 를 내려받아 설치하는 방법이 가장 확실합니다', '没有 Google 服务的华为手机，建议直接下载下方 APK 安装'],
        ['브라우저 메뉴 → “바탕화면에 추가”(添加到桌面) 도 가능한 경우가 있으나 기종마다 다릅니다', '浏览器菜单中的“添加到桌面”因机型而异']
      ],
      note: ['하모니OS 6(NEXT) 는 APK 가 안 됩니다. 이 안내가 보이면 NEXT 가 아닌 화웨이 폰입니다.', '纯血鸿蒙（HarmonyOS NEXT）不支持 APK。']
    },
    'harmony-next': {
      ko: '하모니OS NEXT(순수 하모니)', zh: '纯血鸿蒙 HarmonyOS NEXT', open: false, apk: false,
      steps: [
        ['APK 는 설치되지 않습니다(안드로이드 앱 비호환).', '不支持安装 APK（不兼容安卓应用）'],
        ['브라우저 메뉴에서 “바탕화면에 추가”(添加到桌面) 또는 즐겨찾기에 넣어 쓰세요', '请在浏览器菜单中选择“添加到桌面”或收藏本页'],
        ['처음 한 번 열어 둔 뒤에는 인터넷 없이도 열릴 수 있으나, NEXT 에서의 동작은 실기기로 확인하지 못했습니다', '首次打开后可能可离线使用，但在 NEXT 上的表现我们未在真机验证']
      ],
      note: ['확인 못 함: NEXT 브라우저의 정확한 메뉴 이름', '未能核实：NEXT 浏览器的准确菜单名称']
    },
    'xiaomi': {
      ko: '샤오미 브라우저', zh: '小米浏览器', open: false, apk: true,
      steps: [
        ['아래 APK 를 내려받아 설치하는 방법이 가장 확실합니다', '最稳妥的方式是下载下方 APK 安装'],
        ['브라우저 메뉴에 “添加到桌面”(바탕화면에 추가)이 있으면 그것도 됩니다', '浏览器菜单里有“添加到桌面”也可以']
      ],
      note: ['확인 못 함: 샤오미 브라우저의 정확한 메뉴 이름', '未能核实：小米浏览器的准确菜单名称']
    },
    'oppo': {
      ko: 'OPPO 브라우저', zh: 'OPPO 浏览器', open: false, apk: true,
      steps: [['아래 APK 를 내려받아 설치하세요', '请下载下方 APK 安装'], ['메뉴에 “添加到桌面”이 있으면 그것도 됩니다', '菜单里有“添加到桌面”也可以']],
      note: ['확인 못 함: OPPO 브라우저의 정확한 메뉴 이름', '未能核实：OPPO 浏览器的准确菜单名称']
    },
    'vivo': {
      ko: 'vivo 브라우저', zh: 'vivo 浏览器', open: false, apk: true,
      steps: [['아래 APK 를 내려받아 설치하세요', '请下载下方 APK 安装'], ['메뉴에 “添加到桌面”이 있으면 그것도 됩니다', '菜单里有“添加到桌面”也可以']],
      note: ['확인 못 함: vivo 브라우저의 정확한 메뉴 이름', '未能核实：vivo 浏览器的准确菜单名称']
    },
    'honor': {
      ko: '아너 브라우저', zh: '荣耀浏览器', open: false, apk: true,
      steps: [['아래 APK 를 내려받아 설치하세요', '请下载下方 APK 安装'], ['메뉴에 “添加到桌面”이 있으면 그것도 됩니다', '菜单里有“添加到桌面”也可以']],
      note: ['확인 못 함: 아너 브라우저의 정확한 메뉴 이름', '未能核实：荣耀浏览器的准确菜单名称']
    },
    'cn-browser': {
      ko: 'UC·QQ 등 중국 브라우저', zh: 'UC / QQ 等国产浏览器', open: false, apk: true,
      steps: [['아래 APK 를 내려받아 설치하세요(가장 확실)', '请下载下方 APK 安装（最稳妥）'], ['안 되면 크롬이나 삼성 인터넷으로 이 주소를 여세요', '不行请改用 Chrome 或三星浏览器打开本页']],
      note: null
    },
    'android-other': {
      ko: '안드로이드 브라우저', zh: '安卓浏览器', open: false, apk: true,
      steps: [['아래 APK 를 내려받아 설치하세요', '请下载下方 APK 安装'], ['크롬에서 열면 “앱 설치”로도 설치됩니다', '用 Chrome 打开也可通过“安装应用”安装']],
      note: null
    },
    'ios-safari': {
      ko: '아이폰 사파리', zh: 'iPhone Safari', open: false, apk: false,
      steps: [
        ['아래(또는 위) 공유 버튼(네모에서 화살표가 나온 모양)을 누르세요', '点底部（或顶部）的分享按钮'],
        ['목록을 내려 “홈 화면에 추가” 를 누르세요', '下拉列表，选择“添加到主屏幕”'],
        ['오른쪽 위 “추가” 를 누르면 홈 화면에 앱 아이콘이 생깁니다', '点右上角“添加”，主屏幕出现图标']
      ],
      note: ['아이폰에는 APK 가 없습니다. 이 방법이 설치입니다.', 'iPhone 没有 APK，此方法即为安装。']
    },
    'ios-other': {
      ko: '아이폰의 다른 브라우저', zh: 'iPhone 其他浏览器', open: false, apk: false,
      steps: [
        ['공유 메뉴에 “홈 화면에 추가” 가 보이면 그것을 누르세요(iOS 16.4 이상)', '若分享菜单里有“添加到主屏幕”请点它（iOS 16.4 及以上）'],
        ['보이지 않으면 이 주소를 Safari 로 열어 “홈 화면에 추가” 하세요', '没有的话，请用 Safari 打开本页再“添加到主屏幕”']
      ],
      note: null
    },
    'desktop': {
      ko: '컴퓨터', zh: '电脑', open: false, apk: true,
      steps: [
        ['크롬·엣지 주소창 오른쪽 설치 아이콘(⊕) 또는 메뉴 → “앱으로 설치”', 'Chrome / Edge 地址栏右侧安装图标或菜单 →“安装为应用”'],
        ['휴대폰에서는 아래 QR 을 카메라나 위챗으로 찍으세요', '手机请用相机或微信扫描下方二维码']
      ],
      note: null
    },
    'apk-app': {
      ko: '앱으로 실행 중', zh: '已作为应用运行', open: false, apk: false,
      steps: [['이미 설치된 앱입니다. 아래 QR·주소로 다른 사람에게 공유하세요', '这已是安装好的应用，可用下方二维码/链接分享给他人']],
      note: null
    }
  };

  var ORDER = ['wechat-android', 'wechat-ios', 'kakao-android', 'kakao-ios', 'android-chrome', 'samsung', 'huawei', 'harmony-next',
    'xiaomi', 'oppo', 'vivo', 'honor', 'cn-browser', 'ios-safari', 'ios-other', 'desktop'];

  var api = { detect: detect, TEXT: T, ORDER: ORDER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WireEnv = api;
})(typeof window !== 'undefined' ? window : this);
