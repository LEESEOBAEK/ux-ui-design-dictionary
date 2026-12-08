/* Developer dictionary concept diagrams, shared by the gallery and inspector. */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  if (!visuals) return;

  function path(points, style) {
    return '<path class="dev-diagram-line ' + (style || "") + '" d="' + points + '"/>';
  }

  function label(x, y, text) {
    return '<text x="' + x + '" y="' + y + '">' + text + "</text>";
  }

  function box(x, y, width, height, style) {
    return '<rect class="dev-diagram-box ' + (style || "") + '" x="' + x + '" y="' + y +
      '" width="' + width + '" height="' + height + '" rx="7"/>';
  }

  function node(x, y, width, text, style) {
    return box(x, y, width, 28, style) + label(x + width / 2, y + 18, text);
  }

  function dot(x, y, style) {
    return '<circle class="dev-diagram-box ' + (style || "") + '" cx="' + x + '" cy="' + y + '" r="6"/>';
  }

  function arrow(x1, y, x2, style) {
    var side = x1 < x2 ? x2 - 5 : x2 + 5;
    return path("M" + x1 + " " + y + "H" + x2 + " M" + side + " " + (y - 4) + "L" + x2 + " " + y +
      "L" + side + " " + (y + 4), style);
  }

  function register(term, description, draw) {
    visuals.registerCardVisual("dev:" + term, function () {
      return '<svg class="dev-diagram" viewBox="0 0 280 142" width="280" height="142" role="img" aria-label="' +
        description + '">' + draw() + "</svg>";
    });
  }

  register("인수 조건 (Acceptance Criteria)", "두 인수 조건이 모두 충족되어 가입 작업을 완료한다.", function () {
    return box(32, 23, 116, 96) +
      label(90, 45, "인수 조건") +
      path("M46 64l4 4 7-8 M46 92l4 4 7-8", "dev-accent") +
      label(99, 69, "새 이메일 가입") +
      label(99, 97, "중복 안내") +
      arrow(156, 71, 178, "dev-accent") +
      node(186, 57, 64, "완료", "dev-accent");
  });

  register("워크트리 (Worktree)", "같은 Git 저장소에서 기존 작업 폴더와 별도 작업 폴더를 사용한다.", function () {
    return node(98, 16, 84, "Git 저장소") +
      path("M140 44v19H69v19 M140 63h71v19") +
      node(15, 82, 108, "기존 작업 폴더") +
      node(157, 82, 108, "별도 작업 폴더", "dev-accent");
  });

  register("재현 절차 (Steps to Reproduce)", "로그아웃 상태에서 결제로 진입해 로그인하면 홈으로 잘못 이동하는 경로.", function () {
    return node(14, 35, 69, "로그아웃") +
      arrow(87, 49, 103) +
      node(108, 35, 63, "결제") +
      arrow(176, 49, 192) +
      node(197, 35, 68, "로그인") +
      path("M231 63v17H140v16m-4-5 4 5 4-5", "dev-alert") +
      node(84, 97, 112, "홈으로 잘못 이동", "dev-alert");
  });

  register("핫픽스 (Hotfix)", "운영 중 발생한 오류를 좁혀 수정하고 수정 버전을 배포한다.", function () {
    return path("M35 72H245") +
      dot(55, 72, "dev-alert") + dot(139, 72, "dev-accent") + dot(225, 72, "dev-accent") +
      label(55, 102, "운영 오류") +
      node(89, 21, 99, "문제 지점 수정", "dev-accent") +
      path("M139 49v17", "dev-accent") +
      label(225, 102, "수정 버전 배포");
  });

  register("동작 유지 리팩터링 (Behavior-preserving Refactoring)", "중복 검증을 공통 검증으로 모아도 응답은 동일하다.", function () {
    return node(16, 24, 97, "중복 검증 1") +
      node(16, 62, 97, "중복 검증 2") +
      path("M113 38h22v38h-22 M135 57h21m-5-4 5 4-5 4") +
      node(163, 43, 101, "공통 검증", "dev-accent") +
      path("M214 71v27H66v-7", "dev-accent") +
      label(140, 118, "응답은 동일");
  });

  register("회귀 테스트 (Regression Test)", "같은 장바구니 복귀 테스트가 수정 전에는 실패하고 수정 후에는 통과한다.", function () {
    return node(59, 17, 162, "장바구니 복귀 테스트") +
      path("M140 45v20H75v15 M140 65h65v15") +
      node(24, 81, 102, "수정 전 실패", "dev-alert") +
      node(154, 81, 102, "수정 후 통과", "dev-accent");
  });

  register("롤백 (Rollback)", "오류가 난 배포에서 직전 정상 버전으로 되돌아간다.", function () {
    return node(18, 26, 107, "정상 배포", "dev-accent") +
      arrow(131, 40, 149) +
      node(155, 26, 107, "오류가 난 배포", "dev-alert") +
      path("M208 54v13a24 24 0 0 1-24 24H72 M78 86l-6 5 6 5", "dev-accent") +
      label(139, 116, "직전 정상 버전으로 복구");
  });

  register("계획 모드 (Plan Mode)", "계획을 검토하고 승인한 뒤 구현을 시작한다.", function () {
    return node(16, 43, 67, "계획 작성") +
      arrow(88, 57, 104) +
      '<path class="dev-diagram-box dev-accent" d="M140 26l29 31-29 31-29-31z"/>' +
      label(140, 61, "승인") +
      arrow(175, 57, 193, "dev-accent") +
      node(200, 43, 64, "구현 시작") +
      path("M140 88v16m-4-5 4 5 4-5") +
      label(140, 122, "보완 요청");
  });

  register("최소 변경 (Minimal Change)", "로그인 수정에 필요한 한 부분만 바꾸고 다른 코드는 유지한다.", function () {
    return box(30, 19, 220, 103) +
      label(140, 42, "로그인 코드") +
      path("M54 58h62 M135 58h48 M54 71h45 M54 99h59 M135 99h76") +
      box(49, 77, 182, 16, "dev-accent") +
      label(140, 88.5, "오류 지점만 수정");
  });

  register("스코프 (Scope)", "합의한 작업 범위에는 로그인 수정과 회귀 테스트가 포함된다.", function () {
    return box(17, 17, 144, 106, "dev-accent") +
      label(89, 38, "이번 작업") +
      node(30, 48, 117, "로그인 수정") +
      node(30, 84, 117, "회귀 테스트") +
      label(217, 39, "후속 작업") +
      node(174, 48, 88, "회원가입") +
      node(174, 84, 88, "비밀번호 재설정");
  });

  function flow(a, b, c, foot, cStyle) {
    return function () {
      return node(12, 42, 74, a) + arrow(88, 56, 101) +
        node(103, 42, 74, b) + arrow(179, 56, 192) +
        node(194, 42, 74, c, cStyle || "dev-accent") +
        (foot ? label(140, 108, foot) : "");
    };
  }

  function split(top, left, right, lStyle, rStyle) {
    return function () {
      return node(68, 17, 144, top) +
        path("M140 45v20H74v16 M140 65h66v16") +
        node(18, 81, 112, left, lStyle) +
        node(150, 81, 112, right, rStyle || "dev-accent");
    };
  }

  function group(title, a, b, outTitle, c, d) {
    return function () {
      return box(16, 16, 134, 110, "dev-accent") +
        label(83, 36, title) +
        node(28, 48, 110, a) +
        node(28, 84, 110, b) +
        label(212, 36, outTitle) +
        node(164, 48, 98, c) +
        node(164, 84, 98, d);
    };
  }

  function check(title, items, out, outStyle) {
    return function () {
      var ys = items.length === 2 ? [66, 96] : [58, 81, 104];
      var outCls = outStyle || "dev-accent";
      var body = box(20, 18, 134, 106) + label(87, 38, title);
      for (var i = 0; i < items.length; i++) {
        var y = ys[i];
        body += path("M34 " + (y - 4) + "l4 4 7-8", "dev-accent") + label(98, y, items[i]);
      }
      return body + arrow(158, 71, 180, outCls) + node(184, 57, 78, out, outCls);
    };
  }

  function pair(lTitle, lSub, rTitle, rSub, lStyle, rStyle, foot) {
    return function () {
      return box(18, 22, 112, 78, lStyle) +
        label(74, 50, lTitle) + label(74, 76, lSub) +
        box(150, 22, 112, 78, rStyle || "dev-accent") +
        label(206, 50, rTitle) + label(206, 76, rSub) +
        (foot ? label(140, 122, foot) : "");
    };
  }

  function gate(left, mid, right, downLabel, midStyle) {
    return function () {
      var cls = midStyle || "dev-accent";
      return node(14, 43, 68, left) + arrow(85, 57, 102) +
        '<path class="dev-diagram-box ' + cls + '" d="M140 25l30 32-30 32-30-32z"/>' +
        label(140, 61, mid) +
        arrow(174, 57, 192, cls) +
        node(196, 43, 70, right) +
        path("M140 89v16m-4-5 4 5 4-5") +
        label(140, 123, downLabel);
    };
  }

  function stack(title, rows, foot) {
    return function () {
      var body = label(140, 22, title);
      for (var i = 0; i < rows.length; i++) {
        var y = 32 + i * 28;
        body += box(38, y, 204, 22, rows[i][1]) + label(140, y + 15, rows[i][0]);
      }
      return body + (foot ? label(140, 128, foot) : "");
    };
  }

  function tri(center, a, b, c) {
    return function () {
      return node(84, 16, 112, center, "dev-accent") +
        path("M140 44v20 M48 64h184 M48 64v18 M140 64v18 M232 64v18") +
        node(10, 82, 76, a) + node(102, 82, 76, b) + node(194, 82, 76, c);
    };
  }

  // Chapter 1: 만들기 (14)
  register("유저 스토리 (User Story)", "누가, 무엇을, 왜 순서로 사용자 목표를 적는다.", flow("누가", "무엇을", "왜 (목적)", "사용자 관점 한 문장"));
  register("이슈 템플릿 (Issue Template) / 이슈 폼", "필수 칸을 미리 정해 빠짐없는 이슈를 작성한다.", check("이슈 양식", ["환경 정보", "재현 절차", "기대·실제"], "이슈 생성"));
  register("에픽 (Epic)", "큰 기능을 독립 배포 가능한 스토리 단위로 쪼갠다.", tri("에픽 (큰 기능)", "스토리 1", "스토리 2", "스토리 3"));
  register("PR 템플릿 (PR Template)", "변경 이유, 검증 내역, 관련 이슈를 채워 PR을 연다.", check("PR 양식", ["변경 이유", "검증 내역", "관련 이슈"], "리뷰 요청"));
  register("디자인 독 (Design Doc) / 테크 스펙", "코딩 전 목표, 설계, 대안을 문서로 합의한다.", check("설계 문서", ["목표·비목표", "제안 설계", "검토 대안"], "구현 합의"));
  register("ADR (Architecture Decision Record)", "맥락과 대안을 바탕으로 결정과 결과를 기록한다.", flow("맥락·사실", "결정", "결과·대가", "저장소에 영구 기록"));
  register("RFC (Request for Comments) / RFD", "변경 초안을 공개해 팀 의견을 모은 뒤 결정한다.", flow("초안 공개", "의견 수렴", "합의·결정", "전사 영향 변경"));
  register("비기능 요구사항 (Non-functional Requirements)", "기능 외에 성능, 보안, 가용성 기준을 함께 잡는다.", tri("품질 기준", "p95 500ms", "가용성 99.9%", "보안·복구"));
  register("CLAUDE.md / AGENTS.md", "세션 시작 시 에이전트가 프로젝트 규칙 파일을 읽는다.", check("지침 파일", ["테스트 명령", "금지 경로", "완료 조건"], "세션 적용"));
  register("글롭 (Globs)", "경로 패턴으로 규칙이 적용될 파일만 골라낸다.", group("apps/web/**", "Button.tsx", "Modal.tsx", "제외 경로", "api/server.py", "docs/guide.md"));
  register("MCP (Model Context Protocol)", "에이전트가 허용된 권한으로 외부 도구에 연결한다.", flow("에이전트", "MCP 권한", "외부 도구", "읽기 전용 등 범위 제한"));
  register("작업 지시서 (Work Order)", "목표, 범위, 제약, 검증을 묶어 정확히 실행한다.", check("작업 지시서", ["목표·범위", "유지 제약", "검증 명령"], "실행 완료"));
  register("트랜잭션 (Transaction)", "여러 DB 작업을 하나로 묶어 실패 시 전부 되돌린다.", gate("재고·결제", "전부 성공?", "커밋", "하나라도 실패 시 롤백"));
  register("오프라인 입력·동기화 (Offline Entry & Sync)", "오프라인 저장 후 재연결 시 전송하고 중복을 합친다.", flow("기기 저장", "재연결 전송", "중복 병합", "네트워크 단절 대비"));
  register("시크릿 (.env / Secret)", "코드와 예시 파일만 저장소에 올리고 실제 시크릿은 로컬에 분리한다.", group("Git 저장소", "코드·설정", ".env.example", "제외 (로컬)", ".env 시크릿", "실제 API 키"));
  register("인증·인가 (Authentication / Authorization)", "요청이 들어오면 신원 인증과 접근 권한 인가를 차례로 검사한다.", flow("요청 진입", "1. 인증", "2. 인가", "로그인 확인과 권한 검사를 둘 다 거친다"));
  register("HTTP 상태 코드 (HTTP Status Code)", "응답 성격에 따라 2xx 성공, 4xx 요청 오류, 5xx 서버 오류로 구분한다.", tri("HTTP 상태 코드", "2xx 성공", "4xx 요청오류", "5xx 서버오류"));
  register("멱등성 (Idempotency)", "같은 요청 키가 여러 번 들어와도 한 번만 반영하고 동일 결과를 반환한다.", flow("동일 요청", "키 대조", "1회만 반영", "중복 클릭·재시도에도 결과 동일"));
  register("API 계약 (API Contract)", "경로, 필드 타입, 에러 형식을 클라이언트와 서버가 미리 합의한다.", check("API 계약", ["경로·메서드", "필드·타입", "에러 형식"], "양측 합의"));

  // Chapter 2: 고치기 (14)
  register("기대 동작 / 실제 동작 (Expected / Actual)", "정상 기준과 실제 오류를 나란히 비교한다.", pair("기대 동작", "결제 완료 이동", "실제 동작", "500 팝업 발생", "dev-accent", "dev-alert", "원인 추적의 출발점"));
  register("재현 안 됨 (Cannot Reproduce)", "재현 실패 시 환경과 계정 조건을 추가로 수집한다.", gate("버그 보고", "재현됨?", "원인 수정", "환경·계정·로그 요청", "dev-alert"));
  register("간헐적 (Intermittent)", "열 번 중 한 번꼴로 타이밍·부하 조건에서만 터진다.", flow("요청 반복", "경합·지연", "간헐 오류", "동시성·타임아웃 점검", "dev-alert"));
  register("리그레션 (Regression)", "잘 되던 기능이 새 배포 이후 다시 깨진다.", flow("이전 정상", "새 배포", "기존 깨짐", "최근 diff 우선 확인", "dev-alert"));
  register("스택 트레이스 (Stack Trace)", "호출 경로를 따라 오류가 시작된 지점을 찾는다.", stack("호출 경로 (Stack Trace)", [["router.handle()", ""], ["orderService.pay()", ""], ["charge.ts:42 오류 발생", "dev-alert"]], "호출 위치 즉시 특정"));
  register("트리거 / 근본 원인 (Trigger / Root Cause)", "촉발 사건과 구조적 원인을 분리해 진단한다.", split("장애 발생", "트리거: 인증서 만료", "근본 원인: 알림 부재", "dev-alert", "dev-accent"));
  register("완화 / 워크어라운드 (Mitigation / Workaround)", "근본 수정 전 피해 완화와 사용자 우회책을 구분한다.", split("임시 대응", "완화: 피해 축소", "우회책: 재로그인", "dev-accent", ""));
  register("엣지 케이스 (Edge Case)", "빈 값, 0, 최대값 같은 경계 입력을 검증한다.", tri("경계 입력", "null / 빈값", "0 / 음수", "최대 길이"));
  register("매직 넘버 (Magic Number)", "의미 없는 숫자를 이름 있는 상수로 바꾼다.", pair("매직 넘버", "86400", "의미 있는 상수", "SECONDS_PER_DAY", "dev-alert", "dev-accent", "의도 명확화"));
  register("네이밍 (Naming)", "모호한 함수명을 동작과 대상이 드러나게 고친다.", pair("모호한 이름", "getUser()", "명확한 이름", "fetchUserProfile()", "dev-alert", "dev-accent", "구현 없이 역할 파악"));
  register("가드 클로즈 (Guard Clause)", "예외 조건을 맨 앞에서 먼저 걸러 바로 반환한다.", gate("함수 진입", "!user?", "정상 로직", "즉시 return (중첩 제거)"));
  register("리뷰 반영 / 재리뷰 (Re-review)", "코멘트 반영과 보류 이유를 정리해 다시 요청한다.", flow("코멘트 반영", "이유 기록", "재리뷰 요청", "처리 내역 추적"));
  register("퍼스트 액션 (First Action)", "장애 인지 직후 원인 분석보다 초동 복구를 먼저 검토한다.", flow("장애 인지", "롤백·차단", "피해 멈춤", "원인 분석은 복구 후"));
  register("런북 (Runbook)", "경보 발생 시 정해진 대응 순서를 따라 실행한다.", stack("장애 대응 런북", [["1. 지표·오류율 확인", ""], ["2. 초동 조치 실행", "dev-accent"], ["3. 미해결 시 에스컬레이션", ""]], "즉흥 대응 방지"));
  register("레이아웃 깨짐 (Layout Breakage)", "정상 말줄임 배치와 달리 긴 텍스트가 영역을 넘치고 겹친다.", pair("정상 배치", "2줄 말줄임", "레이아웃 깨짐", "영역 넘침·겹침", "dev-accent", "dev-alert", "폭·텍스트 길이 조건 명시"));
  register("반응형 깨짐 (Responsive Breakage)", "데스크톱에서는 정상이지만 모바일 폭 전환 시 가로로 넘친다.", split("화면 폭 전환", "데스크톱: 3단", "모바일: 가로 넘침", "dev-accent", "dev-alert"));
  register("하이드레이션 에러 (Hydration Error)", "서버 HTML과 브라우저 초기 렌더 결과가 달라 오류가 난다.", pair("서버 HTML", "초기 렌더", "브라우저 결과", "불일치 오류", "", "dev-alert", "초기 렌더 값을 일치시킨다"));
  register("락 (Lock / Deadlock)", "동시 수정 충돌을 락으로 제어하며 순서가 엇갈리면 데드락이 발생한다.", gate("동시 수정", "락 획득?", "순차 처리", "대기·데드락 주의", "dev-alert"));
  register("N+1 쿼리 (N+1 Query)", "목록 1번 뒤 항목마다 N번 반복 조회를 배치·조인 조회로 줄인다.", pair("N+1 쿼리", "1 + N번 반복", "배치·조인 조회", "1~2번에 일괄 조회", "dev-alert", "dev-accent", "목록 증가 시 부하 폭증 차단"));

  // Chapter 3: 구조 바꾸기 (10)
  register("리드 레플리카 (Read Replica)", "쓰기는 원본 DB, 무거운 조회는 복제 DB로 분리한다.", split("애플리케이션", "쓰기: 원본 DB", "조회: 리드 레플리카", "", "dev-accent"));
  register("결합도 (Coupling)", "내부 직접 참조를 끊고 공개 인터페이스로 의존을 줄인다.", pair("높은 결합도", "내부 직접 호출", "낮은 결합도", "인터페이스 경유", "dev-alert", "dev-accent", "변경 파급 최소화"));
  register("모듈 경계 (Module Boundary)", "주문과 정산의 책임을 경계로 분리한다.", group("주문 모듈", "주문 생성", "결제 요청", "정산 모듈", "수수료 계산", "월별 집계"));
  register("공통 모듈 (Common Module)의 저주", "불필요한 DB 의존을 common에서 빼 순수 유틸만 남긴다.", group("순수 common", "날짜 포맷", "문자열 유틸", "분리 대상", "JPA 설정", "DB 커넥션"));
  register("기술 부채 (Technical Debt)", "임시 구현의 정리 범위와 리스크를 후속 이슈로 남긴다.", flow("임시 우회", "부채 이슈화", "후속 청산", "영구 방치 방지"));
  register("브레이킹 체인지 (Breaking Change)", "기존 클라이언트를 깨는 변경을 사전에 표시한다.", flow("필드명 변경", "호환 깨짐", "MAJOR 배포", "구버전 앱 영향 사전 공지", "dev-alert"));
  register("하위 호환 (Backward Compatibility)", "기존 필드를 유지해 구버전 클라이언트도 계속 동작한다.", split("새 서버 응답", "구버전 앱: 정상", "신버전 앱: 정상", "dev-accent", "dev-accent"));
  register("디프리케이티드 (Deprecated)", "즉시 삭제 대신 경고와 대체 경로를 안내한다.", flow("경고 표시", "대체 함수 안내", "단계적 제거", "기존 호출 보호"));
  register("오버엔지니어링 / YAGNI", "쓰지 않을 추상화 대신 지금 필요한 단순 구현을 택한다.", pair("오버엔지니어링", "범용 프레임워크", "YAGNI", "필요한 함수 하나", "dev-alert", "dev-accent", "복잡도 최소화"));
  register("트레이드오프 (Trade-off)", "얻는 품질과 감수하는 비용을 나란히 비교한다.", pair("얻는 것", "독립 배포", "감수할 대가", "분산 트랜잭션", "dev-accent", "dev-alert", "장단점 함께 기록"));
  register("인덱스 (Index)", "전체 행을 훑는 풀스캔 대신 인덱스로 대상 행을 바로 찾는다.", pair("인덱스 없음", "전체 행 스캔", "인덱스 적용", "대상 행 바로 탐색", "dev-alert", "dev-accent", "쓰기 비용과 트레이드오프"));
  register("커넥션 풀 (Connection Pool)", "미리 연 DB 연결을 풀에서 빌려 쓰고 완료 후 즉시 반납한다.", flow("요청 유입", "풀에서 대여", "완료 후 반납", "점유가 길어지면 풀 고갈 발생"));

  // Chapter 4: 확인하기 (12)
  register("DoD (Definition of Done) / 던던 (DONE-done)", "코드, 테스트, 문서까지 팀 공통 기준을 모두 채운다.", check("DoD 체크리스트", ["코드 구현", "테스트 통과", "문서 갱신"], "DONE-done"));
  register("패스/페일 기준·체크 (Pass/Fail)", "측정 가능한 수치 기준으로 통과와 실패를 가른다.", gate("테스트 실행", "p95<=500?", "PASS", "FAIL (원인 보고)"));
  register("검증 내역 (Validation) / 테스트 방법", "실행 절차, 명령어, 관찰 결과를 함께 남긴다.", check("검증 내역", ["실행 절차", "테스트 명령", "관찰 결과"], "리뷰 신뢰"));
  register("셀프 리뷰 (Self Review)", "리뷰 요청 전 작성자가 먼저 diff를 점검한다.", check("셀프 리뷰", ["디버그 제거", "범위 밖 확인", "오타 점검"], "리뷰 요청"));
  register("디프 (Diff)", "수정 전후 차이를 줄 단위로 비교해 변경을 확인한다.", pair("변경 전 (-)", "이전 로직", "변경 후 (+)", "수정 로직", "dev-alert", "dev-accent", "이유는 메시지에 기록"));
  register("어프루브 / 리퀘스트 체인지 (Approve / Request changes)", "블로킹 결함 유무로 승인과 변경 요청을 나눈다.", split("PR 리뷰 결정", "Request changes", "Approve", "dev-alert", "dev-accent"));
  register("LGTM (Looks Good To Me)", "반영과 테스트 통과를 확인하고 머지 승인한다.", flow("반영 확인", "테스트 통과", "LGTM 승인", "명확한 머지 신호"));
  register("코드 헬스 (Code Health)", "완벽하지 않아도 전체 코드가 나아지면 승인한다.", gate("변경 검토", "더 나아짐?", "승인 (nit)", "결함 수정 요청"));
  register("러버 스탬핑 (Rubber Stamping)", "대충 승인하지 않고 핵심 위험 지점을 확인한다.", pair("러버 스탬핑", "읽지 않고 승인", "실질 리뷰", "경계·테스트 확인", "dev-alert", "dev-accent", "결함 유입 차단"));
  register("정상 확인 (관찰 모드)", "복구 직후 일정 시간 지표와 큐 적체를 지켜본다.", flow("롤백·복구", "15분 관찰", "장애 종료", "2차 장애 예방"));
  register("스톱 훅 (Stop Hook)", "에이전트 종료 직전 자동으로 테스트를 강제한다.", gate("작업 종료", "테스트 통과?", "완료 허용", "실패 시 완료 차단"));
  register("구조화된 출력 (Structured Output)", "결과를 고정된 필드와 타입 스키마로 받는다.", check("JSON 스키마", ["status", "changes", "errors"], "자동 파싱"));
  register("콘솔 에러 (Console Error)", "개발자 도구에서 콘솔 에러와 네트워크 실패가 0건인지 확인한다.", check("DevTools 확인", ["콘솔 에러 0건", "네트워크 정상", "주요 동작 OK"], "확인 통과"));
  register("리렌더링 (Re-rendering)", "상태 변경마다 전체 화면을 다시 계산해 입력이 버벅인다.", flow("상태 변경", "전체 재계산", "입력 버벅임", "변경 영역만 좁혀 다시 그린다", "dev-alert"));

  // Chapter 5: 내보내기·되돌리기 (13)
  register("PR / MR (Pull Request / Merge Request)", "작업 브랜치를 리뷰와 검증을 거쳐 대상 브랜치에 합친다.", flow("작업 브랜치", "PR 리뷰·검증", "main 머지", "변경 이유와 테스트 첨부"));
  register("드래프트 PR (Draft PR)", "머지 불가 상태로 열어 방향만 먼저 피드백받는다.", gate("초안 공유", "Draft PR", "방향 피드백", "완성 전 머지 차단"));
  register("컨벤셔널 커밋 (Conventional Commits) / 커밋 타입", "커밋 앞머리 타입으로 변경 성격을 구분한다.", stack("Conventional Commits", [["feat: 새 기능 추가", "dev-accent"], ["fix: 버그 수정", "dev-alert"], ["refactor: 동작 유지 정리", ""]], "릴리스 노트·버전 자동화"));
  register("아토믹 커밋 (Atomic Commit)", "서로 다른 변경을 기능 단위 커밋으로 분리한다.", tri("아토믹 커밋", "fix: 로그인", "refactor: 결제", "chore: 설정"));
  register("스쿼시 머지 (Squash Merge)", "여러 중간 커밋을 단일 커밋으로 합쳐 머지한다.", flow("중간 커밋 5개", "하나로 합침", "단일 커밋", "깔끔한 기본 브랜치 이력"));
  register("리베이스 (Rebase)", "내 브랜치 커밋을 최신 main 위에 일직선으로 재적용한다.", flow("이전 분기", "main 위 적용", "일직선 이력", "공유 브랜치는 사전 합의"));
  register("셀프 머지 (Self Merge)", "필수 승인과 CI 통과 조건을 확인한 뒤 작성자가 머지한다.", gate("작성자 머지", "승인+CI?", "머지 실행", "조건 미충족 시 대기"));
  register("클로즈 키워드 (Closes #123)", "PR이 기본 브랜치에 머지되면 연결된 이슈가 자동 종료된다.", flow("Closes #123", "main 머지", "이슈 자동 닫힘", "다른 브랜치에선 유지"));
  register("체인지로그 (Changelog)", "버전별 변경을 사용자 언어로 분류해 기록한다.", stack("CHANGELOG [1.4.0]", [["Added: 새 기능", "dev-accent"], ["Changed: 동작 변경", ""], ["Fixed: 오류 수정", ""]], "git log와 구분"));
  register("킬 스위치 (Kill Switch) / 피처 플래그 (Feature Flag)", "재배포 없이 문제 기능만 즉시 꺼서 전체를 살린다.", gate("장애 발생", "기능 플래그", "주문 유지", "추천 영역만 즉시 OFF", "dev-alert"));
  register("롤아웃 (Rollout)", "일부 트래픽부터 단계적으로 열어 지표를 확인한다.", flow("10% 오픈", "지표 확인", "100% 확대", "단계적 노출로 위험 축소"));
  register("슈퍼시드 (Superseded)", "기존 ADR 본문은 보존하고 상태만 새 ADR로 연결한다.", pair("ADR-0007", "Superseded", "ADR-0012", "Accepted (현재)", "", "dev-accent", "결정 이력 보존"));
  register("앱 심사 (App Review) 기간", "코드 수정 후 스토어 심사를 거쳐야 고객에게 복구된다.", flow("코드 수정", "스토어 심사", "고객 복구", "복구 안내에 심사 시간 포함"));
  register("토큰 노출 (Token Exposure)", "키가 유출되면 즉시 폐기·재발급하고 이력과 로그를 정리한다.", flow("키 유출", "폐기·재발급", "이력 정리", "파일 삭제만으로는 유출이 막히지 않는다", "dev-alert"));
  register("강제 업데이트 (Force Update)", "최소 지원 버전 미만 앱은 진입을 막고 필수 업데이트를 안내한다.", gate("앱 실행", "최소 버전?", "정상 진입", "강제 업데이트 안내", "dev-alert"));
  register("단계적 출시 (Staged Rollout)", "5% 사용자부터 열어 크래시를 확인한 뒤 100%로 확대한다.", flow("5% 출시", "크래시 확인", "100% 확대", "이상 시 배포 일시 중지"));

  // Chapter 6: 알아보기 (14)
  register("트리아지 (Triage)", "들어온 이슈를 심각도와 우선순위로 분류한다.", split("새 버그·장애", "심각도 (피해)", "우선순위 (순서)", "dev-alert", "dev-accent"));
  register("심각도 / SEV (Severity)", "피해 크기에 따라 SEV 1부터 3까지 등급을 나눈다.", stack("심각도 등급 (SEV)", [["SEV 1: 전체 중단·보안 (즉시)", "dev-alert"], ["SEV 2: 핵심 기능 일부 장애", "dev-accent"], ["SEV 3: 경미·우회 가능", ""]], "숫자가 작을수록 치명적"));
  register("영향 범위 (Impact)", "피해 규모를 건수, 고객 수, 지속 시간 숫자로 파악한다.", tri("영향 범위 (숫자)", "실패 1,240건", "고객 900명", "지속 35분"));
  register("인시던트 (Incident)", "서비스 중단뿐 아니라 데이터 손실과 보안 침해도 포함한다.", tri("인시던트 대상", "서비스 중단", "데이터 손실", "보안 침해"));
  register("포스트모템 / 블레임리스 (Postmortem / Blameless)", "사람 비난 대신 시스템 취약점과 재발 방지를 기록한다.", pair("비난 중심", "누가 실수했나", "블레임리스", "왜 못 막았나", "dev-alert", "dev-accent", "시스템 개선 초점"));
  register("액션 아이템 (Action Items)", "회고 개선안에 담당자와 기한을 붙여 실행으로 연결한다.", check("액션 아이템", ["구체적 작업", "담당자 지정", "목표 기한"], "재발 방지"));
  register("장애 공지 / 장애 전파", "현재 영향, 조치, 다음 공유 시각을 주기적으로 알린다.", stack("장애 상황 전파 (3줄)", [["현재 영향: 로그인 일부 실패", "dev-alert"], ["현재 조치: 롤백 검토 중", "dev-accent"], ["다음 공유: 15분 뒤 업데이트", ""]], "원인 확정 전 빠르게 알림"));
  register("인시던트 커맨더 (Incident Commander)", "IC가 대응을 지휘하고 조치·공지 역할을 분리한다.", tri("장애 역할 분담", "IC (지휘)", "기술 조치", "상황 전파"));
  register("워룸 (War Room)", "흩어진 대화를 전용 장애 대응 채널 한곳으로 모은다.", flow("여러 팀·로그", "전용 워룸 채널", "단일 타임라인", "결정과 조치 집중"));
  register("검토한 대안 (Alternatives Considered)", "후보안과 탈락 이유를 함께 적어 설계 근거를 남긴다.", stack("검토한 대안", [["폴링 — 서버 부하로 탈락", ""], ["웹소켓 — 설정 변경 커서 탈락", ""], ["SSE — 최종 채택", "dev-accent"]], "같은 논의 반복 방지"));
  register("오픈 퀘스천 (Open Questions)", "미정 쟁점을 숨기지 않고 답변 담당자와 함께 남긴다.", check("열린 질문", ["미정 정책 목록", "답변 담당자", "결정 기한"], "합의 후 구현"));
  register("인터뷰 미 (Interview me) 스펙", "구현 전 핵심 질문으로 빈칸을 채워 스펙을 확정한다.", flow("핵심 질문 3개", "사용자 답변", "스펙 확정", "추측 구현 방지"));
  register("서브에이전트 (Subagent)", "넓은 탐색은 하위 에이전트에 맡기고 요약만 받는다.", split("메인 에이전트", "서브: 로그 탐색", "메인: 요약 반영", "", "dev-accent"));
  register("클리어 / 컴팩트 (/clear, /compact)", "다른 작업은 비우고 긴 작업은 핵심만 압축한다.", split("컨텍스트 관리", "/clear: 새 작업", "/compact: 요약 유지", "", "dev-accent"));
  register("취약점 (Vulnerability)", "보안 경고가 실제 운영 경로에 노출됐는지 확인해 패치 우선순위를 정한다.", gate("보안 경고", "노출됨?", "패치 적용", "영향 낮으면 계획 반영", "dev-alert"));

  // Chapter 7: 지시 수식어 (15)
  register("스코프 크립 (Scope Creep)", "합의 없이 불어나는 요구를 이번 범위에서 분리한다.", group("기존 합의 범위", "로그인 수정", "회귀 테스트", "크립 분리", "관리자 통계", "엑셀 출력"));
  register("아웃 오브 스코프 (Out of Scope) / 논골 (Non-goals)", "이번 목표와 일부러 제외할 비목표를 명확히 선 긋는다.", group("이번 목표", "카드 승인", "실패 안내", "논골 (제외)", "환불 처리", "정기 결제"));
  register("P0/P1 우선순위 (Priority)", "숫자 등급과 실제 마감 기준을 함께 전달한다.", stack("업무 우선순위", [["P0: 즉시 조치 (장애·보안)", "dev-alert"], ["P1: 긴급 (이번 주 배포 전)", "dev-accent"], ["P2~P4: 일반·여유 일정", ""]], "마감 기준 병기"));
  register("블로킹 / 논블로킹 (blocking / non-blocking)", "머지 필수 수정과 선택 제안을 앞머리에서 구분한다.", split("리뷰 코멘트", "blocking: 필수", "non-blocking: 선택", "dev-alert", "dev-accent"));
  register("닛 (nit)", "사소한 취향 의견임을 밝혀 머지를 막지 않는다.", pair("일반 지적", "필수 수정 오해", "nit: 말머리", "안 바꿔도 머지 OK", "dev-alert", "dev-accent", "리뷰 마찰 감소"));
  register("서제스천 / 이슈 / 퀘스천 라벨", "코멘트 앞머리 라벨로 문제, 제안, 질문을 구분한다.", tri("코멘트 라벨", "issue: 결함", "제안(sugg)", "question"));
  register("피드백 래더 (Feedback Ladder)", "Mountain부터 Dust까지 중요도 말머리를 붙인다.", stack("Feedback Ladder", [["Mountain·Boulder: 블로킹", "dev-alert"], ["Pebble·Sand: 나중 고려", "dev-accent"], ["Dust: 자유 반영", ""]], "수정 우선순위 명확화"));
  register("팔로업 (Follow-up)", "목적 외 개선은 별도 이슈로 빼고 현재 PR에 집중한다.", split("리뷰 중 발견", "현재 PR: 로그인", "팔로업: 버튼 색", "dev-accent", ""));
  register("Pn 규칙 (Pn Rule)", "P1(꼭 반영)부터 P5(사소한 의견)로 리뷰 강도를 표시한다.", stack("리뷰 Pn 규칙", [["P1·P2: 꼭 반영 (Request)", "dev-alert"], ["P3: 웬만하면 반영", "dev-accent"], ["P4·P5: 넘어가도 OK", ""]], "업무 P0~P4와 구분"));
  register("D-n 규칙 (D-n Label)", "D-0, D-3 라벨로 리뷰 마감 기한을 공유한다.", pair("D-0 라벨", "오늘 안 반영", "D-3 라벨", "일반 3일 기한", "dev-alert", "dev-accent", "리뷰 병목 방지"));
  register("허용·금지 행동 (Allowed / Disallowed Actions)", "수정 가능한 경로와 금지 명령을 명시한다.", group("허용 행동", "src/auth 수정", "npm test 실행", "금지 행동", ".env 수정", "DB 마이그레이션"));
  register("멈춤 조건 (Stop Condition)", "재시도 초과나 권한 오류 시 즉시 멈추고 보고한다.", gate("작업 진행", "3회 실패?", "계속 진행", "즉시 중단 후 보고", "dev-alert"));
  register("디나이 룰 (Deny Rule)", "프롬프트 대신 권한 설정으로 위험 명령을 원천 차단한다.", gate("명령 요청", "Deny Rule", "안전 명령만", "rm -rf·운영 DB 차단", "dev-alert"));
  register("가드레일 (Guardrail)", "환경, 권한, 검증, 복구 다층 장치로 사고를 막는다.", stack("가드레일 안전층", [["1. 환경 격리 (워크트리)", ""], ["2. 최소 권한·토큰 제한", "dev-accent"], ["3. CI·승인·롤백 복구", ""]], "지시보다 시스템 보장"));
  register("오토 모드 (Auto Mode)", "안전한 작업은 자동 실행하고 위험 작업은 승인 요청한다.", gate("에이전트 실행", "위험 분류?", "자동 승인", "배포·삭제는 사람 승인"));
  register("최소 권한 (Least Privilege)", "작업에 필요한 읽기·테스트 권한만 열고 쓰기·삭제는 차단한다.", group("허용 권한", "로그 읽기", "테스트 실행", "차단 권한", "운영 쓰기", "데이터 삭제"));

  // Chapter 8: 뜻이 갈리는 말 (11)
  register("블로커 (Blocker)", "일정 차단, 머지 차단 리뷰, 동기 I/O 세 뜻으로 갈린다.", tri("블로커 / 블로킹", "일정 차단", "머지 차단 리뷰", "동기 I/O"));
  register("디펜던시 (Dependency)", "선행 작업, 패키지 의존성, 모듈 결합 세 뜻으로 갈린다.", tri("디펜던시", "선행 작업", "패키지 의존", "모듈 결합"));
  register("스펙 (Spec) / 테크스펙", "기획 명세, 기술 설계 문서, API 명세로 뜻이 갈린다.", tri("스펙 (Spec)", "기획 명세", "테크스펙", "API 명세"));
  register("사이드 이펙트 (Side Effect)", "협업의 의도치 않은 부작용과 코드의 외부 상태 변경.", split("사이드 이펙트", "협업: 타 기능 영향", "코드: 외부 상태 변경", "dev-alert", "dev-accent"));
  register("시맨틱 버저닝 / 패치 (SemVer, Patch)", "버전 세 자리 규칙과 긴급 핫픽스·diff 패치의 구분.", tri("패치 (Patch)", "SemVer 패치", "긴급 핫픽스", "diff 패치파일"));
  register("컨텍스트 (Context) / 컨텍스트 윈도우", "리뷰 배경, ADR 사실, AI 입력 한도로 뜻이 갈린다.", tri("컨텍스트", "리뷰 배경", "ADR 사실", "AI 입력 한도"));
  register("맥락 / 결정 / 결과 (ADR 본문)", "ADR에서는 제약 사실, 능동태 합의, 트레이드오프를 뜻한다.", flow("맥락(사실)", "결정(~한다)", "결과(대가)", "회의록이 아닌 결정 기록"));
  register("훅 (Hook)", "Git 훅, AI 에이전트 훅, React 훅으로 대상이 갈린다.", tri("훅 (Hook)", "Git 훅", "AI 스톱 훅", "React 훅"));
  register("인터페이스 (Interface)", "공개 API 계약, 사용자 화면 UI, 언어 타입으로 갈린다.", tri("인터페이스", "공개 API", "화면 (UI)", "타입 선언"));
  register("환경 정보 (Environment)", "기기·브라우저, 스테이징·운영 서버, 격리 실행 환경.", tri("환경 (Env)", "OS·브라우저", "스테이징·운영", "컨테이너·격리"));
  register("마이그레이션 (Migration)", "DB 스키마 변경 실행과 시스템·데이터 이전으로 갈린다.", split("마이그레이션", "DB 스키마 변경", "시스템·데이터 이전", "dev-accent", ""));
})();
