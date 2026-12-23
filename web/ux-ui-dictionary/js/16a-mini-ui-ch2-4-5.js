/* 16a-mini-ui-ch2-4-5.js — Interactive HTML/CSS Mini Product UI Cards (Ch02/04/05 — 34 cards) */
(function () {
  "use strict";

  if (!window.UXDictVisuals || typeof window.UXDictVisuals.registerCardVisual !== "function") {
    return;
  }

  var reg = window.UXDictVisuals.registerCardVisual;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     Ch02 — App Shell & Navigation Patterns (12 cards)
     ========================================================================== */

  /* 1. ch02-01-app-shell */
  reg("ch02-01-app-shell", function () {
    return (
      '<div data-mini-ui="ch02-01-app-shell" class="mui mui-shell">' +
      '<div class="mui-frame">' +
      '<div class="mui-shell-top">' +
      '<div class="mui-row">' +
      '<button type="button" class="mui-shell-toggle" data-mini-act="shell-toggle" aria-label="사이드바 토글" aria-expanded="true">☰</button>' +
      '<strong>Workspace</strong>' +
      '</div>' +
      '<span class="mui-pill mui-pill--accent" data-slot="shell-status">사이드바 열림</span>' +
      '</div>' +
      '<div class="mui-shell-body">' +
      '<div class="mui-shell-side" aria-hidden="true">' +
      '<div class="mui-shell-nav-line is-active"></div>' +
      '<div class="mui-shell-nav-line"></div>' +
      '<div class="mui-shell-nav-line"></div>' +
      '</div>' +
      '<div class="mui-shell-main">' +
      '<div class="mui-shell-blocks">' +
      '<div class="mui-shell-card"></div>' +
      '<div class="mui-shell-card"></div>' +
      '</div>' +
      '<div class="mui-muted" style="font-size:9px" data-slot="shell-hint">☰ 버튼으로 셸 레이아웃 전환</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 2. ch02-03-gnb-global-navigation-bar */
  var GNB_DATA = [
    { title: "홈 · 대시보드", desc: "전역 최상위 메뉴 활성 상태" },
    { title: "제품 · 카탈로그", desc: "핵심 기능 및 요금제 안내" },
    { title: "문서 · API 가이드", desc: "개발자 레퍼런스 및 SDK" }
  ];

  reg("ch02-03-gnb-global-navigation-bar", function () {
    return (
      '<div data-mini-ui="ch02-03-gnb-global-navigation-bar" class="mui">' +
      '<div class="mui-frame">' +
      '<div class="mui-gnb-bar">' +
      '<span class="mui-gnb-brand"><span class="mui-gnb-dot"></span>ACME</span>' +
      '<div class="mui-gnb-tabs" role="group" aria-label="GNB 메뉴 예시">' +
      '<button type="button" class="mui-gnb-tab is-active" data-mini-act="gnb-tab" data-idx="0">홈</button>' +
      '<button type="button" class="mui-gnb-tab" data-mini-act="gnb-tab" data-idx="1">제품</button>' +
      '<button type="button" class="mui-gnb-tab" data-mini-act="gnb-tab" data-idx="2">문서</button>' +
      '<span class="mui-gnb-underline" data-slot="gnb-line" style="transform:translateX(0%)"></span>' +
      '</div>' +
      '</div>' +
      '<div class="mui-gnb-preview">' +
      '<div class="mui-gnb-title" data-slot="gnb-title">' + GNB_DATA[0].title + '</div>' +
      '<div class="mui-muted" style="font-size:10px" data-slot="gnb-desc">' + GNB_DATA[0].desc + '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 3. ch02-04-lnb-local-navigation-bar */
  var LNB_DATA = [
    { label: "언어 · 한국어 / 테마 자동", pill: "일반" },
    { label: "2단계 인증(2FA) 활성화됨", pill: "보안" },
    { label: "Pro 플랜 · 다음 결제 5/1", pill: "결제" }
  ];

  reg("ch02-04-lnb-local-navigation-bar", function () {
    return (
      '<div data-mini-ui="ch02-04-lnb-local-navigation-bar" class="mui">' +
      '<div class="mui-frame">' +
      '<div class="mui-lnb-top">' +
      '<span>홈</span><span>프로젝트</span><span class="mui-lnb-top-active">설정</span>' +
      '</div>' +
      '<div class="mui-lnb-sub">' +
      '<button type="button" class="mui-lnb-tab is-active" data-mini-act="lnb-tab" data-idx="0">일반</button>' +
      '<button type="button" class="mui-lnb-tab" data-mini-act="lnb-tab" data-idx="1">보안</button>' +
      '<button type="button" class="mui-lnb-tab" data-mini-act="lnb-tab" data-idx="2">결제</button>' +
      '</div>' +
      '<div class="mui-lnb-body">' +
      '<span data-slot="lnb-text">' + LNB_DATA[0].label + '</span>' +
      '<span class="mui-pill mui-pill--accent" data-slot="lnb-pill">' + LNB_DATA[0].pill + '</span>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 4. ch02-05-snb-side-navigation-bar */
  var SNB_DATA = [
    { title: "대시보드", sub: "오늘 활성 사용자 1,284명" },
    { title: "프로젝트", sub: "진행 중인 스프린트 4건" },
    { title: "팀원 관리", sub: "온라인 멤버 7 / 12명" }
  ];

  reg("ch02-05-snb-side-navigation-bar", function () {
    return (
      '<div data-mini-ui="ch02-05-snb-side-navigation-bar" class="mui">' +
      '<div class="mui-snb-wrap">' +
      '<div class="mui-snb-rail">' +
      '<button type="button" class="mui-snb-item is-active" data-mini-act="snb-item" data-idx="0">대시보드</button>' +
      '<button type="button" class="mui-snb-item" data-mini-act="snb-item" data-idx="1">프로젝트</button>' +
      '<button type="button" class="mui-snb-item" data-mini-act="snb-item" data-idx="2">팀원</button>' +
      '</div>' +
      '<div class="mui-snb-main">' +
      '<span class="mui-pill mui-pill--accent" style="align-self:flex-start">SNB 활성</span>' +
      '<div class="mui-snb-heading" data-slot="snb-title">' + SNB_DATA[0].title + '</div>' +
      '<div class="mui-muted" style="font-size:10px" data-slot="snb-sub">' + SNB_DATA[0].sub + '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 5. ch02-06-fnb-footer-navigation-bar */
  reg("ch02-06-fnb-footer-navigation-bar", function () {
    return (
      '<div data-mini-ui="ch02-06-fnb-footer-navigation-bar" class="mui">' +
      '<div class="mui-frame">' +
      '<div class="mui-fnb-content"><span>본문 영역 끝</span><span>Footer</span></div>' +
      '<div class="mui-fnb-grid">' +
      '<div>' +
      '<div class="mui-fnb-col-title">제품</div>' +
      '<button type="button" class="mui-fnb-link is-active" data-mini-act="fnb-link" data-label="기능 소개">기능</button>' +
      '<button type="button" class="mui-fnb-link" data-mini-act="fnb-link" data-label="요금제">요금</button>' +
      '</div>' +
      '<div>' +
      '<div class="mui-fnb-col-title">지원</div>' +
      '<button type="button" class="mui-fnb-link" data-mini-act="fnb-link" data-label="개발 문서">문서</button>' +
      '<button type="button" class="mui-fnb-link" data-mini-act="fnb-link" data-label="고객 문의">문의</button>' +
      '</div>' +
      '<div>' +
      '<div class="mui-fnb-col-title">법적</div>' +
      '<button type="button" class="mui-fnb-link" data-mini-act="fnb-link" data-label="이용약관">약관</button>' +
      '<button type="button" class="mui-fnb-link" data-mini-act="fnb-link" data-label="개인정보처리방침">개인정보</button>' +
      '</div>' +
      '</div>' +
      '<div class="mui-fnb-foot"><span>© 2026</span><span data-slot="fnb-sel">선택: 기능 소개</span></div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 6. ch02-07-hero-section */
  reg("ch02-07-hero-section", function () {
    return (
      '<div data-mini-ui="ch02-07-hero-section" class="mui">' +
      '<div class="mui-hero">' +
      '<div>' +
      '<div class="mui-hero-title">더 빠른 제품 설계</div>' +
      '<div class="mui-hero-sub">첫 화면에서 핵심 가치와 행동을 즉시 전달</div>' +
      '</div>' +
      '<div class="mui-row" style="width:100%;justify-content:space-between">' +
      '<button type="button" class="mui-hero-cta" data-mini-act="hero-cta">지금 시작하기 →</button>' +
      '<span class="mui-muted" style="font-size:9px">Above the Fold</span>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 7. ch02-09-master-detail-split-view */
  var MD_DATA = [
    { title: "결제 API", badge: "v2.4", desc: "웹훅 재시도 및 영수증 발급" },
    { title: "로그인 UI", badge: "Auth", desc: "패스키 · OAuth 2.0 통합" },
    { title: "알림 설정", badge: "Push", desc: "채널별 방해 금지 시간대" }
  ];

  reg("ch02-09-master-detail-split-view", function () {
    return (
      '<div data-mini-ui="ch02-09-master-detail-split-view" class="mui">' +
      '<div class="mui-md-wrap">' +
      '<div class="mui-md-list">' +
      '<button type="button" class="mui-md-item is-active" data-mini-act="md-item" data-idx="0">결제 API</button>' +
      '<button type="button" class="mui-md-item" data-mini-act="md-item" data-idx="1">로그인 UI</button>' +
      '<button type="button" class="mui-md-item" data-mini-act="md-item" data-idx="2">알림 설정</button>' +
      '</div>' +
      '<div class="mui-md-detail">' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<span class="mui-md-detail-title" data-slot="md-title">' + MD_DATA[0].title + '</span>' +
      '<span class="mui-pill mui-pill--accent" data-slot="md-badge">' + MD_DATA[0].badge + '</span>' +
      '</div>' +
      '<div class="mui-muted" style="font-size:10px" data-slot="md-desc">' + MD_DATA[0].desc + '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 8. ch02-11-breadcrumb */
  var BC_PATHS = [
    { idx: 0, text: "현재 위치: 홈 (루트)" },
    { idx: 1, text: "현재 위치: 홈 > 설정" },
    { idx: 2, text: "현재 위치: 홈 > 설정 > 보안" }
  ];

  reg("ch02-11-breadcrumb", function () {
    return (
      '<div data-mini-ui="ch02-11-breadcrumb" class="mui">' +
      '<div class="mui-bc-box">' +
      '<div class="mui-bc-nav" aria-label="Breadcrumb">' +
      '<button type="button" class="mui-bc-btn" data-mini-act="bc-crumb" data-idx="0">홈</button>' +
      '<span class="mui-bc-sep">/</span>' +
      '<button type="button" class="mui-bc-btn" data-mini-act="bc-crumb" data-idx="1">설정</button>' +
      '<span class="mui-bc-sep">/</span>' +
      '<button type="button" class="mui-bc-btn is-current" data-mini-act="bc-crumb" data-idx="2">보안</button>' +
      '</div>' +
      '<div class="mui-muted" style="font-size:10px" data-slot="bc-status">' + BC_PATHS[2].text + '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 9. ch02-12-tab-bar-bottom-navigation */
  var TABBAR_DATA = [
    "🏠 홈 피드",
    "🔍 빠른 검색",
    "🔔 새 알림 3건",
    "👤 마이페이지"
  ];

  reg("ch02-12-tab-bar-bottom-navigation", function () {
    return (
      '<div data-mini-ui="ch02-12-tab-bar-bottom-navigation" class="mui">' +
      '<div class="mui-tabbar-phone">' +
      '<div class="mui-tabbar-screen" data-slot="tabbar-screen">' + TABBAR_DATA[0] + '</div>' +
      '<div class="mui-tabbar-nav">' +
      '<button type="button" class="mui-tabbar-btn is-active" data-mini-act="tabbar-item" data-idx="0">홈</button>' +
      '<button type="button" class="mui-tabbar-btn" data-mini-act="tabbar-item" data-idx="1">검색</button>' +
      '<button type="button" class="mui-tabbar-btn" data-mini-act="tabbar-item" data-idx="2">알림</button>' +
      '<button type="button" class="mui-tabbar-btn" data-mini-act="tabbar-item" data-idx="3">MY</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 10. ch02-13-segmented-control */
  var SEG_DATA = [
    { val: "1,240", unit: "일간 방문" },
    { val: "8,920", unit: "주간 방문" },
    { val: "34.5K", unit: "월간 방문" }
  ];

  reg("ch02-13-segmented-control", function () {
    return (
      '<div data-mini-ui="ch02-13-segmented-control" class="mui">' +
      '<div class="mui-seg-wrap">' +
      '<div class="mui-seg-track">' +
      '<span class="mui-seg-thumb" data-slot="seg-thumb" style="transform:translateX(0%)"></span>' +
      '<button type="button" class="mui-seg-btn is-active" data-mini-act="seg-btn" data-idx="0">일간</button>' +
      '<button type="button" class="mui-seg-btn" data-mini-act="seg-btn" data-idx="1">주간</button>' +
      '<button type="button" class="mui-seg-btn" data-mini-act="seg-btn" data-idx="2">월간</button>' +
      '</div>' +
      '<div class="mui-seg-metric">' +
      '<span class="mui-seg-val mui-mono" data-slot="seg-val">' + SEG_DATA[0].val + '</span>' +
      '<span class="mui-muted" style="font-size:10px" data-slot="seg-unit">' + SEG_DATA[0].unit + '</span>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 11. ch02-14-command-palette-cmd-k */
  reg("ch02-14-command-palette-cmd-k", function () {
    return (
      '<div data-mini-ui="ch02-14-command-palette-cmd-k" class="mui">' +
      '<div class="mui-cmd-modal">' +
      '<div class="mui-cmd-head">' +
      '<span data-slot="cmd-query">명령어 검색...</span>' +
      '<span class="mui-kbd">⌘K</span>' +
      '</div>' +
      '<div class="mui-cmd-list">' +
      '<button type="button" class="mui-cmd-item is-active" data-mini-act="cmd-item" data-cmd="다크 테마 전환"><span>다크 테마 전환</span><span class="mui-kbd">T</span></button>' +
      '<button type="button" class="mui-cmd-item" data-mini-act="cmd-item" data-cmd="새 문서 만들기"><span>새 문서 만들기</span><span class="mui-kbd">N</span></button>' +
      '<button type="button" class="mui-cmd-item" data-mini-act="cmd-item" data-cmd="단축키 도움말"><span>단축키 도움말</span><span class="mui-kbd">?</span></button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 12. ch02-16-pagination-infinite-scroll-load-more */
  reg("ch02-16-pagination-infinite-scroll-load-more", function () {
    return (
      '<div data-mini-ui="ch02-16-pagination-infinite-scroll-load-more" class="mui" data-page="1">' +
      '<div class="mui-page-wrap">' +
      '<span class="mui-pill mui-pill--accent mui-mono" data-slot="page-info">페이지 1 / 3 · 항목 1–5</span>' +
      '<div class="mui-page-bar">' +
      '<button type="button" class="mui-page-btn" data-mini-act="page-btn" data-dir="prev" disabled aria-label="이전">‹</button>' +
      '<button type="button" class="mui-page-btn is-active" data-mini-act="page-btn" data-p="1">1</button>' +
      '<button type="button" class="mui-page-btn" data-mini-act="page-btn" data-p="2">2</button>' +
      '<button type="button" class="mui-page-btn" data-mini-act="page-btn" data-p="3">3</button>' +
      '<button type="button" class="mui-page-btn" data-mini-act="page-btn" data-dir="next" aria-label="다음">›</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* ==========================================================================
     Ch04 — UI Components (12 cards)
     ========================================================================== */

  /* 13. ch04-01-cta-call-to-action */
  reg("ch04-01-cta-call-to-action", function () {
    return (
      '<div data-mini-ui="ch04-01-cta-call-to-action" class="mui">' +
      '<div class="mui-cta-wrap">' +
      '<span class="mui-muted" style="font-size:10px">신용카드 없이 14일 무료 체험</span>' +
      '<button type="button" class="mui-cta-btn" data-mini-act="cta-btn">무료로 시작하기 →</button>' +
      '</div>' +
      '</div>'
    );
  });

  /* 14. ch04-02-button-hierarchy */
  reg("ch04-02-button-hierarchy", function () {
    return (
      '<div data-mini-ui="ch04-02-button-hierarchy" class="mui">' +
      '<div class="mui-btnh-wrap">' +
      '<div class="mui-btnh-row">' +
      '<button type="button" class="mui-b mui-b--primary" data-mini-act="btn-hier" data-kind="Primary">저장</button>' +
      '<button type="button" class="mui-b mui-b--secondary" data-mini-act="btn-hier" data-kind="Secondary">취소</button>' +
      '<button type="button" class="mui-b mui-b--ghost" data-mini-act="btn-hier" data-kind="Ghost">더보기</button>' +
      '<button type="button" class="mui-b mui-b--danger" data-mini-act="btn-hier" data-kind="Destructive">삭제</button>' +
      '</div>' +
      '<span class="mui-pill" data-slot="btnh-status">버튼을 눌러 위계를 비교해 보세요</span>' +
      '</div>' +
      '</div>'
    );
  });

  /* 15. ch04-03-combobox-autocomplete */
  var COMBO_ITEMS = ["Button", "Dialog", "Toast", "Tooltip"];

  reg("ch04-03-combobox-autocomplete", function () {
    var opts = COMBO_ITEMS.map(function (item, idx) {
      return (
        '<button type="button" class="mui-combo-opt' + (idx === 0 ? " is-selected" : "") +
        '" data-mini-act="combo-opt" data-val="' + esc(item) + '">' + esc(item) + "</button>"
      );
    }).join("");
    return (
      '<div data-mini-ui="ch04-03-combobox-autocomplete" class="mui">' +
      '<div class="mui-combo-wrap">' +
      '<input type="text" class="mui-combo-input" data-mini-act="combo" placeholder="컴포넌트 검색 (예: To)" aria-label="컴포넌트 자동완성" />' +
      '<div class="mui-combo-list" data-slot="combo-list">' + opts + '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 16. ch04-04-checkbox-radio-switch-toggle */
  reg("ch04-04-checkbox-radio-switch-toggle", function () {
    return (
      '<div data-mini-ui="ch04-04-checkbox-radio-switch-toggle" class="mui">' +
      '<div class="mui-ctrls-wrap">' +
      '<div class="mui-ctrl-row">' +
      '<button type="button" class="mui-chk-btn" role="checkbox" aria-checked="true" data-mini-act="ctrl-check">' +
      '<span class="mui-chk-box" data-slot="chk-mark">✓</span><span>약관 동의</span>' +
      '</button>' +
      '<span class="mui-muted">Checkbox</span>' +
      '</div>' +
      '<div class="mui-ctrl-row">' +
      '<div class="mui-radio-group" role="radiogroup">' +
      '<button type="button" class="mui-radio-btn" role="radio" aria-checked="true" data-mini-act="ctrl-radio" data-val="A"><span class="mui-radio-dot"></span>옵션 A</button>' +
      '<button type="button" class="mui-radio-btn" role="radio" aria-checked="false" data-mini-act="ctrl-radio" data-val="B"><span class="mui-radio-dot"></span>옵션 B</button>' +
      '</div>' +
      '<span class="mui-muted">Radio</span>' +
      '</div>' +
      '<div class="mui-ctrl-row">' +
      '<span>다크 모드</span>' +
      '<button type="button" class="mui-switch-btn" role="switch" aria-checked="true" data-mini-act="ctrl-switch" aria-label="토글 스위치">' +
      '<span class="mui-switch-knob"></span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 17. ch04-05-slider-range-slider */
  reg("ch04-05-slider-range-slider", function () {
    return (
      '<div data-mini-ui="ch04-05-slider-range-slider" class="mui">' +
      '<div class="mui-slider-box">' +
      '<div class="mui-slider-head">' +
      '<span>음량 조절</span>' +
      '<span class="mui-slider-val" data-slot="slider-val">64%</span>' +
      '</div>' +
      '<input type="range" class="mui-range" min="0" max="100" value="64" data-mini-act="slider" aria-label="음량 슬라이더" />' +
      '</div>' +
      '</div>'
    );
  });

  /* 18. ch04-06-chip-tag-badge-pill */
  reg("ch04-06-chip-tag-badge-pill", function () {
    return (
      '<div data-mini-ui="ch04-06-chip-tag-badge-pill" class="mui">' +
      '<div class="mui-chip-wrap">' +
      '<div class="mui-chip-row">' +
      '<button type="button" class="mui-chip is-selected" data-mini-act="chip-toggle">✓ 디자인</button>' +
      '<button type="button" class="mui-chip" data-mini-act="chip-toggle">개발</button>' +
      '<button type="button" class="mui-chip is-selected" data-mini-act="chip-toggle">✓ UX</button>' +
      '</div>' +
      '<button type="button" class="mui-notif-btn" data-mini-act="badge-clear">' +
      '<span>알림함</span>' +
      '<span class="mui-badge-count" data-slot="badge-num">9+</span>' +
      '</button>' +
      '</div>' +
      '</div>'
    );
  });

  /* 19. ch04-07-card */
  reg("ch04-07-card", function () {
    return (
      '<div data-mini-ui="ch04-07-card" class="mui">' +
      '<div class="mui-prod-card">' +
      '<div class="mui-prod-thumb">' +
      '<span class="mui-pill mui-pill--accent">UI Kit</span>' +
      '<span class="mui-pill">v3.0</span>' +
      '</div>' +
      '<div class="mui-prod-body">' +
      '<div>' +
      '<div class="mui-prod-title">디자인 시스템</div>' +
      '<div class="mui-muted" style="font-size:9px">120 컴포넌트</div>' +
      '</div>' +
      '<button type="button" class="mui-like-btn" data-mini-act="card-like" data-count="18" aria-pressed="false">♡ 18</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 20. ch04-08-data-table-data-grid */
  var DT_ROWS = [
    { name: "김지민", score: 94, status: "완료" },
    { name: "이서준", score: 82, status: "검토" },
    { name: "박하윤", score: 76, status: "대기" }
  ];

  function renderDtRows(desc) {
    var list = DT_ROWS.slice().sort(function (a, b) {
      return desc ? b.score - a.score : a.score - b.score;
    });
    return list
      .map(function (r) {
        return "<tr><td>" + r.name + '</td><td class="mui-mono">' + r.score + "</td><td>" + r.status + "</td></tr>";
      })
      .join("");
  }

  reg("ch04-08-data-table-data-grid", function () {
    return (
      '<div data-mini-ui="ch04-08-data-table-data-grid" class="mui" data-sort="desc">' +
      '<table class="mui-dt">' +
      '<thead><tr>' +
      '<th>이름</th>' +
      '<th><button type="button" class="mui-dt-sort" data-mini-act="table-sort">점수 ↓</button></th>' +
      '<th>상태</th>' +
      '</tr></thead>' +
      '<tbody data-slot="dt-body">' + renderDtRows(true) + '</tbody>' +
      '</table>' +
      '</div>'
    );
  });

  /* 21. ch04-09-virtualized-list */
  function renderVlistRows(start) {
    var html = "";
    for (var i = 0; i < 3; i += 1) {
      var n = start + i;
      var padded = String(n);
      while (padded.length < 4) padded = "0" + padded;
      html +=
        '<div class="mui-vlist-row">' +
        '<span class="mui-mono">#' + padded + '</span>' +
        '<span class="mui-muted">가상 DOM 노드 ' + (i + 1) + '</span>' +
        '</div>';
    }
    return html;
  }

  reg("ch04-09-virtualized-list", function () {
    return (
      '<div data-mini-ui="ch04-09-virtualized-list" class="mui" data-start="1">' +
      '<div class="mui-frame">' +
      '<div class="mui-vlist-head">' +
      '<span class="mui-pill mui-pill--accent mui-mono">10,000건 중 3건 렌더</span>' +
      '<div class="mui-vlist-btns">' +
      '<button type="button" class="mui-vlist-btn" data-mini-act="vlist-up" aria-label="위로 스크롤">▲</button>' +
      '<button type="button" class="mui-vlist-btn" data-mini-act="vlist-down" aria-label="아래로 스크롤">▼</button>' +
      '</div>' +
      '</div>' +
      '<div class="mui-vlist-rows" data-slot="vlist-rows">' + renderVlistRows(1) + '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 22. ch04-10-accordion-collapsible */
  reg("ch04-10-accordion-collapsible", function () {
    return (
      '<div data-mini-ui="ch04-10-accordion-collapsible" class="mui">' +
      '<div class="mui-acc-wrap">' +
      '<div class="mui-acc-item is-open">' +
      '<button type="button" class="mui-acc-head" data-mini-act="acc-toggle" aria-expanded="true">' +
      '<span>배송은 얼마나 걸리나요?</span><span class="mui-acc-chev">▾</span>' +
      '</button>' +
      '<div class="mui-acc-body">결제 완료 후 영업일 기준 1–2일 내 출고됩니다.</div>' +
      '</div>' +
      '<div class="mui-acc-item">' +
      '<button type="button" class="mui-acc-head" data-mini-act="acc-toggle" aria-expanded="false">' +
      '<span>교환·환불 기준은?</span><span class="mui-acc-chev">▾</span>' +
      '</button>' +
      '<div class="mui-acc-body">수령 후 7일 이내 미개봉 시 전액 환불됩니다.</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 23. ch04-11-avatar-avatar-group */
  reg("ch04-11-avatar-avatar-group", function () {
    return (
      '<div data-mini-ui="ch04-11-avatar-avatar-group" class="mui">' +
      '<div class="mui-av-wrap">' +
      '<div class="mui-av-stack">' +
      '<span class="mui-av mui-av--1">JK<span class="mui-av-online" title="온라인"></span></span>' +
      '<span class="mui-av mui-av--2">SY<span class="mui-av-online" title="온라인"></span></span>' +
      '<span class="mui-av mui-av--3">MH</span>' +
      '<button type="button" class="mui-av-more" data-mini-act="avatar-plus">+4</button>' +
      '</div>' +
      '<span class="mui-muted" style="font-size:10px" data-slot="av-hint">디자인 팀 · 7명 참여 중</span>' +
      '</div>' +
      '</div>'
    );
  });

  /* 24. ch04-12-carousel */
  var CAR_SLIDES = [
    { tag: "01 / 03", title: "신규 디자인 토큰", sub: "다크 모드 자동 대비 지원" },
    { tag: "02 / 03", title: "모션 프리뷰", sub: "호버 시 0.25x 슬로모션 확인" },
    { tag: "03 / 03", title: "프롬프트 빌더", sub: "선택 용어를 AI 프롬프트로 복사" }
  ];

  reg("ch04-12-carousel", function () {
    return (
      '<div data-mini-ui="ch04-12-carousel" class="mui" data-slide="0">' +
      '<div class="mui-car-wrap">' +
      '<div class="mui-car-stage">' +
      '<button type="button" class="mui-car-arrow" data-mini-act="car-prev" aria-label="이전 슬라이드">‹</button>' +
      '<div class="mui-car-slide">' +
      '<span class="mui-mono" style="font-size:9px;color:var(--cat-accent);font-weight:700" data-slot="car-tag">' + CAR_SLIDES[0].tag + '</span>' +
      '<strong style="font-size:11px" data-slot="car-title">' + CAR_SLIDES[0].title + '</strong>' +
      '<span class="mui-muted" style="font-size:9px" data-slot="car-sub">' + CAR_SLIDES[0].sub + '</span>' +
      '</div>' +
      '<button type="button" class="mui-car-arrow" data-mini-act="car-next" aria-label="다음 슬라이드">›</button>' +
      '</div>' +
      '<div class="mui-car-dots">' +
      '<button type="button" class="mui-car-dot is-active" data-mini-act="car-dot" data-idx="0" aria-label="1번 슬라이드"></button>' +
      '<button type="button" class="mui-car-dot" data-mini-act="car-dot" data-idx="1" aria-label="2번 슬라이드"></button>' +
      '<button type="button" class="mui-car-dot" data-mini-act="car-dot" data-idx="2" aria-label="3번 슬라이드"></button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* ==========================================================================
     Ch05 — Screen States & Feedback (10 cards)
     ========================================================================== */

  /* 25. ch05-01-empty-state */
  reg("ch05-01-empty-state", function () {
    return (
      '<div data-mini-ui="ch05-01-empty-state" class="mui" data-filled="false">' +
      '<div class="mui-empty-box" data-slot="empty-box">' +
      '<div style="font-weight:700">보관함이 비어 있습니다</div>' +
      '<div class="mui-muted" style="font-size:10px">첫 항목을 추가해 워크플로를 시작하세요</div>' +
      '<button type="button" class="mui-empty-btn" data-mini-act="empty-add">+ 새 항목 만들기</button>' +
      '</div>' +
      '</div>'
    );
  });

  /* 26. ch05-02-loading-state-spinner */
  reg("ch05-02-loading-state-spinner", function () {
    return (
      '<div data-mini-ui="ch05-02-loading-state-spinner" class="mui" data-done="false">' +
      '<div class="mui-spin-box">' +
      '<div class="mui-row">' +
      '<span class="mui-spinner" data-slot="spin-icon"></span>' +
      '<strong data-slot="spin-label">데이터 불러오는 중...</strong>' +
      '</div>' +
      '<button type="button" class="mui-mini-btn" data-mini-act="spin-toggle">완료 시뮬레이션</button>' +
      '</div>' +
      '</div>'
    );
  });

  /* 27. ch05-03-skeleton-ui */
  reg("ch05-03-skeleton-ui", function () {
    return (
      '<div data-mini-ui="ch05-03-skeleton-ui" class="mui" data-loaded="false">' +
      '<div class="mui-skel-card">' +
      '<div class="mui-skel-row" data-slot="skel-content">' +
      '<div class="mui-skel-av"></div>' +
      '<div class="mui-skel-lines">' +
      '<div class="mui-skel-line"></div>' +
      '<div class="mui-skel-line mui-skel-line--short"></div>' +
      '</div>' +
      '</div>' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<span class="mui-muted" style="font-size:9px" data-slot="skel-hint">레이아웃 뼈대 유지</span>' +
      '<button type="button" class="mui-mini-btn" data-mini-act="skel-toggle">로드 완료</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 28. ch05-04-error-state-fallback-ui */
  reg("ch05-04-error-state-fallback-ui", function () {
    return (
      '<div data-mini-ui="ch05-04-error-state-fallback-ui" class="mui" data-ok="false">' +
      '<div class="mui-err-banner" data-slot="err-banner">' +
      '<div class="mui-row">' +
      '<span class="mui-err-icon" data-slot="err-icon">!</span>' +
      '<div>' +
      '<div style="font-weight:700" data-slot="err-title">서버 연결 실패</div>' +
      '<div class="mui-muted" style="font-size:9px" data-slot="err-sub">네트워크를 확인 후 재시도하세요</div>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="mui-err-retry" data-mini-act="err-retry">재시도</button>' +
      '</div>' +
      '</div>'
    );
  });

  /* 29. ch05-05-partial-state */
  reg("ch05-05-partial-state", function () {
    return (
      '<div data-mini-ui="ch05-05-partial-state" class="mui" data-ok="false">' +
      '<div class="mui-part-grid">' +
      '<div class="mui-part-card">' +
      '<div class="mui-row" style="justify-content:space-between"><span class="mui-muted">매출</span><span class="mui-pill mui-pill--success">정상</span></div>' +
      '<div class="mui-part-val mui-mono">₩4.2M</div>' +
      '<div class="mui-muted" style="font-size:9px">실시간 동기화</div>' +
      '</div>' +
      '<div class="mui-part-card is-error" data-slot="part-fail">' +
      '<div class="mui-row" style="justify-content:space-between"><span class="mui-muted">알림</span><span class="mui-pill mui-pill--danger" data-slot="part-pill">격리 실패</span></div>' +
      '<div class="mui-muted" style="font-size:10px" data-slot="part-val">응답 시간 초과</div>' +
      '<button type="button" class="mui-mini-btn" data-mini-act="part-retry">재시도</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 30. ch05-06-optimistic-ui */
  reg("ch05-06-optimistic-ui", function () {
    return (
      '<div data-mini-ui="ch05-06-optimistic-ui" class="mui">' +
      '<div class="mui-opt-card">' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<strong>디자인 토큰 업데이트</strong>' +
      '<span class="mui-pill" data-slot="opt-sync">대기 중</span>' +
      '</div>' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<span class="mui-muted" style="font-size:10px">서버 응답 전 즉시 반영</span>' +
      '<button type="button" class="mui-like-btn" data-mini-act="opt-like" data-count="24" aria-pressed="false">♡ 24</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 31. ch05-07-interactive-states */
  reg("ch05-07-interactive-states", function () {
    return (
      '<div data-mini-ui="ch05-07-interactive-states" class="mui">' +
      '<div class="mui-col" style="width:100%">' +
      '<div class="mui-istate-grid">' +
      '<button type="button" class="mui-istate-btn" data-mini-act="istate-btn" data-st="Default">Default</button>' +
      '<button type="button" class="mui-istate-btn mui-istate-btn--hover" data-mini-act="istate-btn" data-st="Hover">Hover</button>' +
      '<button type="button" class="mui-istate-btn mui-istate-btn--active" data-mini-act="istate-btn" data-st="Active">Active</button>' +
      '<button type="button" class="mui-istate-btn mui-istate-btn--disabled" data-mini-act="istate-btn" disabled>Disabled</button>' +
      '</div>' +
      '<div class="mui-muted" style="font-size:9px;text-align:center" data-slot="istate-msg">상태별 시각 피드백 비교</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 32. ch05-08-indeterminate-state */
  reg("ch05-08-indeterminate-state", function () {
    return (
      '<div data-mini-ui="ch05-08-indeterminate-state" class="mui">' +
      '<div class="mui-indet-box">' +
      '<button type="button" class="mui-chk-btn" role="checkbox" aria-checked="mixed" data-mini-act="indet-parent">' +
      '<span class="mui-chk-box" data-slot="indet-pmark">−</span><span>알림 전체 선택 (일부)</span>' +
      '</button>' +
      '<div class="mui-indet-children">' +
      '<button type="button" class="mui-chk-btn" role="checkbox" aria-checked="true" data-mini-act="indet-child">' +
      '<span class="mui-chk-box">✓</span><span>이메일 알림</span>' +
      '</button>' +
      '<button type="button" class="mui-chk-btn" role="checkbox" aria-checked="false" data-mini-act="indet-child">' +
      '<span class="mui-chk-box"></span><span>푸시 알림</span>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 33. ch05-09-inline-validation */
  reg("ch05-09-inline-validation", function () {
    return (
      '<div data-mini-ui="ch05-09-inline-validation" class="mui">' +
      '<div class="mui-val-box" data-slot="val-box">' +
      '<div class="mui-row">' +
      '<input type="text" class="mui-val-input" value="user@" data-mini-act="val-input" aria-label="이메일 검증 입력" />' +
      '<button type="button" class="mui-mini-btn" data-mini-act="val-toggle">정상값</button>' +
      '</div>' +
      '<div class="mui-val-msg" data-slot="val-msg">✕ 올바른 형식 필요</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* 34. ch05-10-dirty-state-unsaved-changes-guard */
  reg("ch05-10-dirty-state-unsaved-changes-guard", function () {
    return (
      '<div data-mini-ui="ch05-10-dirty-state-unsaved-changes-guard" class="mui" data-dirty="true">' +
      '<div class="mui-dirty-bar">' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<strong class="mui-mono">profile.json</strong>' +
      '<span class="mui-pill mui-pill--warning" data-slot="dirty-badge">수정됨 ●</span>' +
      '</div>' +
      '<div class="mui-row" style="justify-content:space-between">' +
      '<span class="mui-muted" style="font-size:10px" data-slot="dirty-hint">저장 전 이탈 경고 활성</span>' +
      '<button type="button" class="mui-dirty-save" data-mini-act="dirty-save">저장</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  });

  /* ==========================================================================
     Single Delegated Event Listeners (Capture phase to work alongside 02-shell)
     ========================================================================== */

  function syncIndeterminate(root) {
    var parent = root.querySelector('[data-mini-act="indet-parent"]');
    var children = root.querySelectorAll('[data-mini-act="indet-child"]');
    if (!parent || !children.length) return;
    var checkedCount = 0;
    for (var i = 0; i < children.length; i += 1) {
      if (children[i].getAttribute("aria-checked") === "true") checkedCount += 1;
    }
    var pMark = parent.querySelector('[data-slot="indet-pmark"]');
    var labelSpan = parent.querySelector("span:last-child");
    if (checkedCount === 0) {
      parent.setAttribute("aria-checked", "false");
      if (pMark) pMark.textContent = "";
      if (labelSpan) labelSpan.textContent = "알림 전체 선택 (0/2)";
    } else if (checkedCount === children.length) {
      parent.setAttribute("aria-checked", "true");
      if (pMark) pMark.textContent = "✓";
      if (labelSpan) labelSpan.textContent = "알림 전체 선택 (전체)";
    } else {
      parent.setAttribute("aria-checked", "mixed");
      if (pMark) pMark.textContent = "−";
      if (labelSpan) labelSpan.textContent = "알림 전체 선택 (일부)";
    }
  }

  function updateValidation(root, value) {
    var box = root.querySelector('[data-slot="val-box"]');
    var msg = root.querySelector('[data-slot="val-msg"]');
    var btn = root.querySelector('[data-mini-act="val-toggle"]');
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
    if (box) box.classList.toggle("is-valid", ok);
    if (msg) msg.textContent = ok ? "✓ 사용 가능" : "✕ 올바른 형식 필요";
    if (btn) btn.textContent = ok ? "오류값" : "정상값";
  }

  document.addEventListener(
    "click",
    function (event) {
      var actEl = event.target && event.target.closest ? event.target.closest("[data-mini-act]") : null;
      if (!actEl) return;
      var root = actEl.closest("[data-mini-ui]");
      if (!root) return;
      var act = actEl.getAttribute("data-mini-act");

      if (act === "shell-toggle") {
        var collapsed = root.classList.toggle("is-collapsed");
        actEl.setAttribute("aria-expanded", collapsed ? "false" : "true");
        var st = root.querySelector('[data-slot="shell-status"]');
        var hint = root.querySelector('[data-slot="shell-hint"]');
        if (st) st.textContent = collapsed ? "사이드바 접힘" : "사이드바 열림";
        if (hint) hint.textContent = collapsed ? "본문 영역이 전체 폭으로 확장됨" : "☰ 버튼으로 셸 레이아웃 전환";
      } else if (act === "gnb-tab") {
        var gi = Number(actEl.getAttribute("data-idx")) || 0;
        var gTabs = root.querySelectorAll('[data-mini-act="gnb-tab"]');
        for (var i = 0; i < gTabs.length; i += 1) {
          gTabs[i].classList.toggle("is-active", i === gi);
        }
        var gLine = root.querySelector('[data-slot="gnb-line"]');
        if (gLine) gLine.style.transform = "translateX(" + gi * 100 + "%)";
        var gTitle = root.querySelector('[data-slot="gnb-title"]');
        var gDesc = root.querySelector('[data-slot="gnb-desc"]');
        if (gTitle && GNB_DATA[gi]) gTitle.textContent = GNB_DATA[gi].title;
        if (gDesc && GNB_DATA[gi]) gDesc.textContent = GNB_DATA[gi].desc;
      } else if (act === "lnb-tab") {
        var li = Number(actEl.getAttribute("data-idx")) || 0;
        var lTabs = root.querySelectorAll('[data-mini-act="lnb-tab"]');
        for (var j = 0; j < lTabs.length; j += 1) {
          lTabs[j].classList.toggle("is-active", j === li);
        }
        var lText = root.querySelector('[data-slot="lnb-text"]');
        var lPill = root.querySelector('[data-slot="lnb-pill"]');
        if (lText && LNB_DATA[li]) lText.textContent = LNB_DATA[li].label;
        if (lPill && LNB_DATA[li]) lPill.textContent = LNB_DATA[li].pill;
      } else if (act === "snb-item") {
        var si = Number(actEl.getAttribute("data-idx")) || 0;
        var sItems = root.querySelectorAll('[data-mini-act="snb-item"]');
        for (var k = 0; k < sItems.length; k += 1) {
          sItems[k].classList.toggle("is-active", k === si);
        }
        var sTitle = root.querySelector('[data-slot="snb-title"]');
        var sSub = root.querySelector('[data-slot="snb-sub"]');
        if (sTitle && SNB_DATA[si]) sTitle.textContent = SNB_DATA[si].title;
        if (sSub && SNB_DATA[si]) sSub.textContent = SNB_DATA[si].sub;
      } else if (act === "fnb-link") {
        var fLinks = root.querySelectorAll('[data-mini-act="fnb-link"]');
        for (var f = 0; f < fLinks.length; f += 1) {
          fLinks[f].classList.toggle("is-active", fLinks[f] === actEl);
        }
        var fSel = root.querySelector('[data-slot="fnb-sel"]');
        if (fSel) fSel.textContent = "선택: " + (actEl.getAttribute("data-label") || "");
      } else if (act === "hero-cta") {
        var done = actEl.classList.toggle("is-done");
        actEl.textContent = done ? "✓ 시작됨" : "지금 시작하기 →";
      } else if (act === "md-item") {
        var mi = Number(actEl.getAttribute("data-idx")) || 0;
        var mItems = root.querySelectorAll('[data-mini-act="md-item"]');
        for (var m = 0; m < mItems.length; m += 1) {
          mItems[m].classList.toggle("is-active", m === mi);
        }
        var mTitle = root.querySelector('[data-slot="md-title"]');
        var mBadge = root.querySelector('[data-slot="md-badge"]');
        var mDesc = root.querySelector('[data-slot="md-desc"]');
        if (mTitle && MD_DATA[mi]) mTitle.textContent = MD_DATA[mi].title;
        if (mBadge && MD_DATA[mi]) mBadge.textContent = MD_DATA[mi].badge;
        if (mDesc && MD_DATA[mi]) mDesc.textContent = MD_DATA[mi].desc;
      } else if (act === "bc-crumb") {
        var bi = Number(actEl.getAttribute("data-idx")) || 0;
        var bBtns = root.querySelectorAll('[data-mini-act="bc-crumb"]');
        for (var b = 0; b < bBtns.length; b += 1) {
          bBtns[b].classList.toggle("is-current", b === bi);
        }
        var bSt = root.querySelector('[data-slot="bc-status"]');
        if (bSt && BC_PATHS[bi]) bSt.textContent = BC_PATHS[bi].text;
      } else if (act === "tabbar-item") {
        var ti = Number(actEl.getAttribute("data-idx")) || 0;
        var tBtns = root.querySelectorAll('[data-mini-act="tabbar-item"]');
        for (var t = 0; t < tBtns.length; t += 1) {
          tBtns[t].classList.toggle("is-active", t === ti);
        }
        var tScr = root.querySelector('[data-slot="tabbar-screen"]');
        if (tScr && TABBAR_DATA[ti]) tScr.textContent = TABBAR_DATA[ti];
      } else if (act === "seg-btn") {
        var segIdx = Number(actEl.getAttribute("data-idx")) || 0;
        var segBtns = root.querySelectorAll('[data-mini-act="seg-btn"]');
        for (var sg = 0; sg < segBtns.length; sg += 1) {
          segBtns[sg].classList.toggle("is-active", sg === segIdx);
        }
        var thumb = root.querySelector('[data-slot="seg-thumb"]');
        if (thumb) thumb.style.transform = "translateX(" + segIdx * 100 + "%)";
        var sVal = root.querySelector('[data-slot="seg-val"]');
        var sUnit = root.querySelector('[data-slot="seg-unit"]');
        if (sVal && SEG_DATA[segIdx]) sVal.textContent = SEG_DATA[segIdx].val;
        if (sUnit && SEG_DATA[segIdx]) sUnit.textContent = SEG_DATA[segIdx].unit;
      } else if (act === "cmd-item") {
        var cItems = root.querySelectorAll('[data-mini-act="cmd-item"]');
        for (var c = 0; c < cItems.length; c += 1) {
          cItems[c].classList.toggle("is-active", cItems[c] === actEl);
        }
        var cQuery = root.querySelector('[data-slot="cmd-query"]');
        if (cQuery) cQuery.textContent = "↵ " + (actEl.getAttribute("data-cmd") || "");
      } else if (act === "page-btn") {
        var cur = Number(root.getAttribute("data-page")) || 1;
        var dir = actEl.getAttribute("data-dir");
        var next = cur;
        if (dir === "prev") next = Math.max(1, cur - 1);
        else if (dir === "next") next = Math.min(3, cur + 1);
        else next = Number(actEl.getAttribute("data-p")) || cur;
        root.setAttribute("data-page", String(next));
        var pBtns = root.querySelectorAll('[data-mini-act="page-btn"]');
        for (var p = 0; p < pBtns.length; p += 1) {
          var d = pBtns[p].getAttribute("data-dir");
          if (d === "prev") pBtns[p].disabled = next <= 1;
          else if (d === "next") pBtns[p].disabled = next >= 3;
          else pBtns[p].classList.toggle("is-active", Number(pBtns[p].getAttribute("data-p")) === next);
        }
        var pInfo = root.querySelector('[data-slot="page-info"]');
        if (pInfo) {
          var from = (next - 1) * 5 + 1;
          var to = next * 5;
          pInfo.textContent = "페이지 " + next + " / 3 · 항목 " + from + "–" + to;
        }
      } else if (act === "cta-btn") {
        var ctaDone = actEl.classList.toggle("is-done");
        actEl.textContent = ctaDone ? "✓ 시작됨" : "무료로 시작하기 →";
      } else if (act === "btn-hier") {
        var kind = actEl.getAttribute("data-kind") || "";
        var bhSt = root.querySelector('[data-slot="btnh-status"]');
        if (bhSt) bhSt.textContent = kind + " 액션 실행됨";
      } else if (act === "combo-opt") {
        var val = actEl.getAttribute("data-val") || "";
        var cInput = root.querySelector('[data-mini-act="combo"]');
        if (cInput) cInput.value = val;
        var cOpts = root.querySelectorAll('[data-mini-act="combo-opt"]');
        for (var co = 0; co < cOpts.length; co += 1) {
          cOpts[co].classList.toggle("is-selected", cOpts[co] === actEl);
        }
      } else if (act === "ctrl-check") {
        var nextChk = actEl.getAttribute("aria-checked") !== "true";
        actEl.setAttribute("aria-checked", nextChk ? "true" : "false");
        var mark = actEl.querySelector('[data-slot="chk-mark"]');
        if (mark) mark.textContent = nextChk ? "✓" : "";
      } else if (act === "ctrl-radio") {
        var rBtns = root.querySelectorAll('[data-mini-act="ctrl-radio"]');
        for (var r = 0; r < rBtns.length; r += 1) {
          rBtns[r].setAttribute("aria-checked", rBtns[r] === actEl ? "true" : "false");
        }
      } else if (act === "ctrl-switch") {
        var nextSw = actEl.getAttribute("aria-checked") !== "true";
        actEl.setAttribute("aria-checked", nextSw ? "true" : "false");
      } else if (act === "chip-toggle") {
        var sel = actEl.classList.toggle("is-selected");
        var raw = actEl.textContent.replace(/^✓\s*/, "");
        actEl.textContent = sel ? "✓ " + raw : raw;
      } else if (act === "badge-clear") {
        var bNum = root.querySelector('[data-slot="badge-num"]');
        if (bNum) {
          var isZero = bNum.classList.toggle("is-zero");
          bNum.textContent = isZero ? "0" : "9+";
        }
      } else if (act === "card-like") {
        var liked = actEl.classList.toggle("is-liked");
        var base = Number(actEl.getAttribute("data-count")) || 18;
        actEl.setAttribute("aria-pressed", liked ? "true" : "false");
        actEl.textContent = (liked ? "♥ " : "♡ ") + (liked ? base + 1 : base);
      } else if (act === "table-sort") {
        var desc = root.getAttribute("data-sort") !== "desc";
        root.setAttribute("data-sort", desc ? "desc" : "asc");
        actEl.textContent = desc ? "점수 ↓" : "점수 ↑";
        var tbody = root.querySelector('[data-slot="dt-body"]');
        if (tbody) tbody.innerHTML = renderDtRows(desc);
      } else if (act === "vlist-up" || act === "vlist-down") {
        var vStart = Number(root.getAttribute("data-start")) || 1;
        vStart = act === "vlist-down" ? Math.min(9998, vStart + 15) : Math.max(1, vStart - 15);
        root.setAttribute("data-start", String(vStart));
        var vRows = root.querySelector('[data-slot="vlist-rows"]');
        if (vRows) vRows.innerHTML = renderVlistRows(vStart);
      } else if (act === "acc-toggle") {
        var accItem = actEl.closest(".mui-acc-item");
        if (accItem) {
          var isOpen = accItem.classList.toggle("is-open");
          actEl.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
      } else if (act === "avatar-plus") {
        var expanded = actEl.getAttribute("data-exp") === "true";
        actEl.setAttribute("data-exp", expanded ? "false" : "true");
        actEl.textContent = expanded ? "+4" : "7명";
        var avHint = root.querySelector('[data-slot="av-hint"]');
        if (avHint) avHint.textContent = expanded ? "디자인 팀 · 7명 참여 중" : "JK, SY, MH 외 4명 온라인";
      } else if (act === "car-prev" || act === "car-next" || act === "car-dot") {
        var cIdx = Number(root.getAttribute("data-slide")) || 0;
        if (act === "car-prev") cIdx = (cIdx + CAR_SLIDES.length - 1) % CAR_SLIDES.length;
        else if (act === "car-next") cIdx = (cIdx + 1) % CAR_SLIDES.length;
        else cIdx = Number(actEl.getAttribute("data-idx")) || 0;
        root.setAttribute("data-slide", String(cIdx));
        var slide = CAR_SLIDES[cIdx];
        var cTag = root.querySelector('[data-slot="car-tag"]');
        var cTitle = root.querySelector('[data-slot="car-title"]');
        var cSub = root.querySelector('[data-slot="car-sub"]');
        if (cTag) cTag.textContent = slide.tag;
        if (cTitle) cTitle.textContent = slide.title;
        if (cSub) cSub.textContent = slide.sub;
        var dots = root.querySelectorAll('[data-mini-act="car-dot"]');
        for (var dt = 0; dt < dots.length; dt += 1) {
          dots[dt].classList.toggle("is-active", dt === cIdx);
        }
      } else if (act === "empty-add") {
        var filled = root.getAttribute("data-filled") === "true";
        var nextFilled = !filled;
        root.setAttribute("data-filled", nextFilled ? "true" : "false");
        var eBox = root.querySelector('[data-slot="empty-box"]');
        if (eBox) {
          eBox.classList.toggle("is-filled", nextFilled);
          if (nextFilled) {
            eBox.innerHTML =
              '<div class="mui-row" style="justify-content:space-between"><strong>새 프로젝트 #1</strong><span class="mui-pill mui-pill--success">생성됨</span></div>' +
              '<div class="mui-row" style="justify-content:space-between"><span class="mui-muted" style="font-size:10px">방금 추가됨</span>' +
              '<button type="button" class="mui-mini-btn" data-mini-act="empty-add">비우기</button></div>';
          } else {
            eBox.innerHTML =
              '<div style="font-weight:700">보관함이 비어 있습니다</div>' +
              '<div class="mui-muted" style="font-size:10px">첫 항목을 추가해 워크플로를 시작하세요</div>' +
              '<button type="button" class="mui-empty-btn" data-mini-act="empty-add">+ 새 항목 만들기</button>';
          }
        }
      } else if (act === "spin-toggle") {
        var sDone = root.getAttribute("data-done") !== "true";
        root.setAttribute("data-done", sDone ? "true" : "false");
        var sIcon = root.querySelector('[data-slot="spin-icon"]');
        var sLabel = root.querySelector('[data-slot="spin-label"]');
        if (sIcon) {
          sIcon.className = sDone ? "mui-spin-done" : "mui-spinner";
          sIcon.textContent = sDone ? "✓" : "";
        }
        if (sLabel) sLabel.textContent = sDone ? "로드 완료" : "데이터 불러오는 중...";
        actEl.textContent = sDone ? "다시 로딩" : "완료 시뮬레이션";
      } else if (act === "skel-toggle") {
        var loaded = root.getAttribute("data-loaded") !== "true";
        root.setAttribute("data-loaded", loaded ? "true" : "false");
        var skContent = root.querySelector('[data-slot="skel-content"]');
        var skHint = root.querySelector('[data-slot="skel-hint"]');
        if (skContent) {
          if (loaded) {
            skContent.innerHTML =
              '<span class="mui-av mui-av--1" style="margin-left:0;width:28px;height:28px;font-size:10px">UX</span>' +
              '<div><div style="font-weight:700">UX 리서치 노트</div><div class="mui-muted" style="font-size:10px">방금 업데이트됨</div></div>';
          } else {
            skContent.innerHTML =
              '<div class="mui-skel-av"></div>' +
              '<div class="mui-skel-lines"><div class="mui-skel-line"></div><div class="mui-skel-line mui-skel-line--short"></div></div>';
          }
        }
        if (skHint) skHint.textContent = loaded ? "콘텐츠 교체 완료" : "레이아웃 뼈대 유지";
        actEl.textContent = loaded ? "스켈레톤 보기" : "로드 완료";
      } else if (act === "err-retry") {
        var ok = root.getAttribute("data-ok") !== "true";
        root.setAttribute("data-ok", ok ? "true" : "false");
        var banner = root.querySelector('[data-slot="err-banner"]');
        var eIcon = root.querySelector('[data-slot="err-icon"]');
        var eTitle = root.querySelector('[data-slot="err-title"]');
        var eSub = root.querySelector('[data-slot="err-sub"]');
        if (banner) banner.classList.toggle("is-recovered", ok);
        if (eIcon) eIcon.textContent = ok ? "✓" : "!";
        if (eTitle) eTitle.textContent = ok ? "연결이 복구되었습니다" : "서버 연결 실패";
        if (eSub) eSub.textContent = ok ? "모든 데이터가 정상 동기화됨" : "네트워크를 확인 후 재시도하세요";
        actEl.textContent = ok ? "오류 재현" : "재시도";
      } else if (act === "part-retry") {
        var pOk = root.getAttribute("data-ok") !== "true";
        root.setAttribute("data-ok", pOk ? "true" : "false");
        var pCard = root.querySelector('[data-slot="part-fail"]');
        var pPill = root.querySelector('[data-slot="part-pill"]');
        var pVal = root.querySelector('[data-slot="part-val"]');
        if (pCard) pCard.classList.toggle("is-error", !pOk);
        if (pPill) {
          pPill.className = pOk ? "mui-pill mui-pill--success" : "mui-pill mui-pill--danger";
          pPill.textContent = pOk ? "정상" : "격리 실패";
        }
        if (pVal) {
          pVal.className = pOk ? "mui-part-val mui-mono" : "mui-muted";
          pVal.textContent = pOk ? "12건" : "응답 시간 초과";
        }
        actEl.textContent = pOk ? "실패 재현" : "재시도";
      } else if (act === "opt-like") {
        var optLiked = actEl.classList.toggle("is-liked");
        var optBase = Number(actEl.getAttribute("data-count")) || 24;
        actEl.setAttribute("aria-pressed", optLiked ? "true" : "false");
        actEl.textContent = (optLiked ? "♥ " : "♡ ") + (optLiked ? optBase + 1 : optBase);
        var optSync = root.querySelector('[data-slot="opt-sync"]');
        if (optSync) {
          optSync.className = optLiked ? "mui-pill mui-pill--success" : "mui-pill";
          optSync.textContent = optLiked ? "동기화됨" : "대기 중";
        }
      } else if (act === "istate-btn") {
        var istMsg = root.querySelector('[data-slot="istate-msg"]');
        if (istMsg) istMsg.textContent = (actEl.getAttribute("data-st") || "") + " 상태 클릭됨";
      } else if (act === "indet-parent") {
        var curState = actEl.getAttribute("aria-checked");
        var targetCheck = curState !== "true";
        var kids = root.querySelectorAll('[data-mini-act="indet-child"]');
        for (var ic = 0; ic < kids.length; ic += 1) {
          kids[ic].setAttribute("aria-checked", targetCheck ? "true" : "false");
          var box = kids[ic].querySelector(".mui-chk-box");
          if (box) box.textContent = targetCheck ? "✓" : "";
        }
        syncIndeterminate(root);
      } else if (act === "indet-child") {
        var nextChild = actEl.getAttribute("aria-checked") !== "true";
        actEl.setAttribute("aria-checked", nextChild ? "true" : "false");
        var cBox = actEl.querySelector(".mui-chk-box");
        if (cBox) cBox.textContent = nextChild ? "✓" : "";
        syncIndeterminate(root);
      } else if (act === "val-toggle") {
        var vInput = root.querySelector('[data-mini-act="val-input"]');
        if (vInput) {
          var isCurrentlyValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vInput.value.trim());
          vInput.value = isCurrentlyValid ? "user@" : "user@team.io";
          updateValidation(root, vInput.value);
        }
      } else if (act === "dirty-save") {
        var isDirty = root.getAttribute("data-dirty") === "true";
        var nextDirty = !isDirty;
        root.setAttribute("data-dirty", nextDirty ? "true" : "false");
        var dBadge = root.querySelector('[data-slot="dirty-badge"]');
        var dHint = root.querySelector('[data-slot="dirty-hint"]');
        if (dBadge) {
          dBadge.className = nextDirty ? "mui-pill mui-pill--warning" : "mui-pill mui-pill--success";
          dBadge.textContent = nextDirty ? "수정됨 ●" : "✓ 저장됨";
        }
        if (dHint) dHint.textContent = nextDirty ? "저장 전 이탈 경고 활성" : "변경 사항이 안전하게 저장됨";
        actEl.classList.toggle("is-saved", !nextDirty);
        actEl.textContent = nextDirty ? "저장" : "다시 수정";
      }
    },
    true
  );

  document.addEventListener(
    "input",
    function (event) {
      var target = event.target;
      if (!target || !target.getAttribute) return;
      var act = target.getAttribute("data-mini-act");
      if (!act) return;
      var root = target.closest("[data-mini-ui]");
      if (!root) return;

      if (act === "slider") {
        var sValEl = root.querySelector('[data-slot="slider-val"]');
        if (sValEl) sValEl.textContent = target.value + "%";
      } else if (act === "combo") {
        var q = String(target.value || "").trim().toLowerCase();
        var list = root.querySelector('[data-slot="combo-list"]');
        if (list) {
          var filtered = COMBO_ITEMS.filter(function (item) {
            return !q || item.toLowerCase().indexOf(q) !== -1;
          });
          if (!filtered.length) {
            list.innerHTML = '<div class="mui-muted" style="padding:3px 6px;font-size:10px">일치 항목 없음</div>';
          } else {
            list.innerHTML = filtered
              .map(function (item, idx) {
                return (
                  '<button type="button" class="mui-combo-opt' + (idx === 0 ? " is-selected" : "") +
                  '" data-mini-act="combo-opt" data-val="' + esc(item) + '">' + esc(item) + "</button>"
                );
              })
              .join("");
          }
        }
      } else if (act === "val-input") {
        updateValidation(root, target.value);
      }
    },
    true
  );
})();
