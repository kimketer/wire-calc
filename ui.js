/* 세 화면(계산기·설치·설명서) 공통: 글자 크기 3단계.
   i18n.js 다음에 불러온다. 문구는 i18n.js 의 fs.* 열쇠. 외부 글꼴·통계 없음. ES5 만 사용(낡은 WebView 대비).
   - 글자 크기: 맨 위 언어 선택 옆에 글자 크기 버튼 3개를 붙이고, 고른 값을 localStorage('wire-fs')에 저장해 세 화면이 같이 쓴다.
     화면 글자는 모두 rem 이라 <html> 글자 크기(px)만 바꾸면 전부 같이 커진다. 저장이 막힌 곳을 위해 ?fs=normal|large|xlarge 도 읽고, 화면 사이 이동 링크에 실어 나른다. */
(function (root) {
  'use strict';

  var FS_KEY = 'wire-fs';
  var BASE_PX = 16;
  var STEPS = [
    { id: 'normal', k: 'fs.normal', s: 1 },
    { id: 'large', k: 'fs.large', s: 1.25 },
    { id: 'xlarge', k: 'fs.xlarge', s: 1.5 }
  ];
  /* ---------- 순수 함수(화면 없이 node 로도 시험) ---------- */
  function stepById(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i]; return null; }

  /* ---------- 화면 쪽 ---------- */
  var doc = root.document;
  var curFs = 'normal';
  var storeOk = true;

  function fromParam() {
    try { var m = /[?&]fs=(normal|large|xlarge)(?:&|#|$)/.exec(root.location.search || ''); return m ? m[1] : null; } catch (e) { return null; }
  }
  function fromStore() {
    try { var v = root.localStorage.getItem(FS_KEY); return stepById(v) ? v : null; } catch (e) { storeOk = false; return null; }
  }

  function updateLinks() {
    if (!doc) return;
    var a = doc.querySelectorAll('a[data-nav]');
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href') || '';
      h = h.replace(/([?&])fs=[a-z]*(&|$)/, function (all, p1, p2) { return p2 ? p1 : ''; }).replace(/[?&]$/, '');
      if (curFs !== 'normal') h += (h.indexOf('?') >= 0 ? '&' : '?') + 'fs=' + curFs;
      a[i].setAttribute('href', h);
    }
  }
  function markFs() {
    var bs = doc.querySelectorAll('.fsbar button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-fs') === curFs ? 'true' : 'false');
  }
  function setFs(id, remember) {
    var st = stepById(id); if (!st) return;
    curFs = id;
    var el = doc.documentElement;
    el.style.fontSize = (BASE_PX * st.s) + 'px';
    try { el.style.setProperty('--fs', String(st.s)); } catch (e) { /* 낡은 WebView 는 변수를 못 써도 위 글자 크기로 충분 */ }
    el.setAttribute('data-fs', id);
    if (remember !== false) { try { root.localStorage.setItem(FS_KEY, id); } catch (e) { storeOk = false; } }
    markFs(); updateLinks();
  }

  var CSS = '.toprow{flex-wrap:wrap;align-items:center;gap:8px 12px}'
    + '.langbar{flex-wrap:wrap}'
    + '.fsbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:flex-end}'
    + '.fsbar .fsl{font-size:.9rem;font-weight:700;color:var(--accent-ink,var(--al-ink,#0c5aa6));margin-right:2px}'
    + '.fsbar button{min-height:44px;min-width:64px;padding:6px 12px;border-radius:10px;border:1.5px solid var(--accent-edge,var(--al-edge,#a9cdea));background:#fff;color:var(--accent-ink,var(--al-ink,#0c5aa6));font:inherit;font-weight:700;cursor:pointer}'
    + '.fsbar button[aria-pressed="true"]{background:var(--accent,var(--al,#1677d2));border-color:var(--accent,var(--al,#1677d2));color:#fff}'
    + 'html[data-fs="xlarge"] .mid{font-size:1.15rem}'                       /* 가장 큰 단계에서 소수 다섯 자리 값이 두 줄로 꺾이지 않게 */
    + 'html[data-fs="xlarge"] .big small{display:block;margin-left:0}'          /* 단위 글이 한두 글자씩 꺾이지 않게 아래 줄로 */
    + '.field label{overflow-wrap:break-word}'                                    /* 영어 라벨이 단어 중간에서 안 끊기게 */
    + '.steps li,.cmp li{overflow-wrap:break-word}'
    + '@media(max-width:420px){html[data-fs="xlarge"] .fields{grid-template-columns:1fr}}'  /* 좁은 폭의 큰 글자는 입력칸을 한 줄에 하나씩 */
    + '@media(max-width:340px){html[data-fs="large"] .fields{grid-template-columns:1fr}}'
;

  function mountFs() {
    var lb = doc.getElementById('langbar');
    if (!lb || !lb.parentNode || doc.getElementById('fsbar')) return;
    var st = doc.createElement('style'); st.setAttribute('data-ui', '1'); st.appendChild(doc.createTextNode(CSS));
    doc.head.appendChild(st);
    var bar = doc.createElement('div');
    bar.id = 'fsbar'; bar.className = 'fsbar'; bar.setAttribute('role', 'group');
    bar.setAttribute('data-i18n-attr', 'aria-label:fs.label');
    var lab = doc.createElement('span'); lab.className = 'fsl'; lab.setAttribute('data-i18n', 'fs.label'); bar.appendChild(lab);
    for (var i = 0; i < STEPS.length; i++) {
      (function (s) {
        var b = doc.createElement('button');
        b.type = 'button'; b.setAttribute('data-fs', s.id); b.setAttribute('data-i18n', s.k);
        b.addEventListener('click', function () { setFs(s.id); });
        bar.appendChild(b);
      })(STEPS[i]);
    }
    lb.parentNode.insertBefore(bar, lb.nextSibling);
    markFs();
    if (root.WireI18n) {
      root.WireI18n.apply(bar);
      bar.setAttribute('aria-label', tr('fs.label'));
      root.WireI18n.onChange(function () { bar.setAttribute('aria-label', tr('fs.label')); updateLinks(); });   // 언어를 바꾸면 이동 링크가 다시 쓰이므로 글자 크기 값을 다시 싣는다
    }
    updateLinks();
  }

  function tr(k, p) { return root.WireI18n ? root.WireI18n.t(k, p) : k; }

  /* ---------- 시작 ---------- */
  function late() { mountFs(); }
  function start() {
    var id = fromParam() || fromStore() || 'normal';
    setFs(id, false);                                  // 첫 그림부터 저장된 크기로(메뉴 붙이기는 문서가 다 읽힌 뒤)
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', late); else late();
  }
  var api = { STEPS: STEPS, stepById: stepById, setFs: setFs, fs: function () { return curFs; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else {
    root.WireUI = api;
    start();
  }
})(typeof window !== 'undefined' ? window : this);
