/* 언어 선택(한국어·中文·English) 엔진 + 모든 화면 문구. ES5 만 사용(낡은 WebView 대비), 외부 주소·통계 없음.
   모든 문구는 아래 D(열쇠, 한국어, 중국어, 영어) 한 줄로만 등록하므로 세 언어의 열쇠가 항상 같다(tools/check_i18n.js 로 다시 검사).
   {이름} 은 값이 들어갈 자리. 숫자·단위·계산식 기호(℃, mm², Ω 등)는 언어와 상관없이 그대로 쓴다. */
(function (root) {
  'use strict';

  var LANGS = ['ko', 'zh', 'en'];
  var HTML_LANG = { ko: 'ko', zh: 'zh-Hans', en: 'en' };
  var STORE_KEY = 'wire-lang';
  var MSG = { ko: {}, zh: {}, en: {} };
  function D(k, ko, zh, en) { MSG.ko[k] = ko; MSG.zh[k] = zh; MSG.en[k] = en; }

  /* ================= 공통 ================= */
  D('lang.label', '언어 선택', '选择语言', 'Language');
  D('app.title', '전선 도체 계산기', '电线导体计算器', 'Wire Conductor Calculator');
  D('app.desc', '알루미늄·구리 전선 도체의 20℃ 저항 환산과 중량 단면적 계산. 한 번 열면 인터넷 없이도 됩니다.',
    '铝/铜电线导体 20℃ 电阻换算与称重截面计算。打开一次后可离线使用。',
    'Aluminum and copper wire conductor: 20℃ resistance conversion and section-from-weight calculation. Works offline after the first visit.');
  D('nav.install', '설치·공유', '安装·分享', 'Install & Share');
  D('nav.guide', '사용 설명서', '使用说明', 'User guide');
  D('nav.calc', '계산기', '计算器', 'Calculator');
  D('fs.label', '글자 크기', '字号', 'Text size');
  D('fs.normal', '보통', '标准', 'Normal');
  D('fs.large', '크게', '大', 'Large');
  D('fs.xlarge', '아주 크게', '特大', 'Extra large');
  D('credit', '김상은 金想恩', '김상은 金想恩', '김상은 金想恩');

  /* ================= 계산기 ================= */
  D('mat.group', '재질 선택', '选择材质', 'Material');
  D('mat.al', '알루미늄', '铝', 'Aluminum');
  D('mat.cu', '구리', '铜', 'Copper');
  D('cross.aria', '가는 선 여러 가닥이 모인 원형 도체 단면', '由多股细线组成的圆形导体截面', 'Cross-section of a round conductor made of many thin strands');
  D('a.title', '도체 저항 환산 (20℃)', '导体电阻换算 (20℃)', 'Conductor resistance conversion (20℃)');
  D('b.title', '중량으로 단면적 구하기', '按重量求截面', 'Section area from weight');
  D('res.E', '계산 결과', '计算结果', 'Result');
  D('res.F', '계수', '系数', 'Coefficient');
  D('res.H', '편차', '偏差', 'Deviation');
  D('res.sE', '중량 환산 단면적', '称重截面', 'Section from weight');
  D('res.sH', '비율', '比例', 'Ratio');
  D('res.unit20', '20℃ 환산', '换算为 20℃', 'at 20℃');
  D('btn.copy', '결과 복사', '复制结果', 'Copy result');
  D('btn.copied', '복사됨', '已复制', 'Copied');
  D('btn.copyAll', '두 계산 모두 복사', '复制两项计算', 'Copy both results');
  D('btn.reset', '처음 값으로', '恢复初始值', 'Reset values');
  D('btn.undo', '되돌리기', '撤销', 'Undo');
  D('hint.A', '표준저항과 실측 저항은 엑셀처럼 같은 기준 단위로 넣으세요. 예: 실측 mΩ, 길이 m 이면 결과는 Ω/km',
    '标准电阻和实测电阻请像 Excel 一样使用相同的基准单位。例：实测为 mΩ、长度为 m 时，结果为 Ω/km',
    'Enter the standard and measured resistance in the same base unit, as in a spreadsheet. Example: measured in mΩ and length in m gives a result in Ω/km');
  D('hint.B', '시료의 길이와 무게로 단면적을 구하고, 표준 단면적과 비교합니다.',
    '用试样的长度和重量求截面积，并与标称截面比较。',
    'Finds the section area from the sample length and weight, and compares it with the nominal section.');
  D('f.model', '모델', '型号', 'Model');
  D('f.spec', '규격', '规格', 'Spec');
  D('f.T', '온도', '温度', 'Temperature');
  D('f.G', '길이', '米数', 'Length');
  D('f.C', '표준저항', '标准电阻', 'Standard resistance');
  D('f.D', '실측 저항', '实测值', 'Measured resistance');
  D('f.sB', '표준 단면적', '标称截面', 'Nominal section');
  D('f.sC', '측정 길이', '测量长度', 'Measured length');
  D('f.sD', '중량', '重量', 'Weight');
  D('f.sG', '밀도', '材料的密度', 'Density');
  D('formula', '계산식', '计算公式', 'Formula');
  D('w.what.std', '표준', '标准值', 'the standard');
  D('w.what.sec', '표준 단면적', '标称截面', 'the nominal section');
  D('w.same', '{what}과 같음 (소수 둘째 자리 기준)', '与{what}相同（按小数点后两位）', 'Same as {what} (to 2 decimals)');
  D('w.high', '{what}보다 {pct}% 높음', '比{what}高 {pct}%', '{pct}% higher than {what}');
  D('w.low', '{what}보다 {pct}% 낮음', '比{what}低 {pct}%', '{pct}% lower than {what}');
  D('msg.needSec', '표준 단면적을 넣으면 나옵니다', '填入标称截面后显示', 'Enter the nominal section to see this');
  D('err.empty', '값을 입력하세요.', '请输入数值。', 'Enter a value.');
  D('err.comma', '쉼표가 소수점인지 천 단위인지 알 수 없습니다. 소수점은 점(.)으로 쓰세요. 예: 2.21',
    '无法判断逗号是小数点还是千位分隔符。小数点请用句点（.）。例：2.21',
    'Cannot tell whether the comma is a decimal point or a thousands separator. Use a period (.) for decimals. Example: 2.21');
  D('err.nan', '숫자만 입력하세요. 예: 2.21', '请只输入数字。例：2.21', 'Enter numbers only. Example: 2.21');
  D('err.big', '너무 큰 값입니다.', '数值过大。', 'The value is too large.');
  D('err.neg', '음수는 쓸 수 없습니다.', '不能使用负数。', 'Negative numbers are not allowed.');
  D('err.pos', '0보다 커야 합니다.', '必须大于 0。', 'Must be greater than 0.');
  D('err.posG', '길이는 0보다 커야 합니다.', '长度必须大于 0。', 'Length must be greater than 0.');
  D('err.posC', '측정 길이는 0보다 커야 합니다.', '测量长度必须大于 0。', 'Measured length must be greater than 0.');
  D('err.posRho', '밀도는 0보다 커야 합니다.', '密度必须大于 0。', 'Density must be greater than 0.');
  D('err.temp', '온도가 {low}℃ 이하이면 계수의 분모({b}+T)가 0 이하가 되어 계산할 수 없습니다.',
    '温度为 {low}℃ 或更低时，系数的分母（{b}+T）小于等于 0，无法计算。',
    'At {low}℃ or below, the coefficient denominator ({b}+T) is 0 or less and cannot be calculated.');
  D('err.c0', '표준저항이 0이면 편차를 계산할 수 없습니다.', '标准电阻为 0 时无法计算偏差。', 'The deviation cannot be calculated when the standard resistance is 0.');
  D('err.calc', '계산할 수 없습니다. 입력값을 확인하세요.', '无法计算，请检查输入值。', 'Cannot calculate. Check the entered values.');
  D('err.kind', '알 수 없는 종류입니다.', '未知的类型。', 'Unknown kind.');
  D('cp.ok', '복사했습니다. 붙여넣기 하세요.', '已复制，请粘贴。', 'Copied. Paste it where you need it.');
  D('cp.fail', '자동 복사가 막혔습니다. 아래 글을 길게 눌러 복사하세요.', '自动复制被拦截，请长按下方文字复制。', 'Automatic copy was blocked. Press and hold the text below to copy it.');
  D('cp.box', '복사가 막혔습니다. 글이 선택되어 있습니다. 길게 눌러 복사하세요.', '复制被拦截，文字已选中，请长按复制。', 'Copy was blocked. The text is selected; press and hold to copy.');
  D('cp.prefixA', '도체 저항 환산 - ', '导体电阻换算 - ', 'Conductor resistance conversion - ');
  D('cp.prefixB', '중량 단면적 - ', '称重截面 - ', 'Section from weight - ');
  D('undo.msg', '이 재질의 입력값을 처음 값으로 되돌렸습니다.', '已将此材质的输入值恢复为初始值。', 'Inputs for this material were reset to their initial values.');
  D('foot.note', '재질별 입력값은 이 기기에 저장됩니다. 합격, 불합격 판정은 하지 않습니다.', '各材质的输入值保存在本机。本应用不做合格/不合格判定。', 'Inputs for each material are saved on this device. The app does not judge pass or fail.');

  /* 복사되는 결과 글(한 줄에 한 항목) */
  D('cp.titleA', '[{mat} 도체 저항 환산]', '[{mat}导体电阻换算]', '[{mat} conductor resistance conversion]');
  D('cp.titleB', '[{mat} 중량 단면적]', '[{mat}按重量求截面]', '[{mat} section from weight]');
  D('cp.model', '모델', '型号', 'Model');
  D('cp.spec', '규격', '规格', 'Specification');
  D('cp.T', '온도', '温度', 'Temperature');
  D('cp.C', '표준 저항', '标准电阻', 'Standard resistance');
  D('cp.D', '실측 저항', '实测值', 'Measured resistance');
  D('cp.G', '길이', '米数', 'Length');
  D('cp.F', '온도 계수', '系数', 'Temperature coefficient');
  D('cp.E', '계산 결과', '计算结果', 'Result');
  D('cp.H', '편차', '偏差', 'Deviation');
  D('cp.sB', '표준 단면적', '标称截面', 'Nominal section');
  D('cp.sC', '측정 길이', '测量长度', 'Measured length');
  D('cp.sD', '중량', '重量', 'Weight');
  D('cp.sG', '밀도', '材料的密度', 'Density');
  D('cp.sE', '중량 환산 단면적', '称重截面', 'Section from weight');
  D('cp.sH', '비율', '比例', 'Ratio');

  /* ================= 설치·공유 화면 ================= */
  D('inst.title', '설치·공유', '安装·分享', 'Install & Share');
  D('env.badgeOpen', '먼저 브라우저로 여세요', '请先用浏览器打开', 'Open it in a browser first');
  D('env.badge', '지금 쓰는 환경', '当前使用环境', 'Your current setup');
  D('nt.generic', '메뉴 이름은 폰과 버전에 따라 다를 수 있습니다.', '菜单名称因手机和系统版本而异。', 'Menu names may differ by phone and version.');
  D('btn.apkInstall', 'APK 내려받아 설치', '下载并安装 APK', 'Download and install the APK');
  D('btn.pwa', '홈 화면에 설치', '安装到主屏幕', 'Install to home screen');
  D('btn.kakaoExt', '다른 브라우저로 열기', '用其他浏览器打开', 'Open in another browser');
  D('btn.wcCopy', '링크 복사 후 브라우저에 붙여넣기', '复制链接，粘贴到浏览器', 'Copy link, then paste in a browser');
  D('ext.kakao', '열리지 않으면 오른쪽 위(또는 아래) 메뉴에서 “다른 브라우저로 열기”를 누르세요.', '如果没有跳转，请点右上角（或下方）菜单中的“用其他浏览器打开”。', 'If nothing opens, tap the menu at the top right (or bottom) and choose “Open in another browser”.');
  D('ext.wcOk', '복사했습니다. 휴대폰 브라우저(크롬·삼성 인터넷·사파리) 주소창에 붙여넣으세요.', '已复制，请粘贴到手机浏览器（Chrome、三星浏览器、Safari）的地址栏。', 'Copied. Paste it into the address bar of your phone browser (Chrome, Samsung Internet or Safari).');
  D('ext.wcFail', '자동 복사가 막혔습니다. 오른쪽 위 “···” 를 눌러 “브라우저에서 열기”를 고르세요.', '自动复制失败。请点右上角“···”，选择“在浏览器中打开”。', 'Automatic copy failed. Tap “···” at the top right and choose “Open in browser”.');

  D('apk.h', '안드로이드 앱(APK) 내려받기', '下载安卓应用（APK）', 'Download the Android app (APK)');
  D('apk.p', '구글 플레이나 크롬이 없는 폰(화웨이·샤오미·오포·비보·아너 등)에서도 설치됩니다. 인터넷이 없어도 동작하고 인터넷 권한 자체가 없습니다.',
    '没有 Google Play 或 Chrome 的手机（华为、小米、OPPO、vivo、荣耀等）也能安装。无需联网即可使用，应用本身不申请网络权限。',
    'Installs even on phones without Google Play or Chrome (Huawei, Xiaomi, OPPO, vivo, Honor and others). It works without internet and has no internet permission at all.');
  D('apk.btn', 'APK 내려받기', '下载 APK', 'Download APK');
  D('apk.meta', '버전 {v} · {size} · {date} / SHA-256: {sha}', '版本 {v} · {size} · {date} / SHA-256: {sha}', 'Version {v} · {size} · {date} / SHA-256: {sha}');
  D('apk.note', '설치할 때 “출처를 알 수 없는 앱” 안내가 나옵니다. 이 앱은 앱스토어에 올리지 않은 파일을 직접 설치하는 것이라 정상적으로 나오는 화면입니다. 허용해야 하는 대상은 이 앱이 아니라 APK 를 연 앱(브라우저·파일 관리자)입니다. 허용 위치는 폰마다 다르고, 일부 폰은 보안 검사 화면을 한 번 더 보여 줄 수 있습니다(아래 “기종별 허용 위치”).',
    '安装时会出现“未知来源应用”提示：这是直接安装未上架应用时的正常提示。需要允许的是打开 APK 的应用（浏览器/文件管理器），而不是本应用；部分手机还会多一道安全检查（见下方“各机型允许位置”）。',
    'During installation you will see an “unknown source app” notice. This is normal, because the app is installed directly from a file instead of an app store. What you must allow is not this app but the app that opened the APK (your browser or file manager). The location differs by phone, and some phones show one more security check (see “Where to allow it, by phone” below).');
  D('apk.locH', '기종별 허용 위치', '各机型允许位置', 'Where to allow it, by phone');
  D('apk.loc1', '안드로이드 8 이상 공통: “출처를 알 수 없는 앱 설치” 권한이 앱마다 있습니다. APK 를 연 브라우저나 파일 앱에 허용을 주세요.',
    '安卓 8 及以上通用：“安装未知应用”权限按应用分别设置。请给打开 APK 的浏览器或文件管理器授权。',
    'Android 8 and later: the “Install unknown apps” permission is set per app. Allow it for the browser or file app that opened the APK.');
  D('apk.loc2', '아너: 설정 → 개인정보 및 보안(또는 보안) → 추가 보안 설정 → 외부 출처 앱 설치 → 해당 앱 허용.',
    '荣耀：设置 > 隐私和安全（或安全）> 更多安全设置 > 安装外部来源应用 > 允许对应的应用。',
    'Honor: Settings → Privacy and security (or Security) → More security settings → Install apps from external sources → allow that app.');
  D('apk.loc3', '샤오미: 설정 → 보안(개인정보 보호) → 특별 권한 → 알 수 없는 앱 설치.',
    '小米：设置 > 安全（隐私保护）> 特殊权限 > 安装未知应用。',
    'Xiaomi: Settings → Security (Privacy) → Special permissions → Install unknown apps.');
  D('apk.loc4', '오포: 설정 → 보안 → 출처 불명 앱 설치.', 'OPPO：设置 > 安全 > 安装未知来源应用。', 'OPPO: Settings → Security → Install unknown source apps.');
  D('apk.loc5', '비보·삼성 등: 설치 중 나오는 안내 화면의 “설정” 버튼을 따라가면 허용 화면이 열립니다.',
    'vivo、三星等：安装时出现的提示窗口里点“设置”，即可进入允许页面。',
    'vivo, Samsung and others: tap “Settings” on the notice shown during installation to open the permission screen.');
  D('apk.loc6', '구글 Play 프로텍트가 직접 설치한 앱을 검사해 경고를 보여 줄 수 있습니다. 경고가 뜨면 내용을 읽고 이 앱을 설치할지 직접 결정하세요.',
    'Google Play 保护机制可能会检查直接安装的应用并显示警告。出现警告时请阅读内容，自行决定是否安装本应用。',
    'Google Play Protect may scan apps installed directly and show a warning. If one appears, read it and decide for yourself whether to install this app.');
  D('apk.loc7', '구글은 2026~2027년에 걸쳐 앱 개발자 확인 제도를 단계적으로 넓히고 있고, 직접 내려받아 설치하는 앱에는 2026-07 시점에 아직 적용하지 않는다고 밝혔습니다. 앞으로 설치 방식이 바뀔 수 있습니다.',
    '谷歌正在 2026～2027 年分阶段扩大应用开发者验证制度，并表示截至 2026 年 7 月尚不适用于直接下载安装的应用。今后安装方式可能会改变。',
    'Google is expanding its app developer verification step by step through 2026–2027 and stated in July 2026 that it does not yet apply to apps downloaded and installed directly. The way to install may change in the future.');

  D('share.title', 'QR 로 설치 주소 공유', '扫码安装 · 分享链接', 'Share via QR code');
  D('share.titleRecv', '다른 사람에게 보내기', '发给别人', 'Send to someone else');
  D('share.qrAlt', '설치 주소 QR 코드', '安装地址二维码', 'QR code of the install address');
  D('share.scan', '카메라 또는 위챗의 “스캔”으로 찍으세요', '用手机相机或微信“扫一扫”扫描', 'Scan with your phone camera or WeChat “Scan”');
  D('share.group', '링크 보내기', '发送链接', 'Send the link');
  D('s.kakao', '카카오톡 보내기', '发给 KakaoTalk', 'Send to KakaoTalk');
  D('s.wechat', '위챗 보내기', '发给微信', 'Send to WeChat');
  D('s.any', '다른 앱 보내기', '发给其他应用', 'Send to other app');
  D('s.copy', '링크 복사', '复制链接', 'Copy link');
  D('share.addr', '설치 주소', '安装地址', 'Install address');
  D('share.qrPng', 'QR 이미지 열기', '打开二维码图片', 'Open QR image');
  D('share.qrNote', 'QR 이미지는 길게 눌러 저장한 뒤 메신저로 보내거나 인쇄해 붙일 수 있습니다.', '长按二维码图片可保存，之后可通过聊天软件转发或打印张贴。', 'Press and hold the QR image to save it, then send it by messenger or print it.');
  D('share.text', '전선 도체 계산기 설치: {url}', '电线导体计算器 安装：{url}', 'Wire Conductor Calculator - install: {url}');
  D('share.title2', '전선 도체 계산기', '电线导体计算器', 'Wire Conductor Calculator');
  D('sh.kakao', '카카오톡', 'KakaoTalk', 'KakaoTalk');
  D('sh.wechat', '위챗', '微信', 'WeChat');
  D('sh.any', '선택한 앱', '所选应用', 'the selected app');
  D('sh.opened', '{app} 보내기 창을 열었습니다. 대화 상대를 고르세요.', '已打开 {app} 发送窗口，请选择聊天对象。', 'The {app} send window is open. Choose who to send it to.');
  D('sh.openedAny', '공유 창을 열었습니다. 보낼 앱을 고르세요.', '已打开分享窗口，请选择应用。', 'The share window is open. Choose an app.');
  D('sh.openedWeb', '목록에서 {app} 선택. 공유 창을 열었습니다.', '已打开分享窗口，请在列表中选择 {app}。', 'The share window is open. Choose {app} from the list.');
  D('sh.openedWebAny', '공유 창을 열었습니다.', '已打开分享窗口。', 'The share window is open.');
  D('sh.noApp', '{app} 앱이 이 폰에 없습니다. 링크를 복사했으니 다른 방법으로 보내세요.', '本机没有 {app}，链接已复制，请用其他方式发送。', '{app} is not installed on this phone. The link was copied; send it another way.');
  D('sh.noAppFail', '이 폰에 {app} 앱이 없고 자동 복사도 막혔습니다. 아래 주소를 길게 눌러 복사하세요.', '本机没有 {app}，自动复制也被拦截。请长按下方地址复制。', '{app} is not installed and automatic copy was blocked. Press and hold the address below to copy it.');
  D('sh.paste', '링크를 복사했습니다. {app} 대화창에 붙여넣어 보내세요.', '链接已复制，请粘贴到 {app} 聊天中发送。', 'Link copied. Paste it into a {app} chat to send it.');
  D('sh.copied', '복사했습니다. 붙여넣기 하세요.', '已复制，请粘贴。', 'Copied. Paste it where you need it.');
  D('sh.fail', '자동 복사가 막혔습니다. 아래 주소를 길게 눌러 복사하세요.', '自动复制被拦截，请长按下方地址复制。', 'Automatic copy was blocked. Press and hold the address below to copy it.');
  D('all.sum', '다른 폰·브라우저 설치 방법', '其他手机与浏览器的安装方法', 'Install methods for other phones and browsers');
  D('guide.link', '사용 설명서 보기', '查看使用说明', 'Open the user guide');

  /* ---- 환경별 안내: 제목(env.t.*) ---- */
  D('env.t.wechat-android', '위챗 안에서 열렸습니다', '当前在微信内打开', 'Opened inside WeChat');
  D('env.t.wechat-ios', '위챗 안에서 열렸습니다', '当前在微信内打开', 'Opened inside WeChat');
  D('env.t.wechat-other', '위챗 안에서 열렸습니다', '当前在微信内打开', 'Opened inside WeChat');
  D('env.t.kakao-android', '카카오톡 안에서 열렸습니다', '当前在 KakaoTalk 内打开', 'Opened inside KakaoTalk');
  D('env.t.kakao-ios', '카카오톡 안에서 열렸습니다', '当前在 KakaoTalk 内打开', 'Opened inside KakaoTalk');
  D('env.t.android-chrome', '안드로이드 크롬', '安卓 Chrome', 'Android Chrome');
  D('env.t.android-edge', '안드로이드 엣지', '安卓 Edge', 'Android Edge');
  D('env.t.android-firefox', '안드로이드 파이어폭스', '安卓 Firefox', 'Android Firefox');
  D('env.t.samsung', '삼성 인터넷', '三星浏览器', 'Samsung Internet');
  D('env.t.huawei', '화웨이 브라우저', '华为浏览器', 'Huawei Browser');
  D('env.t.harmony-next', '하모니OS NEXT(순수 하모니)', '纯血鸿蒙 HarmonyOS NEXT', 'HarmonyOS NEXT');
  D('env.t.xiaomi', '샤오미 브라우저', '小米浏览器', 'Xiaomi Browser');
  D('env.t.oppo', 'OPPO 브라우저', 'OPPO 浏览器', 'OPPO Browser');
  D('env.t.vivo', 'vivo 브라우저', 'vivo 浏览器', 'vivo Browser');
  D('env.t.honor', '아너 브라우저', '荣耀浏览器', 'Honor Browser');
  D('env.t.cn-browser', 'UC·QQ 등 중국 브라우저', 'UC / QQ 等国产浏览器', 'UC, QQ and other Chinese browsers');
  D('env.t.android-other', '안드로이드 브라우저', '安卓浏览器', 'Android browser');
  D('env.t.ios-safari', '아이폰 사파리', 'iPhone Safari', 'iPhone Safari');
  D('env.t.ios-other', '아이폰의 다른 브라우저', 'iPhone 其他浏览器', 'Other browsers on iPhone');
  D('env.t.desktop', '컴퓨터', '电脑', 'Computer');
  D('env.t.apk-app', '앱으로 실행 중', '已作为应用运行', 'Running as the app');

  /* ---- 환경별 안내: 단계(st.*) ---- */
  D('st.wcMenu', '오른쪽 위 “···” 를 누르세요', '点右上角“···”', 'Tap “···” at the top right');
  D('st.wcBrowser', '“브라우저에서 열기” 를 누르세요', '选择“在浏览器中打开”', 'Tap “Open in browser”');
  D('st.wcSafari', '“Safari에서 열기” 를 누르세요', '选择“在 Safari 中打开”', 'Tap “Open in Safari”');
  D('st.afterOpen', '열린 브라우저에서 이 화면의 안내를 따라 설치하세요', '在打开的浏览器中按本页提示安装', 'In the browser that opens, follow this page to install');
  D('st.iosAdd', 'Safari 아래(또는 위) 공유 버튼 → “홈 화면에 추가”', '在 Safari 点分享按钮 →“添加到主屏幕”', 'In Safari tap the Share button → “Add to Home Screen”');
  D('st.kkMenuA', '오른쪽 위(또는 아래)의 메뉴(점 세 개·≡)를 누르세요', '点右上角（或下方）的菜单（三个点或≡）', 'Tap the menu at the top right (or bottom): three dots or ≡');
  D('st.kkOther', '“다른 브라우저로 열기” 를 누르세요', '选择“用其他浏览器打开”', 'Tap “Open in another browser”');
  D('st.kkMenuI', '메뉴(점 세 개·공유 아이콘)를 누르세요', '点菜单（三个点或分享图标）', 'Tap the menu (three dots or the share icon)');
  D('st.kkSafari', '“Safari로 열기” 를 누르세요', '选择“用 Safari 打开”', 'Tap “Open in Safari”');
  D('st.chrome1', '오른쪽 위 메뉴(점 세 개) → “앱 설치” 또는 “홈 화면에 추가”', '点右上角菜单（三个点）→“安装应用”或“添加到主屏幕”', 'Tap the menu at the top right (three dots) → “Install app” or “Add to Home screen”');
  D('st.chrome2', '“설치” 를 누르면 홈 화면에 아이콘이 생깁니다', '点“安装”，主屏幕会出现图标', 'Tap “Install” and an icon appears on your home screen');
  D('st.edge1', '메뉴(≡) → “휴대폰에 추가” 또는 “홈 화면에 추가”', '菜单（≡）→“添加到手机”或“添加到主屏幕”', 'Menu (≡) → “Add to phone” or “Add to Home screen”');
  D('st.ff1', '메뉴(점 세 개) → “설치” 또는 “홈 화면에 추가”', '菜单（三个点）→“安装”或“添加到主屏幕”', 'Menu (three dots) → “Install” or “Add to Home screen”');
  D('st.sam1', '주소창 오른쪽의 + 아이콘이 보이면 눌러 “홈 화면”을 고르세요', '若地址栏右侧有“+”图标，点它并选择“主屏幕”', 'If you see a + icon on the right of the address bar, tap it and choose “Home screen”');
  D('st.sam2', '+ 아이콘이 없으면 메뉴 → “현재 페이지 추가” → “홈 화면”', '没有“+”时：菜单 →“添加页面到”→“主屏幕”', 'If there is no + icon: menu → “Add page to” → “Home screen”');
  D('st.hw1', '구글 서비스가 없는 화웨이 폰은 아래 APK 를 내려받아 설치하는 방법이 가장 확실합니다', '没有 Google 服务的华为手机，建议直接下载下方 APK 安装', 'On a Huawei phone without Google services, the most reliable way is to download and install the APK below');
  D('st.hw2', '브라우저 메뉴 → “바탕화면에 추가” 도 가능한 경우가 있으나 기종마다 다릅니다', '浏览器菜单中的“添加到桌面”因机型而异', 'Some browsers also offer “Add to desktop” in the menu, but it differs by model');
  D('st.next1', 'APK 는 설치되지 않습니다(안드로이드 앱 비호환).', '不支持安装 APK（不兼容安卓应用）。', 'APKs cannot be installed (Android apps are not compatible).');
  D('st.next2', '브라우저 메뉴에서 “바탕화면에 추가” 또는 즐겨찾기에 넣어 쓰세요', '请在浏览器菜单中选择“添加到桌面”或收藏本页', 'Use “Add to desktop” in the browser menu, or bookmark this page');
  D('st.apkBest', '아래 APK 를 내려받아 설치하는 방법이 가장 확실합니다', '最稳妥的方式是下载下方 APK 安装', 'The most reliable way is to download and install the APK below');
  D('st.apkDown', '아래 APK 를 내려받아 설치하세요', '请下载下方 APK 安装', 'Download and install the APK below');
  D('st.apkDownBest', '아래 APK 를 내려받아 설치하세요(가장 확실)', '请下载下方 APK 安装（最稳妥）', 'Download and install the APK below (most reliable)');
  D('st.addDesk', '브라우저 메뉴에 “바탕화면에 추가”가 있으면 그것도 됩니다', '浏览器菜单里有“添加到桌面”也可以', 'If the browser menu has “Add to desktop”, that works too');
  D('st.cnOther', '안 되면 크롬이나 삼성 인터넷으로 이 주소를 여세요', '不行请改用 Chrome 或三星浏览器打开本页', 'If it does not work, open this address in Chrome or Samsung Internet');
  D('st.otherChrome', '크롬에서 열면 “앱 설치”로도 설치됩니다', '用 Chrome 打开也可通过“安装应用”安装', 'In Chrome you can also install it with “Install app”');
  D('st.iosShare', '아래(또는 위) 공유 버튼(네모에서 화살표가 나온 모양)을 누르세요', '点底部（或顶部）的分享按钮（方框带箭头的图标）', 'Tap the Share button at the bottom (or top): a square with an arrow');
  D('st.iosAdd2', '목록을 내려 “홈 화면에 추가” 를 누르세요', '下拉列表，选择“添加到主屏幕”', 'Scroll the list and tap “Add to Home Screen”');
  D('st.iosAdd3', '오른쪽 위 “추가” 를 누르면 홈 화면에 앱 아이콘이 생깁니다', '点右上角“添加”，主屏幕出现图标', 'Tap “Add” at the top right and the app icon appears on your home screen');
  D('st.iosO1', '공유 메뉴에 “홈 화면에 추가” 가 보이면 그것을 누르세요(iOS 16.4 이상)', '若分享菜单里有“添加到主屏幕”请点它（iOS 16.4 及以上）', 'If the share menu shows “Add to Home Screen”, tap it (iOS 16.4 or later)');
  D('st.iosO2', '보이지 않으면 이 주소를 Safari 로 열어 “홈 화면에 추가” 하세요', '没有的话，请用 Safari 打开本页再“添加到主屏幕”', 'If it is not there, open this address in Safari and use “Add to Home Screen”');
  D('st.deskMenu', '크롬·엣지 주소창 오른쪽 설치 아이콘(⊕) 또는 메뉴 → “앱으로 설치”', 'Chrome / Edge 地址栏右侧安装图标或菜单 →“安装为应用”', 'Chrome / Edge: the install icon (⊕) at the right of the address bar, or menu → “Install as app”');
  D('st.deskScan', '휴대폰에서는 QR 을 카메라나 위챗으로 찍으세요', '手机请用相机或微信扫描二维码', 'On a phone, scan the QR code with the camera or WeChat');
  D('st.appShare', '이미 설치된 앱입니다. QR·버튼으로 다른 사람에게 공유하세요', '这已是安装好的应用，可用二维码或按钮分享给他人', 'This app is already installed. Share it with others using the QR code and buttons');

  /* ---- 환경별 안내: 덧말(nt.*) ---- */
  D('nt.wcBlock', '위챗은 앱(APK) 내려받기를 막는 경우가 많다고 알려져 있습니다. 꼭 브라우저로 여세요.', '据了解，微信常会拦截 APK 下载，请务必用浏览器打开。', 'WeChat is known to often block APK downloads. Be sure to open this in a browser.');
  D('nt.wcIos', '아이폰에는 APK 가 없습니다. 홈 화면에 추가하면 앱처럼 씁니다.', 'iPhone 没有 APK，添加到主屏幕后即可像 App 一样使用。', 'iPhone has no APK. Add it to the home screen to use it like an app.');
  D('nt.kkBlock', '카카오톡 안 브라우저에서는 앱 내려받기·설치가 막힐 수 있습니다.', 'KakaoTalk 内置浏览器可能无法下载或安装。', 'Downloads and installs may be blocked in the KakaoTalk in-app browser.');
  D('nt.chrome', '메뉴 이름은 크롬 버전에 따라 조금 다를 수 있습니다.', '菜单名称因 Chrome 版本略有不同。', 'Menu names differ slightly by Chrome version.');
  D('nt.next', '하모니OS 6(NEXT) 는 APK 가 안 됩니다. 이 안내가 보이면 NEXT 가 아닌 화웨이 폰입니다.', '纯血鸿蒙（HarmonyOS NEXT）不支持 APK。如果看到本提示，说明不是 NEXT 的华为手机。', 'HarmonyOS 6 (NEXT) cannot run APKs. If you see this notice, your Huawei phone is not NEXT.');
  D('nt.ios', '아이폰에는 APK 가 없습니다. 이 방법이 설치입니다.', 'iPhone 没有 APK，此方法即为安装。', 'iPhone has no APK. This method is the installation.');

  /* ================= 사용 설명서 ================= */
  D('guide.title', '사용 설명서', '使用说明', 'User guide');
  D('guide.sub', '설치부터 계산·복사·보내기까지 한 번에', '从安装到计算、复制、分享，一页看懂', 'From installing to calculating, copying and sharing');
  D('guide.nav.install', '설치하기', '安装', 'Install');
  D('guide.nav.use', '사용하기', '使用', 'Use');
  D('guide.nav.help', '안 될 때', '遇到问题', 'Troubleshooting');

  D('g.i.h', '설치하기', '安装', 'Install');
  D('g.i.pick', '내 상황에 맞는 곳 하나만 따라 하세요.', '请只看与你情况相符的一项，照着做即可。', 'Follow only the one section that matches your situation.');

  D('g.qr.h', '안드로이드 · QR 코드로 받은 경우', '安卓手机 · 通过二维码获得', 'Android · you have the QR code');
  D('g.qr.1', '폰 카메라(또는 위챗의 “스캔”)로 QR 코드를 찍습니다.', '用手机相机（或微信的“扫一扫”）扫描二维码。', 'Scan the QR code with your phone camera (or WeChat “Scan”).');
  D('g.qr.2', '나오는 링크를 누르면 브라우저에 이 설치 화면이 열립니다. 카카오톡이나 위챗 안에서 열렸다면 아래 해당 항목으로 가세요.', '点击出现的链接，浏览器会打开本安装页面。如果是在 KakaoTalk 或微信里打开的，请看下面对应的一项。', 'Tap the link that appears and this install screen opens in your browser. If it opened inside KakaoTalk or WeChat, go to the matching section below.');
  D('g.qr.3', '“{btn}” 버튼을 누릅니다.', '点“{btn}”按钮。', 'Tap the “{btn}” button.');
  D('g.qr.4', '다 받으면 화면 위쪽 알림이나 “다운로드” 폴더에서 wire-calc.apk 를 엽니다.', '下载完成后，从屏幕上方的通知或“下载”文件夹中打开 wire-calc.apk。', 'When the download finishes, open wire-calc.apk from the notification at the top of the screen or from the “Downloads” folder.');
  D('g.qr.5', '“출처를 알 수 없는 앱” 안내가 나오면 아래 “허용 화면 설명”대로 허용한 뒤 “설치”를 누릅니다.', '如果出现“未知来源应用”提示，请按下面“允许页面说明”操作后点“安装”。', 'If the “unknown source app” notice appears, allow it as described in “About the permission screen” below, then tap “Install”.');
  D('g.qr.6', '설치가 끝나면 “열기”를 누르거나 홈 화면의 “{app}” 아이콘을 누릅니다.', '安装完成后点“打开”，或点击主屏幕上的“{app}”图标。', 'When the installation finishes, tap “Open” or tap the “{app}” icon on your home screen.');

  D('g.kk.h', '카카오톡으로 받은 경우', '通过 KakaoTalk 收到链接', 'You received it in KakaoTalk');
  D('g.kk.1', '카카오톡에서 받은 링크를 누릅니다. 카카오톡 안의 작은 브라우저로 열립니다.', '点击在 KakaoTalk 中收到的链接，会在 KakaoTalk 内置的小浏览器里打开。', 'Tap the link you received in KakaoTalk. It opens in KakaoTalk’s built-in browser.');
  D('g.kk.2', '맨 위의 “{btn}” 버튼을 누릅니다. 열리지 않으면 화면 오른쪽 위(또는 아래) 메뉴에서 “다른 브라우저로 열기”를 누릅니다.', '点最上方的“{btn}”按钮。如果没有跳转，请点屏幕右上角（或下方）菜单中的“用其他浏览器打开”。', 'Tap the “{btn}” button at the top. If nothing opens, tap the menu at the top right (or bottom) and choose “Open in another browser”.');
  D('g.kk.3', '열린 브라우저에서 위 “QR 코드로 받은 경우”의 3번부터 따라 합니다.', '在打开的浏览器中，从上面“通过二维码获得”的第 3 步开始照做。', 'In the browser that opens, continue from step 3 of “Android · you have the QR code” above.');

  D('g.wc.h', '위챗으로 받은 경우', '通过微信收到链接', 'You received it in WeChat');
  D('g.wc.1', '위챗에서 받은 링크를 누릅니다.', '点击在微信中收到的链接。', 'Tap the link you received in WeChat.');
  D('g.wc.2', '위챗 안에서는 앱(APK) 내려받기가 막히는 경우가 많다고 알려져 있습니다. 그래서 먼저 브라우저로 나가야 합니다.', '据了解，微信里常会拦截 APK 下载，所以需要先用浏览器打开。', 'WeChat is known to often block APK downloads, so you first need to open the link in a browser.');
  D('g.wc.3', '맨 위의 “{btn}”를 누른 뒤, 폰의 브라우저(크롬·삼성 인터넷 등)를 열어 주소창에 붙여넣습니다. 또는 오른쪽 위 “···”를 눌러 “브라우저에서 열기”를 고릅니다(메뉴 이름은 폰마다 다를 수 있습니다).', '点最上方的“{btn}”，然后打开手机浏览器（Chrome、三星浏览器等），粘贴到地址栏。也可以点右上角“···”，选择“在浏览器中打开”（菜单名称可能因手机而异）。', 'Tap “{btn}” at the top, then open your phone browser (Chrome, Samsung Internet and so on) and paste into the address bar. Or tap “···” at the top right and choose “Open in browser” (the menu name may differ by phone).');
  D('g.wc.4', '열린 브라우저에서 “QR 코드로 받은 경우”의 3번부터 따라 합니다.', '在打开的浏览器中，从“通过二维码获得”的第 3 步开始照做。', 'In the browser that opens, continue from step 3 of the QR section.');

  D('g.cn.h', '중국 폰(구글 서비스 없음)', '国产手机（没有 Google 服务）', 'Chinese phone (no Google services)');
  D('g.cn.p', '화웨이·샤오미·오포·비보·아너 폰은 구글 크롬이나 플레이 스토어가 없어도 이 앱(APK)을 설치할 수 있습니다.', '华为、小米、OPPO、vivo、荣耀手机即使没有 Google Chrome 或 Play 商店，也可以安装本应用（APK）。', 'Huawei, Xiaomi, OPPO, vivo and Honor phones can install this app (APK) even without Google Chrome or the Play Store.');
  D('g.cn.1', '폰의 기본 브라우저(또는 UC·QQ 등)에서 설치 화면을 엽니다.', '用手机自带浏览器（或 UC、QQ 等）打开安装页面。', 'Open this install screen in the phone’s default browser (or UC, QQ and so on).');
  D('g.cn.2', '“{btn}” 버튼을 눌러 내려받습니다.', '点“{btn}”按钮下载。', 'Tap the “{btn}” button to download.');
  D('g.cn.3', '받은 파일 wire-calc.apk 를 엽니다(브라우저의 다운로드 목록 또는 “파일 관리”).', '打开下载好的 wire-calc.apk（浏览器的下载列表或“文件管理”）。', 'Open the downloaded wire-calc.apk (from the browser’s download list or your file manager).');
  D('g.cn.4', '“출처를 알 수 없는 앱” 안내가 나오면 허용하고 “설치”를 누릅니다.', '出现“未知来源应用”提示时先允许，再点“安装”。', 'If the “unknown source app” notice appears, allow it and tap “Install”.');
  D('g.cn.next', '하모니OS 6(NEXT) 폰은 APK 를 설치할 수 없습니다. 브라우저 메뉴의 “바탕화면에 추가”로 바로가기를 만들어 쓰세요. NEXT 폰에서 실제로 되는지는 아직 확인하지 못했습니다.', '纯血鸿蒙（HarmonyOS NEXT）手机无法安装 APK。请在浏览器菜单中用“添加到桌面”创建快捷方式。在 NEXT 手机上的实际效果我们尚未验证。', 'HarmonyOS NEXT phones cannot install APKs. Use “Add to desktop” in the browser menu to make a shortcut. We have not yet confirmed how this works on a NEXT phone.');

  D('g.ios.h', '아이폰', 'iPhone', 'iPhone');
  D('g.ios.p', '아이폰에는 APK 가 없습니다. 홈 화면에 추가하면 앱처럼 쓸 수 있습니다.', 'iPhone 没有 APK。添加到主屏幕后即可像 App 一样使用。', 'iPhone has no APK. Add the app to your home screen and use it like an app.');
  D('g.ios.1', 'Safari 에서 설치 화면을 엽니다(카카오톡·위챗 안에서 열렸다면 먼저 Safari 로 열기).', '用 Safari 打开安装页面（如果是在 KakaoTalk 或微信里打开的，请先改用 Safari 打开）。', 'Open this install screen in Safari (if it opened inside KakaoTalk or WeChat, open it in Safari first).');
  D('g.ios.2', '화면 아래(또는 위)의 공유 버튼을 누릅니다.', '点屏幕底部（或顶部）的分享按钮。', 'Tap the Share button at the bottom (or top) of the screen.');
  D('g.ios.3', '“홈 화면에 추가”를 누릅니다.', '点“添加到主屏幕”。', 'Tap “Add to Home Screen”.');
  D('g.ios.4', '오른쪽 위 “추가”를 누르면 홈 화면에 아이콘이 생깁니다.', '点右上角“添加”，主屏幕上就会出现图标。', 'Tap “Add” at the top right and the icon appears on your home screen.');

  D('g.unk.h', '“출처를 알 수 없는 앱” 화면 설명', '“未知来源应用”页面说明', 'About the “unknown source app” screen');
  D('g.unk.1', '이 앱은 앱스토어에 올리지 않은 파일(APK)을 직접 설치하는 것이라 이 안내가 나오는 것이 정상입니다.', '本应用是直接安装未上架应用商店的文件（APK），所以出现这个提示是正常的。', 'This app is installed directly from a file (APK) that is not in an app store, so this notice is normal.');
  D('g.unk.2', '허용해야 하는 것은 이 앱이 아니라 APK 파일을 연 앱(브라우저나 파일 관리자)입니다. “이 출처 허용” 같은 스위치를 켠 뒤 뒤로 돌아가 “설치”를 누릅니다.', '需要允许的不是本应用，而是打开 APK 文件的应用（浏览器或文件管理器）。打开“允许来自此来源”之类的开关，然后返回点“安装”。', 'What you allow is not this app but the app that opened the APK file (your browser or file manager). Turn on a switch such as “Allow from this source”, go back, then tap “Install”.');
  D('g.unk.3', '허용하는 위치는 폰마다 다릅니다. 아래는 알려진 경로입니다. 메뉴 이름은 폰과 버전에 따라 다를 수 있습니다.', '允许的位置因手机而异。以下是已知路径，菜单名称可能因手机和版本而不同。', 'Where to allow it differs by phone. These are the known paths. Menu names may differ by phone and version.');

  D('g.u.h', '사용하기', '使用', 'Use');
  D('g.u.mat.h', '재질 고르기', '选择材质', 'Choose the material');
  D('g.u.mat.p', '맨 위에서 “{al}”이나 “{cu}”를 누릅니다. 재질마다 입력값이 따로 저장되고, 화면 색이 알루미늄은 파랑, 구리는 주황으로 바뀝니다.', '在最上方点“{al}”或“{cu}”。每种材质的输入值分别保存，屏幕颜色铝为蓝色、铜为橙色。', 'At the top, tap “{al}” or “{cu}”. Inputs are saved separately for each material, and the screen color changes: blue for aluminum, orange for copper.');
  D('g.u.a.h', '① 도체 저항 환산', '① 导体电阻换算', '① Conductor resistance conversion');
  D('g.u.a.p', '현재 온도에서 측정한 저항을 20℃ 값으로 바꾸고, 표준저항과 얼마나 다른지 봅니다.', '把在当前温度下测得的电阻换算为 20℃ 的值，并查看与标准电阻相差多少。', 'Converts a resistance measured at the current temperature to its 20℃ value and shows how far it is from the standard resistance.');
  D('g.u.a.1', '“{T}”, “{G}”, “{C}”, “{D}” 칸에 값을 넣습니다. “{model}”·“{spec}” 칸은 메모용이라 비워도 됩니다.', '在“{T}”“{G}”“{C}”“{D}”栏中填入数值。“{model}”“{spec}”栏只是备注，可以不填。', 'Enter values in the “{T}”, “{G}”, “{C}” and “{D}” fields. “{model}” and “{spec}” are only notes and can stay empty.');
  D('g.u.a.2', '값을 넣는 즉시 맨 위 큰 숫자 “{E}”가 나옵니다. 그 아래 “{F}”는 계수, “{H}”는 표준과의 편차입니다.', '填入数值后，最上方立即显示大号数字“{E}”。其下的“{F}”是系数，“{H}”是与标准的偏差。', 'As soon as you enter values, the large number “{E}” appears at the top. Below it, “{F}” is the coefficient and “{H}” is the deviation from the standard.');
  D('g.u.a.ex', '따라 해 보기 ({mat}): {T}={vT}, {G}={vG}, {C}={vC}, {D}={vD} → {E} {rE}, {F} {rF}, {H} {rH}. 그 아래 문장: “{rW}”.',
    '跟着做（{mat}）：{T}={vT}，{G}={vG}，{C}={vC}，{D}={vD} → {E} {rE}，{F} {rF}，{H} {rH}。下方文字：“{rW}”。',
    'Try it ({mat}): {T}={vT}, {G}={vG}, {C}={vC}, {D}={vD} → {E} {rE}, {F} {rF}, {H} {rH}. The sentence below reads: “{rW}”.');
  D('g.u.b.h', '② 중량으로 단면적 구하기', '② 按重量求截面', '② Section area from weight');
  D('g.u.b.p', '시료의 길이와 무게로 단면적을 구하고, 표준 단면적과 비교합니다.', '用试样的长度和重量求出截面积，并与标称截面比较。', 'Finds the section area from the sample length and weight, and compares it with the nominal section.');
  D('g.u.b.1', '“{sC}”, “{sD}”, “{sG}” 칸에 값을 넣습니다. “{sB}”를 넣으면 비교 결과도 나오고, 비워 두면 “{sE}”만 나옵니다.', '在“{sC}”“{sD}”“{sG}”栏填入数值。填了“{sB}”还会显示比较结果；不填则只显示“{sE}”。', 'Enter values in “{sC}”, “{sD}” and “{sG}”. If you also enter “{sB}”, the comparison is shown; if you leave it empty, only “{sE}” is shown.');
  D('g.u.b.ex', '따라 해 보기 ({mat}): {sB}={vB}, {sC}={vC}, {sD}={vD}, {sG}={vG} → {sE} {rE}, {sH} {rH}. 그 아래 문장: “{rW}”.',
    '跟着做（{mat}）：{sB}={vB}，{sC}={vC}，{sD}={vD}，{sG}={vG} → {sE} {rE}，{sH} {rH}。下方文字：“{rW}”。',
    'Try it ({mat}): {sB}={vB}, {sC}={vC}, {sD}={vD}, {sG}={vG} → {sE} {rE}, {sH} {rH}. The sentence below reads: “{rW}”.');
  D('g.u.ex.note', '위 값은 이 앱에 같은 값을 넣어 나온 화면 그대로입니다. 값이 다르면 결과도 달라집니다.', '以上数值是在本应用中填入相同数值后显示的结果。数值不同，结果也会不同。', 'The results above are exactly what this app shows for those values. Different values give different results.');
  D('g.u.c.h', '결과 복사하기', '复制结果', 'Copy the result');
  D('g.u.c.p', '각 계산의 “{copy}”를 누르면 결과가 글로 복사됩니다. 카카오톡·위챗·메모 등에 붙여넣으세요. “{copyAll}”은 두 계산을 한 번에 복사합니다.', '点各项计算的“{copy}”，结果会以文字形式复制。可粘贴到 KakaoTalk、微信、备忘录等。“{copyAll}”可一次复制两项计算。', 'Tap “{copy}” on a calculation to copy its result as text, then paste it into KakaoTalk, WeChat, notes and so on. “{copyAll}” copies both calculations at once.');
  D('g.u.c.ex', '복사되는 글 예 (위 ① 예시):', '复制出的文字示例（上面的 ① 示例）：', 'Example of copied text (the ① example above):');
  D('g.u.s.h', '다른 사람에게 보내기', '分享给别人', 'Send it to someone');
  D('g.u.s.p', '위쪽 “{install}”를 누르면 QR 이 바로 나옵니다. QR 아래 “{kakao}”, “{wechat}”, “{any}”, “{copy}” 중 하나를 누르세요. 받은 사람은 링크를 열고 위 “설치하기”를 따라 하면 됩니다.', '点上方的“{install}”，二维码会立即出现。在二维码下方点“{kakao}”“{wechat}”“{any}”“{copy}”之一。收到的人打开链接，按上面的“安装”步骤操作即可。', 'Tap “{install}” at the top and the QR code appears right away. Below it, tap “{kakao}”, “{wechat}”, “{any}” or “{copy}”. The person who receives it opens the link and follows “Install” above.');
  D('g.u.l.h', '언어 바꾸기', '切换语言', 'Change the language');
  D('g.u.l.p', '화면 위쪽의 “한국어 / 中文 / English”에서 고릅니다. 입력한 값과 계산 결과는 그대로이고 글만 바뀝니다. 고른 언어는 이 기기에 기억됩니다.', '在屏幕上方的“한국어 / 中文 / English”中选择。输入的数值和计算结果不变，只是文字改变。所选语言会保存在本机。', 'Choose from “한국어 / 中文 / English” at the top of the screen. Your entered values and results stay the same; only the text changes. Your choice is remembered on this device.');
  D('g.u.save', '입력값은 이 기기에만 저장되고 밖으로 나가지 않습니다.', '输入的数值只保存在本机，不会外传。', 'Your entries are stored only on this device and are never sent out.');
  D('g.shot.calc', '계산기 화면 예시', '计算器界面示例', 'Calculator screen example');
  D('g.shot.share', '설치·공유 화면 예시', '安装·分享界面示例', 'Install & Share screen example');

  D('g.h.h', '안 될 때', '遇到问题', 'Troubleshooting');
  D('g.h.1.h', '설치가 막힐 때', '无法安装时', 'When installation is blocked');
  D('g.h.1.a', '“설치할 수 없음” 또는 “차단됨”이 나오면: 방금 APK 를 연 브라우저·파일 앱에 “출처를 알 수 없는 앱 설치”를 허용했는지 확인하세요.', '如果出现“无法安装”或“已拦截”：请确认已给刚才打开 APK 的浏览器或文件管理器开启“安装未知应用”权限。', 'If you see “cannot install” or “blocked”: check that you allowed “Install unknown apps” for the browser or file app that opened the APK.');
  D('g.h.1.b', 'Play 프로텍트(구글 보안 검사) 경고가 뜨면 내용을 읽고 직접 결정하세요. 이 앱에는 인터넷 권한이 없습니다.', '如果出现 Play 保护机制（谷歌安全检查）警告，请阅读内容后自行决定。本应用没有联网权限。', 'If a Play Protect (Google security check) warning appears, read it and decide for yourself. This app has no internet permission.');
  D('g.h.1.c', '내려받은 파일이 안 열리면 “내 파일”이나 “다운로드”에서 wire-calc.apk 를 직접 누르세요.', '如果下载的文件打不开，请在“我的文件”或“下载”中直接点击 wire-calc.apk。', 'If the downloaded file does not open, tap wire-calc.apk directly in “My Files” or “Downloads”.');
  D('g.h.1.d', '아이폰에는 설치 파일이 없습니다. 공유 버튼 → “홈 화면에 추가”를 쓰세요.', 'iPhone 没有安装文件。请使用分享按钮 →“添加到主屏幕”。', 'iPhone has no install file. Use the Share button → “Add to Home Screen”.');
  D('g.h.2.h', '링크가 안 열릴 때', '链接打不开时', 'When the link will not open');
  D('g.h.2.a', '카카오톡·위챗 안에서 열렸다면 위 “카카오톡으로 받은 경우”, “위챗으로 받은 경우”를 따라 브라우저로 나가세요.', '如果是在 KakaoTalk 或微信里打开的，请按上面“通过 KakaoTalk 收到链接”“通过微信收到链接”的步骤改用浏览器打开。', 'If it opened inside KakaoTalk or WeChat, follow “You received it in KakaoTalk” or “You received it in WeChat” above to move to a browser.');
  D('g.h.2.b', '주소가 정확한지 확인하세요: {url}', '请确认地址是否正确：{url}', 'Check that the address is correct: {url}');
  D('g.h.2.c', '인터넷이 켜져 있는지 확인하세요. 이미 한 번 열어 본 적이 있으면 인터넷 없이도 열립니다.', '请确认网络已开启。如果以前打开过一次，没有网络也能打开。', 'Make sure the internet is on. If you have opened it once before, it also opens without internet.');
  D('g.h.3.h', '인터넷 없이 쓰기', '离线使用', 'Using it without internet');
  D('g.h.3.a', 'APK 로 설치했다면 처음부터 인터넷 없이 됩니다(인터넷 권한이 없습니다).', '如果是用 APK 安装的，从一开始就无需网络（应用没有联网权限）。', 'If you installed the APK, it works without internet from the start (the app has no internet permission).');
  D('g.h.3.b', '브라우저·홈 화면 추가로 쓰는 경우에는 한 번 열어 둔 뒤부터 인터넷 없이도 열립니다. 새 판은 인터넷이 될 때 받아 두었다가 다음에 열 때 바뀝니다.', '通过浏览器或添加到主屏幕使用时，打开一次之后就可以离线使用。新版本会在有网络时下载，下次打开时生效。', 'When used through a browser or the home screen, it opens without internet after the first visit. New versions are downloaded when you are online and take effect the next time you open it.');

  /* ================= 엔진 ================= */
  var cur = 'ko';
  var listeners = [];

  function has(l) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i] === l) return true; return false; }
  function fromParam() {
    try { var m = /[?&]lang=(ko|zh|en)(&|#|$)/.exec(root.location.search); return m ? m[1] : null; } catch (e) { return null; }
  }
  function fromStore() {
    try { var v = root.localStorage.getItem(STORE_KEY); return has(v) ? v : null; } catch (e) { return null; }
  }
  function fromPhone() {
    var n = '';
    try { n = (root.navigator.languages && root.navigator.languages.length ? root.navigator.languages[0] : (root.navigator.language || '')); } catch (e) { n = ''; }
    n = String(n).toLowerCase();
    if (n.indexOf('ko') === 0) return 'ko';
    if (n.indexOf('zh') === 0) return 'zh';
    return 'en';
  }
  function fill(s, p) {
    if (!p) return s;
    return String(s).replace(/\{(\w+)\}/g, function (all, k) { return Object.prototype.hasOwnProperty.call(p, k) ? String(p[k]) : all; });
  }
  function tl(lang, key, p) {
    var m = MSG[lang] || MSG.ko;
    var s = m[key];
    if (s === undefined) s = MSG.ko[key];
    if (s === undefined) s = key;
    return fill(s, p);
  }
  function t(key, p) { return tl(cur, key, p); }

  function apply(scope) {
    var doc = root.document, base = scope || doc;
    var i, els, a, parts, j, kv;
    els = base.querySelectorAll('[data-i18n]');
    for (i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    els = base.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < els.length; i++) {
      a = els[i].getAttribute('data-i18n-attr'); parts = a.split(';');
      for (j = 0; j < parts.length; j++) { kv = parts[j].split(':'); if (kv.length === 2) els[i].setAttribute(kv[0], t(kv[1])); }
    }
    if (!scope) {
      doc.documentElement.lang = HTML_LANG[cur];
      var tk = doc.documentElement.getAttribute('data-title');
      if (tk) doc.title = t(tk) + (tk === 'app.title' ? '' : ' — ' + t('app.title'));
      var md = doc.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('app.desc'));
      var ap = doc.querySelector('meta[name="apple-mobile-web-app-title"]'); if (ap) ap.setAttribute('content', t('app.title'));
      var nav = doc.querySelectorAll('a[data-nav]');
      for (i = 0; i < nav.length; i++) {
        var h = nav[i].getAttribute('data-nav');
        nav[i].setAttribute('href', h + (h.indexOf('?') >= 0 ? '&' : '?') + 'lang=' + cur);
      }
    }
  }
  function markSwitch() {
    var bs = root.document.querySelectorAll('.langbar button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-lang') === cur ? 'true' : 'false');
  }
  function setLang(l, remember) {
    if (!has(l)) return;
    cur = l;
    if (remember !== false) { try { root.localStorage.setItem(STORE_KEY, l); } catch (e) { /* 저장이 막혀도 동작 */ } }
    apply(); markSwitch();
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](cur); } catch (e) { /* 한 곳의 오류가 다른 곳을 막지 않게 */ } }
  }
  /* 세 화면 맨 위 같은 자리의 언어 선택(국기 없이 글자만) */
  function mountSwitch(el) {
    if (!el) return;
    el.className = 'langbar'; el.setAttribute('role', 'group');
    el.innerHTML = '';
    var names = { ko: '한국어', zh: '中文', en: 'English' };
    for (var i = 0; i < LANGS.length; i++) {
      (function (l) {
        var b = root.document.createElement('button');
        b.type = 'button'; b.setAttribute('data-lang', l); b.textContent = names[l];
        b.setAttribute('lang', HTML_LANG[l]);
        b.addEventListener('click', function () { setLang(l); });
        el.appendChild(b);
      })(LANGS[i]);
    }
    el.setAttribute('aria-label', t('lang.label'));
    listeners.push(function () { el.setAttribute('aria-label', t('lang.label')); });
    markSwitch();
  }
  function init() {
    cur = fromParam() || fromStore() || fromPhone();
    apply(); markSwitch();
  }

  var api = { LANGS: LANGS, MSG: MSG, t: t, tl: tl, lang: function () { return cur; }, setLang: setLang, init: init, apply: apply,
    mountSwitch: mountSwitch, onChange: function (f) { listeners.push(f); }, _fromPhone: fromPhone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WireI18n = api;
})(typeof window !== 'undefined' ? window : this);
