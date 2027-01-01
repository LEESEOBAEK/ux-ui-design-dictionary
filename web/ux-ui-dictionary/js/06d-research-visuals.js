/* Research dictionary card diagrams. Drawn with the shared kit (06a), like the developer diagrams (06c). */
(function () {
  "use strict";

  var visuals = window.UXDictVisuals;
  if (!visuals || !visuals.diagramKit) return;

  var kit = visuals.diagramKit;
  var path = kit.path;
  var label = kit.label;
  var box = kit.box;
  var node = kit.node;
  var dot = kit.dot;
  var arrow = kit.arrow;
  var varrow = kit.varrow;
  var elbowArrow = kit.elbowArrow;
  var ring = kit.ring;
  var grid = kit.grid;
  var tradeoff = kit.tradeoff;
  var sourceMark = kit.sourceMark;

  function register(term, description, draw) {
    kit.register("research", term, description, draw, "research-diagram");
  }

  /* 1장 · 질문 세우기 */
  register("리서치 퀘스천 (Research Question)",
    "넓은 주제에서 질문 없이 바로 검색하면 단순 나열에 그치지만, 답할 질문 한 문장을 먼저 세우면 그 속의 개념이 검색어 후보가 된다.",
    function () {
      return node(10, 18, 66, "넓은 주제", "dev-dashed") +
        arrow(80, 32, 188, "dev-dashed") +
        label(134, 24, "질문 생략", "research-diagram-note") +
        node(192, 18, 78, "단순 나열", "dev-alert") +
        node(10, 72, 66, "넓은 주제") +
        arrow(80, 86, 94, "dev-accent") +
        node(98, 72, 84, "질문 한 문장", "dev-accent") +
        arrow(186, 86, 200, "dev-accent") +
        node(204, 72, 66, "검색 개념", "dev-accent") +
        label(140, 124, "질문 속 개념이 검색어 후보가 된다", "research-diagram-note");
    });

  register("주제 좁히기 (Narrowing a Topic)",
    "주제가 너무 넓으면 자료가 과다하고 기준을 여러 개 겹치면 근거가 부족하다. 측면, 장소, 시간 중 하나를 먼저 적용해 감당 가능한 크기로 맞춘다.",
    function () {
      return node(10, 16, 76, "너무 넓음", "dev-dashed") +
        label(48, 58, "자료 과다", "research-diagram-note") +
        node(102, 16, 76, "기준 하나", "dev-accent") +
        label(140, 58, "감당 가능", "research-diagram-note") +
        node(194, 16, 76, "기준 겹침", "dev-alert") +
        label(232, 58, "근거 부족", "research-diagram-note") +
        tradeoff(24, 98, 232, "넓은 범위", "좁은 범위", 0.5) +
        label(140, 128, "측면 · 장소 · 시간 중 하나부터 좁힌다", "research-diagram-note");
    });

  register("피코 (PICO)", "효과를 묻는 질문 하나를 대상, 중재, 비교, 결과 네 조각으로 나눈다.", function () {
    return node(90, 14, 100, "효과 질문") +
      path("M140 42v16 M40 58H240 M40 58v14 M108 58v14 M172 58v14 M240 58v14") +
      node(12, 72, 56, "대상", "dev-accent") +
      node(80, 72, 56, "중재", "dev-accent") +
      node(144, 72, 56, "비교", "dev-accent") +
      node(212, 72, 56, "결과", "dev-accent") +
      label(40, 122, "P", "research-diagram-key") +
      label(108, 122, "I", "research-diagram-key") +
      label(172, 122, "C", "research-diagram-key") +
      label(240, 122, "O", "research-diagram-key");
  });

  register("포함 기준 (Eligibility Criteria)",
    "조사 전에 포함 조건과 제외 조건을 담은 사전 기준표를 정해 두고, 자료가 조건을 충족하면 포함하고 미충족이면 제외한다.",
    function () {
      return node(10, 44, 54, "자료") +
        arrow(68, 58, 82) +
        box(86, 20, 82, 76, "dev-accent") +
        label(127, 40, "사전 기준표", "research-diagram-cell-head") +
        path("M94 49H160") +
        label(127, 66, "포함 조건", "research-diagram-cell") +
        label(127, 83, "제외 조건", "research-diagram-cell") +
        arrow(172, 36, 204, "dev-accent") +
        label(188, 28, "충족", "research-diagram-note") +
        node(208, 22, 62, "포함", "dev-accent") +
        arrow(172, 80, 204, "dev-alert") +
        label(188, 72, "미충족", "research-diagram-note") +
        node(208, 66, 62, "제외", "dev-alert") +
        label(140, 124, "조사 전에 기준을 정해 일관되게 선별", "research-diagram-note");
    });

  register("컨텍스트 (Context)",
    "역할, 독자, 정할 일, 형식 같은 배경 요소를 지시에 함께 담아야 판단에 쓸 수 있는 맞춤 결과를 얻는다.",
    function () {
      return box(8, 14, 146, 86, "dev-dashed") +
        label(81, 29, "배경 요소", "research-diagram-note") +
        box(16, 36, 62, 24, "dev-accent") +
        label(47, 52, "역할") +
        box(84, 36, 62, 24, "dev-accent") +
        label(115, 52, "독자") +
        box(16, 68, 62, 24, "dev-accent") +
        label(47, 84, "정할 일") +
        box(84, 68, 62, 24, "dev-accent") +
        label(115, 84, "형식") +
        arrow(158, 57, 184, "dev-accent") +
        node(188, 43, 82, "맞춤 결과", "dev-accent") +
        label(229, 86, "판단에 활용", "research-diagram-note") +
        label(140, 124, "배경이 빠지면 뻔한 일반론에 그친다", "research-diagram-note");
    });

  register("제약 조건 (Constraints)",
    "올린 자료만 쓰고 모호함은 표시하도록 허용 범위를 두고, 외부 출처 혼입, 인용 지어내기, 억지 분류를 금지 조건으로 차단한다.",
    function () {
      return label(62, 16, "허용 범위", "research-diagram-note") +
        label(205, 16, "금지 조건", "research-diagram-note") +
        box(10, 24, 104, 78, "dev-accent") +
        label(62, 55, "올린 자료만", "research-diagram-cell-head") +
        label(62, 77, "모호함 표시", "research-diagram-cell") +
        path("M128 24V102", "dev-alert") +
        box(142, 24, 126, 22, "dev-alert") +
        label(205, 39, "외부 출처") +
        box(142, 52, 126, 22, "dev-alert") +
        label(205, 67, "인용 지어내기") +
        box(142, 80, 126, 22, "dev-alert") +
        label(205, 95, "억지 분류") +
        label(140, 126, "하지 말 것을 먼저 못박아 왜곡을 막는다", "research-diagram-note");
    });

  register("명확화 질문 (Clarifying Question)",
    "지시가 모호할 때 AI가 먼저 되묻고 사용자 답변으로 범위를 확인한 뒤에 조사를 시작해 짐작을 막는다.",
    function () {
      return node(10, 18, 72, "모호한 지시", "dev-dashed") +
        arrow(86, 32, 102) +
        node(106, 18, 72, "AI 되묻기", "dev-accent") +
        varrow(142, 48, 70, "dev-accent") +
        label(186, 63, "범위 확인", "research-diagram-note") +
        node(106, 74, 72, "사용자 답변", "dev-accent") +
        arrow(182, 88, 198, "dev-accent") +
        node(202, 74, 68, "조사 시작", "dev-accent") +
        label(140, 126, "시작 전에 되물어 짐작을 막는다", "research-diagram-note");
    });

  /* 2장 · 출처 지도 그리기 */
  register("1차 자료·2차 자료 (Primary / Secondary Source)",
    "1차 자료와 2차 자료의 관계. 1차 자료인 원 논문과 원 자료를 요약하고 해석해 2차 자료가 만들어지며, 근거 확인은 2차 자료에서 1차 자료로 역추적한다.",
    function () {
      return node(14, 20, 96, "1차 자료", "dev-accent") +
        arrow(114, 34, 166) +
        label(140, 24, "요약 · 해석", "research-diagram-note") +
        node(170, 20, 96, "2차 자료") +
        label(62, 65, "원 논문 · 원 자료", "research-diagram-note") +
        label(218, 65, "해설 기사 · 리뷰", "research-diagram-note") +
        path("M218 75V100H62", "dev-accent") +
        varrow(62, 100, 75, "dev-accent") +
        label(140, 120, "근거 확인은 1차 자료로 역추적");
    });

  register("그레이 리터러처 (Grey Literature)",
    "정식 출판된 학술지 논문만 보면 편향 위험이 있고, 정부 보고서·학위논문·학회 발표 자료 같은 그레이 리터러처를 함께 찾아야 출판 편향을 줄인다.",
    function () {
      return box(10, 10, 114, 86) +
        label(67, 27, "정식 출판") +
        node(22, 36, 90, "학술지 논문") +
        label(67, 82, "단독 시 편향 위험", "research-diagram-note") +
        label(140, 56, "+", "research-diagram-op") +
        box(156, 10, 114, 86, "dev-accent") +
        label(213, 27, "그레이 리터러처") +
        label(213, 48, "정부 보고서", "research-diagram-note") +
        label(213, 64, "학위논문", "research-diagram-note") +
        label(213, 80, "학회 발표 자료", "research-diagram-note") +
        path("M67 96v10H213V96", "dev-accent") +
        varrow(140, 106, 118, "dev-accent") +
        label(140, 133, "함께 찾아 출판 편향 줄이기");
    });

  register("메타데이터 (Metadata)",
    "데이터를 받기 전에 메타데이터에서 기관, 갱신일, 주기, 단위, 지역, 결측을 먼저 확인해 기준이 맞으면 받고 단위가 안 맞으면 보류한다.",
    function () {
      return node(10, 48, 72, "데이터 후보") +
        arrow(84, 62, 102) +
        box(104, 18, 86, 88, "dev-accent") +
        label(147, 36, "메타데이터") +
        path("M114 43H180", "dev-accent") +
        label(147, 59, "기관 · 갱신일", "research-diagram-note") +
        label(147, 76, "주기 · 단위", "research-diagram-note") +
        label(147, 93, "지역 · 결측", "research-diagram-note") +
        arrow(190, 36, 210, "dev-accent") +
        node(212, 22, 60, "받기", "dev-accent") +
        label(242, 62, "기준 일치", "research-diagram-note") +
        arrow(190, 88, 210, "dev-alert") +
        node(212, 74, 60, "보류", "dev-alert") +
        label(242, 114, "단위 불일치", "research-diagram-note") +
        label(140, 132, "받기 전에 설명부터 확인", "research-diagram-note");
    });

  register("권위 있는 출처 우선 (Authoritative Sources)",
    "출처 우선순위. 학술지·정부 발표·공시를 1순위로, 산업 보고서·기업 보고서를 2순위로 두고 홍보물·블로그·의견 글은 후순위로 둔다.",
    function () {
      return label(24, 24, "먼저", "research-diagram-op") +
        varrow(24, 32, 108) +
        label(24, 122, "나중", "research-diagram-note") +
        box(48, 12, 222, 32, "dev-accent") +
        label(76, 32, "1순위", "research-diagram-op") +
        label(182, 32, "학술지 · 정부 발표 · 공시") +
        box(48, 52, 222, 32) +
        label(76, 72, "2순위", "research-diagram-note") +
        label(182, 72, "산업 보고서 · 기업 보고서") +
        box(48, 92, 222, 32, "dev-alert dev-dashed") +
        label(76, 112, "후순위", "research-diagram-note") +
        label(182, 112, "홍보물 · 블로그 · 의견 글");
    });

  register("공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database)",
    "숫자 종류별 출처 구분. 시장 규모와 성장률은 공식 통계, 산업 추정치는 상업 DB, 점유율과 재무는 기업 보고서에서 찾고 출처 유형과 조사 방식을 표시한다.",
    function () {
      return grid(8, 12, [74, 94, 96], 26, [
          ["출처 유형", "주로 찾는 숫자", "대표 출처"],
          ["공식 통계", "규모 · 성장률", "정부 · 국제기구"],
          ["상업 DB", "산업 추정치", "유료 시장 DB"],
          ["기업 보고서", "점유율 · 재무", "연간 보고서"]
        ], true) +
        label(140, 132, "수치마다 출처 유형과 조사 방식 표시", "research-diagram-note");
    });

  register("1차 조사·2차 조사 (Primary / Secondary Research)",
    "조사 질문을 기존 자료로 답하는 2차 조사와 설문·인터뷰·관찰로 직접 수집하는 1차 조사로 나눈다.",
    function () {
      return node(90, 8, 100, "조사 질문") +
        path("M140 36v14 M72 50H208") +
        varrow(72, 50, 64) +
        varrow(208, 50, 64, "dev-accent") +
        box(12, 66, 120, 62) +
        label(72, 85, "2차 조사") +
        label(72, 104, "기존 자료로 답함", "research-diagram-note") +
        label(72, 120, "통계 · 보고서 · 논문", "research-diagram-note") +
        box(148, 66, 120, 62, "dev-accent") +
        label(208, 85, "1차 조사") +
        label(208, 104, "직접 물어 수집", "research-diagram-note") +
        label(208, 120, "설문 · 인터뷰 · 관찰", "research-diagram-note");
    });

  register("리스·케이씨아이 (RISS / KCI)",
    "국내 논문 탐색 흐름. RISS에서 학위논문으로 국내 연구와 부록의 설문 문항·절차를 먼저 훑고, KCI에서 심사를 거친 학술지 논문과 인용 관계를 선별한다.",
    function () {
      return box(10, 16, 114, 96) +
        label(67, 34, "RISS", "research-diagram-op") +
        label(67, 50, "통합 · 학위논문") +
        path("M22 58H112") +
        label(67, 74, "국내 연구 훑기", "research-diagram-note") +
        label(67, 90, "설문 문항 · 절차", "research-diagram-note") +
        label(67, 105, "부록 참고", "research-diagram-note") +
        arrow(128, 64, 152, "dev-accent") +
        box(156, 16, 114, 96, "dev-accent") +
        label(213, 34, "KCI", "research-diagram-op") +
        label(213, 50, "심사 학술지") +
        path("M168 58H258", "dev-accent") +
        label(213, 74, "근거 논문 선별", "research-diagram-note") +
        label(213, 90, "등재 구분 확인", "research-diagram-note") +
        label(213, 105, "인용 관계 추적", "research-diagram-note") +
        label(140, 131, "RISS로 먼저 훑고 KCI에서 근거 선별", "research-diagram-note");
    });

  /* 3장 · 찾기 */
  register("논문 용어로 바꾸기",
    "검색어 전환 비교. 일상어로 바로 검색하면 결과 0건이 나오고, 관련 논문의 주제어 칸에서 학술 용어를 가져와 다시 검색한다.",
    function () {
      return label(140, 16, "검색어 전환", "research-diagram-note") +
        node(8, 26, 76, "일상어") +
        arrow(88, 40, 100) +
        node(104, 26, 76, "바로 검색") +
        arrow(184, 40, 196, "dev-alert") +
        node(200, 26, 72, "결과 0건", "dev-alert") +
        path("M16 67H264", "dev-dashed") +
        node(8, 80, 76, "주제어 칸") +
        arrow(88, 94, 100, "dev-accent") +
        node(104, 80, 76, "학술 용어", "dev-accent") +
        arrow(184, 94, 196, "dev-accent") +
        node(200, 80, 72, "다시 검색", "dev-accent") +
        label(140, 127, "관련 논문 한 편에서 주제어를 가져옴", "research-diagram-note");
    });

  register("검색식 (Search String)",
    "검색식 구조(예시 · 구성 예문). electronic, internet, web은 OR로 묶고 vote와 voting도 OR로 묶는다. 두 묶음은 AND로 이어 양쪽에서 하나 이상 일치해야 한다.",
    function () {
      return box(8, 6, 112, 94) + box(160, 6, 112, 94) +
        label(64, 23, "온라인 방식") + label(216, 23, "투표") +
        label(64, 40, "electronic", "research-diagram-term") +
        label(64, 53, "OR", "research-diagram-op") +
        label(64, 66, "internet", "research-diagram-term") +
        label(64, 79, "OR", "research-diagram-op") +
        label(64, 92, "web", "research-diagram-term") +
        label(216, 46, "vote", "research-diagram-term") +
        label(216, 59, "OR", "research-diagram-op") +
        label(216, 72, "voting", "research-diagram-term") +
        path("M120 53h4 M156 53h4", "dev-accent") +
        box(124, 41, 32, 24, "dev-accent") +
        label(140, 57, "AND", "research-diagram-op") +
        label(140, 118, "각 묶음에서 하나 이상 일치", "research-diagram-note") +
        sourceMark("구성 예문");
    });

  register("메시 (MeSH)",
    "표준 주제어와 자유어 결합 흐름. MeSH 주제어와 자유어·동의어를 OR로 묶어 통합 검색하고, 절단 기호로 어미 변화까지 포함한다.",
    function () {
      return label(140, 16, "표준 주제어와 자유어 결합", "research-diagram-note") +
        node(10, 26, 96, "MeSH 주제어", "dev-accent") +
        node(10, 78, 96, "자유어·동의어") +
        path("M106 40H116V92H106 M116 66H124", "dev-accent") +
        box(124, 54, 32, 24, "dev-accent") +
        label(140, 70, "OR", "research-diagram-op") +
        arrow(158, 66, 178, "dev-accent") +
        node(182, 52, 88, "통합 검색", "dev-accent") +
        label(226, 97, "표현 누락 방지", "research-diagram-note") +
        label(140, 128, "절단 기호로 어미 변화까지 포함", "research-diagram-note");
    });

  register("민감도·정밀도 (Sensitivity / Precision)",
    "민감도와 정밀도의 맞바뀜. 검색은 민감도 우선으로 OR를 써 넓게 잡고 뒤에서 거르며, 정밀도 우선으로 AND를 좁히면 누락 위험이 커진다.",
    function () {
      return label(140, 18, "넓게 잡기와 좁게 잡기의 맞바뀜", "research-diagram-note") +
        tradeoff(24, 52, 232, "민감도 우선", "정밀도 우선", 0.25) +
        node(14, 74, 114, "넓게 검색 · OR", "dev-accent") +
        node(152, 74, 114, "좁게 검색 · AND") +
        label(71, 118, "누락 줄이고 뒤에서 거름", "research-diagram-note") +
        label(209, 118, "잡음 적지만 누락 위험", "research-diagram-note");
    });

  register("인용 추적 (Citation Chasing)",
    "씨앗 논문 기준 양방향 추적. 뒤로 추적으로 참고문헌을, 앞으로 추적으로 인용한 글을 찾으며 DB 검색 보조로 쓰고 새 논문이 안 나오면 중단한다.",
    function () {
      return label(140, 18, "DB 검색 보조로 양방향 추적", "research-diagram-note") +
        label(43, 36, "뒤로 추적", "research-diagram-note") +
        label(237, 36, "앞으로 추적", "research-diagram-note") +
        node(8, 46, 70, "참고문헌") +
        arrow(100, 60, 82) +
        node(104, 46, 72, "씨앗 논문", "dev-accent") +
        arrow(180, 60, 198) +
        node(202, 46, 70, "인용한 글") +
        label(43, 90, "과거 연구", "research-diagram-note") +
        label(237, 90, "후속 연구", "research-diagram-note") +
        label(140, 114, "앞으로 추적은 인용 색인 2곳 이상", "research-diagram-note") +
        label(140, 130, "새 논문이 안 나오면 중단", "research-diagram-note");
    });

  register("근거 수집과 보고서 분리",
    "2단계 분리 흐름. 1단계에서 목록 저장과 원문 저장을 마치고 인사이트를 축적한 뒤에만 2단계 보고서 작성으로 넘어간다.",
    function () {
      return box(8, 18, 156, 92) +
        label(86, 33, "1단계 · 수집 완료", "research-diagram-note") +
        node(16, 42, 64, "목록 저장") +
        arrow(81, 56, 91) +
        node(92, 42, 64, "원문 저장") +
        label(86, 95, "인사이트 계속 축적", "research-diagram-note") +
        arrow(168, 64, 186, "dev-accent") +
        label(231, 33, "2단계 · 작성", "research-diagram-note") +
        node(190, 50, 82, "보고서 작성", "dev-accent") +
        label(231, 95, "저장 파일 인용", "research-diagram-note") +
        label(140, 128, "모든 출처를 저장한 뒤에만 보고서 작성", "research-diagram-note");
    });

  register("구체적 추가 검색 지시",
    "추가 검색 지시 비교. 모호하게 더 찾아보라고 하면 중복과 얕은 결과가 반복되고, 몇 개·어디서·무엇을 셀 수 있게 지정해야 추가 수집이 된다.",
    function () {
      return node(12, 16, 84, "더 찾아봐", "dev-alert") +
        arrow(100, 30, 124, "dev-alert") +
        node(128, 16, 140, "중복 · 얕은 결과", "dev-alert") +
        path("M16 56H264", "dev-dashed") +
        node(12, 68, 76, "몇 개", "dev-accent") +
        label(95, 86, "+", "research-diagram-op") +
        node(102, 68, 76, "어디서", "dev-accent") +
        label(185, 86, "+", "research-diagram-op") +
        node(192, 68, 76, "무엇을", "dev-accent") +
        label(50, 112, "수량 지정", "research-diagram-note") +
        label(140, 112, "미수집 도메인", "research-diagram-note") +
        label(230, 112, "추가 대상", "research-diagram-note") +
        label(140, 132, "셀 수 있는 조건으로 추가 수집", "research-diagram-note");
    });

  register("최신 정보 기간 지정",
    "최신 정보 검색 비교(예시 · 사례). 최신 정보라고만 하면 1주·1달·1년이 혼재하고, 오늘에서 어제, 1주일 전 순서로 기간을 지정해 검색한다.",
    function () {
      return node(12, 12, 82, "최신 정보", "dev-alert") +
        arrow(98, 26, 122, "dev-alert") +
        node(126, 12, 142, "1주·1달·1년 혼재", "dev-alert") +
        path("M16 51H264", "dev-dashed") +
        node(12, 62, 64, "오늘", "dev-accent") +
        arrow(80, 76, 98, "dev-accent") +
        node(102, 62, 64, "어제", "dev-accent") +
        arrow(170, 76, 188, "dev-accent") +
        node(192, 62, 76, "1주일 전", "dev-accent") +
        label(140, 110, "날짜 순서로 실시간 검색 · 날짜 표기", "research-diagram-note") +
        sourceMark("사례");
    });

  /* 4장 · 거르기 */
  register("스크리닝 (Screening)",
    "두 단계 선별 흐름. 검색 결과를 제목·초록으로 먼저 거르고, 통과한 글만 원문 선별로 다시 확인해 포함과 제외로 나눈다.",
    function () {
      return label(140, 18, "포함 기준 적용", "research-diagram-note") +
        node(8, 32, 42, "검색") +
        arrow(52, 46, 64) +
        node(66, 32, 66, "제목·초록") +
        arrow(134, 46, 146) +
        node(148, 32, 66, "원문 선별") +
        arrow(216, 46, 228) +
        node(230, 32, 42, "포함", "dev-accent") +
        varrow(99, 60, 90, "dev-alert") +
        varrow(181, 60, 90, "dev-alert") +
        node(84, 94, 112, "제외", "dev-alert") +
        label(140, 136, "제목·초록 통과분만 원문 확인", "research-diagram-note");
    });

  register("중복 제거 (Deduplication)",
    "선별 전 중복 제거 흐름. 여러 검색 결과를 합친 뒤 같은 문서의 중복을 제거하고 건수를 기록하며, 합산 건수에서 제거 건수를 뺀 값이 선별 건수와 맞아야 한다.",
    function () {
      return label(140, 22, "선별 전 제거", "research-diagram-note") +
        node(8, 16, 62, "검색 A") +
        node(8, 56, 62, "검색 B") +
        path("M70 30H84V70H70") +
        arrow(84, 50, 102) +
        node(104, 36, 72, "중복 제거") +
        arrow(178, 50, 198) +
        node(200, 36, 72, "선별", "dev-accent") +
        varrow(140, 64, 88, "dev-alert") +
        node(92, 92, 96, "중복 건수 기록", "dev-alert") +
        label(140, 136, "합산 건수 - 제거 건수 = 선별 건수", "research-diagram-note");
    });

  register("제외 사유 (Reason for Exclusion)",
    "원문 선별 결과 분기. 포함과 제외로 나누고, 제외한 글마다 대표 사유 하나씩을 붙여 사유별 건수를 센다. 원문을 확보하지 못한 글은 제외와 따로 집계한다.",
    function () {
      return node(8, 48, 66, "원문 선별") +
        path("M74 62H88") +
        elbowArrow(88, 62, 106, 26, "vh", "dev-accent") +
        node(108, 12, 56, "포함", "dev-accent") +
        arrow(88, 62, 106, "dev-alert") +
        node(108, 48, 56, "제외", "dev-alert") +
        arrow(166, 62, 182, "dev-alert") +
        label(228, 36, "글당 대표 1개", "research-diagram-note") +
        node(184, 48, 88, "사유별 건수", "dev-alert") +
        elbowArrow(88, 62, 106, 102, "vh", "dev-dashed") +
        node(108, 88, 76, "원문 미확보", "dev-dashed") +
        label(228, 106, "따로 집계", "research-diagram-note") +
        label(140, 134, "뺀 글마다 대표 사유 하나씩 기록", "research-diagram-note");
    });

  register("프리즈마 (PRISMA)",
    "선별 흐름. 검색으로 찾은 기록을 선별하고, 제외한 기록은 사유를 남기며, 남은 연구를 포함한다.",
    function () {
      return label(140, 18, "선별 흐름", "research-diagram-note") +
        node(12, 34, 64, "검색") +
        arrow(80, 48, 104) +
        node(108, 34, 64, "선별") +
        arrow(176, 48, 200) +
        node(204, 34, 64, "포함", "dev-accent") +
        varrow(140, 62, 88, "dev-alert") +
        node(92, 92, 96, "제외 · 사유 기록", "dev-alert") +
        label(44, 80, "건수 기록", "research-diagram-note") +
        label(236, 80, "건수 기록", "research-diagram-note");
    });

  register("등재 구분",
    "학술지 단계 필터와 개별 논문 검토의 분리. KCI 등재 구분은 학술지 평가 단계로 검색 양을 먼저 줄이는 필터이며, 남은 논문 한 편의 방법과 주장 신뢰도는 따로 검토한다.",
    function () {
      return box(10, 16, 114, 92) +
        label(67, 34, "학술지 평가 단계", "research-diagram-note") +
        node(22, 46, 90, "KCI 등재 필터", "dev-accent") +
        label(67, 94, "먼저 양 줄이기", "research-diagram-note") +
        arrow(128, 60, 152) +
        box(156, 16, 114, 92, "dev-dashed") +
        label(213, 34, "남은 논문 한 편", "research-diagram-note") +
        node(168, 46, 90, "방법·주장 확인") +
        label(213, 94, "신뢰도는 따로 검토", "research-diagram-note") +
        label(140, 130, "학술지 표시일 뿐 논문 품질 점수가 아님", "research-diagram-note");
    });

  register("같은 기준으로 선별",
    "동일 포함 기준 적용 구조. DB 검색 글, 인용 추적 글, 유명 저자 글 모두 출처나 평판 예외 없이 같은 포함 기준을 거쳐 포함과 제외로 나뉜다.",
    function () {
      return node(8, 12, 76, "DB 검색 글") +
        node(8, 52, 76, "인용 추적 글") +
        node(8, 92, 76, "유명 저자 글") +
        path("M84 26H98V106H84 M84 66H98") +
        arrow(98, 66, 114, "dev-accent") +
        box(116, 44, 72, 44, "dev-accent") +
        label(152, 62, "같은") +
        label(152, 77, "포함 기준") +
        path("M188 66H204") +
        elbowArrow(204, 66, 220, 42, "vh", "dev-accent") +
        node(222, 28, 50, "포함", "dev-accent") +
        elbowArrow(204, 66, 220, 90, "vh", "dev-alert") +
        node(222, 76, 50, "제외", "dev-alert") +
        label(140, 136, "출처·평판 예외 없이 같은 기준 적용", "research-diagram-note");
    });

  /* 5장 · 믿을 만한지 따지기 */
  register("시프트 (SIFT)",
    "시프트 네 동작. 원 페이지에서 멈춘 뒤, 페이지 밖에서 출처 조사, 더 나은 보도 찾기, 주장 원출처 추적을 순서대로 진행한다.",
    function () {
      return box(8, 24, 72, 96) +
        label(44, 42, "원 페이지", "research-diagram-note") +
        node(16, 54, 56, "멈추기") +
        label(44, 102, "S", "research-diagram-key") +
        arrow(82, 68, 98, "dev-accent") +
        box(100, 10, 172, 124, "dev-dashed") +
        label(186, 24, "페이지 밖 3동작", "research-diagram-note") +
        box(112, 32, 148, 24, "dev-accent") +
        label(186, 48, "I · 출처 조사") +
        varrow(186, 57, 66, "dev-accent") +
        box(112, 68, 148, 24, "dev-accent") +
        label(186, 84, "F · 더 나은 보도") +
        varrow(186, 93, 102, "dev-accent") +
        box(112, 104, 148, 24, "dev-accent") +
        label(186, 120, "T · 원출처 추적");
    });

  register("래터럴 리딩 (Lateral Reading)",
    "버티컬 리딩과 래터럴 리딩 비교. 한 페이지 안에서 위아래로만 판단하지 않고, 원 사이트를 떠나 새 탭으로 외부 평판, 다른 보도, 단체 정보를 먼저 확인한다.",
    function () {
      return label(55, 20, "버티컬 리딩", "research-diagram-note") +
        box(16, 28, 78, 86, "dev-alert") +
        label(55, 46, "원 사이트") +
        varrow(55, 54, 98, "dev-alert") +
        label(55, 130, "안에서만 판단", "research-diagram-note") +
        path("M106 16V132", "dev-dashed") +
        label(194, 20, "래터럴 리딩") +
        node(116, 53, 56, "원 사이트") +
        path("M172 67H184", "dev-accent") +
        elbowArrow(184, 67, 198, 39, "vh", "dev-accent") +
        arrow(184, 67, 198, "dev-accent") +
        elbowArrow(184, 67, 198, 95, "vh", "dev-accent") +
        box(200, 28, 72, 22, "dev-accent") +
        label(236, 43, "외부 평판") +
        box(200, 56, 72, 22, "dev-accent") +
        label(236, 71, "다른 보도") +
        box(200, 84, 72, 22, "dev-accent") +
        label(236, 99, "단체 정보") +
        label(194, 130, "새 탭으로 바깥 확인", "research-diagram-note");
    });

  register("크랩 테스트 (CRAAP Test)",
    "크랩 테스트 구조. 자료 한 편을 최신성, 관련성, 권위, 정확성, 목적 다섯 항목으로 짚으며 통과·탈락 관문으로 쓰지 않는다.",
    function () {
      return node(98, 10, 84, "자료 한 편") +
        path("M140 38v12 M32 50H248 M32 50v10 M86 50v10 M140 50v10 M194 50v10 M248 50v10") +
        node(8, 60, 48, "최신성", "dev-accent") +
        node(62, 60, 48, "관련성", "dev-accent") +
        node(116, 60, 48, "권위", "dev-accent") +
        node(170, 60, 48, "정확성", "dev-accent") +
        node(224, 60, 48, "목적", "dev-accent") +
        label(32, 104, "C", "research-diagram-key") +
        label(86, 104, "R", "research-diagram-key") +
        label(140, 104, "A", "research-diagram-key") +
        label(194, 104, "A", "research-diagram-key") +
        label(248, 104, "P", "research-diagram-key") +
        label(140, 126, "점수·통과 관문 아닌 항목 점검", "research-diagram-note");
    });

  register("재인용 (Secondary Citation)",
    "재인용과 원전 직접 확인 비교. 원전 A가 B 논문을 거쳐 내 글로 옮겨지면 오역·왜곡 위험이 커지므로, 원전 A를 직접 열람해 확인한다.",
    function () {
      return label(140, 20, "재인용 · 오역·왜곡 전파", "research-diagram-note") +
        node(10, 36, 64, "원전 A", "dev-accent") +
        arrow(76, 50, 106, "dev-alert") +
        node(108, 36, 64, "B 논문") +
        arrow(174, 50, 204, "dev-alert") +
        node(206, 36, 64, "내 글") +
        path("M42 64V102H238", "dev-accent") +
        varrow(238, 102, 66, "dev-accent") +
        label(140, 124, "원전 A 직접 열람 · 확인", "research-diagram-note");
    });

  register("할루시네이션 (Hallucination)",
    "할루시네이션 판별 분기. 겉으로 유창한 AI 출력을 출처와 대조해 일치하면 사실로 채택하고, 근거가 없으면 확인 못 함으로 보류한다.",
    function () {
      return node(8, 54, 62, "AI 출력") +
        label(39, 98, "겉은 유창함", "research-diagram-note") +
        arrow(72, 68, 92) +
        node(94, 54, 64, "출처 대조") +
        path("M158 68H170") +
        elbowArrow(170, 68, 188, 36, "vh", "dev-accent") +
        node(190, 22, 82, "출처 일치", "dev-accent") +
        label(231, 16, "사실로 채택", "research-diagram-note") +
        elbowArrow(170, 68, 188, 100, "vh", "dev-alert") +
        node(190, 86, 82, "확인 못 함", "dev-alert") +
        label(231, 130, "근거 없음 · 환각", "research-diagram-note");
    });

  register("가짜 인용 점검 (Fake Citation Check)",
    "가짜 인용 3단계 점검. 인용이 조회되는지, 이름 댄 그 문헌이 맞는지, 인용 문장이 원문에 있는지 나눠 확인하고 하나라도 실패하면 가짜 인용으로 의심한다.",
    function () {
      return label(140, 18, "세 가지를 모두 통과해야 유효", "research-diagram-note") +
        node(8, 30, 74, "1. 조회됨", "dev-accent") +
        arrow(84, 44, 100, "dev-accent") +
        node(102, 30, 76, "2. 그 문헌", "dev-accent") +
        arrow(180, 44, 196, "dev-accent") +
        node(198, 30, 74, "3. 문장 있음", "dev-accent") +
        path("M45 58v22 M140 58v22 M235 58v22 M45 80H235", "dev-alert") +
        varrow(140, 80, 96, "dev-alert") +
        node(90, 98, 100, "가짜 인용 의심", "dev-alert");
    });

  register("철회 논문 (Retracted Paper)",
    "철회 논문 처리 분기. 논문이 공식 철회된 뒤에도 확인 없이 쓰면 인용이 계속 누적되므로, 철회 여부를 조회해 목록에서 제외한다.",
    function () {
      return node(8, 54, 58, "논문 발표") +
        arrow(68, 68, 82) +
        node(84, 54, 58, "공식 철회", "dev-alert") +
        path("M142 68H156") +
        elbowArrow(156, 68, 172, 38, "vh", "dev-alert") +
        elbowArrow(156, 68, 172, 98, "vh", "dev-accent") +
        label(223, 18, "미확인 · 위험", "research-diagram-note") +
        node(174, 24, 98, "인용 계속 누적", "dev-alert") +
        node(174, 84, 98, "목록에서 제외", "dev-accent") +
        label(223, 128, "철회 조회 후 처리", "research-diagram-note");
    });

  register("팩트체크 6단계",
    "팩트체크 6단계 순서. 아이템 찾기, 가능 여부 판단, 선행 확인, 진술문 작성, 자료 조사, 결과 작성 순으로 주장 하나를 검증한다.",
    function () {
      return label(140, 16, "주장 하나를 검증하는 6단계", "research-diagram-note") +
        node(6, 26, 82, "1. 아이템 찾기") +
        arrow(89, 40, 98) +
        node(99, 26, 82, "2. 가능 여부") +
        arrow(182, 40, 191) +
        node(192, 26, 82, "3. 선행 확인") +
        varrow(233, 56, 86, "dev-accent") +
        node(192, 88, 82, "4. 진술문 작성") +
        arrow(191, 102, 182) +
        node(99, 88, 82, "5. 자료 조사") +
        arrow(98, 102, 89) +
        node(6, 88, 82, "6. 결과 작성", "dev-accent") +
        label(140, 134, "바로 판정하지 않고 순서대로 검증", "research-diagram-note");
    });

  register("교차 검증",
    "교차 검증 구조. 다른 기관, 공식 통계, 1차 원자료 등 여러 출처의 근거를 대조해 일치하면 신뢰를 높이고, 불일치하면 각 근거를 나란히 적는다.",
    function () {
      return node(10, 14, 86, "다른 기관") +
        node(10, 56, 86, "공식 통계") +
        node(10, 98, 86, "1차 원자료") +
        path("M96 28H110V112H96 M96 70H110", "dev-accent") +
        arrow(110, 70, 128, "dev-accent") +
        node(130, 56, 68, "근거 대조", "dev-accent") +
        label(164, 102, "같은 주장·숫자", "research-diagram-note") +
        path("M198 70H208") +
        elbowArrow(208, 70, 220, 42, "vh", "dev-accent") +
        label(247, 20, "신뢰 높음", "research-diagram-note") +
        node(222, 28, 50, "일치", "dev-accent") +
        elbowArrow(208, 70, 220, 98, "vh", "dev-alert") +
        node(222, 84, 50, "불일치", "dev-alert") +
        label(247, 128, "근거 병기", "research-diagram-note");
    });

  register("제작 이력 (Content Credentials / C2PA)",
    "받은 파일에 제작 이력이 있는지 본다. 있으면 누가 서명했고 어떤 도구로 만들고 고쳤는지 읽는다. 없으면 가짜로 단정하지 않고 알 수 없음으로 두고 처음 올라온 곳을 찾는다.",
    function () {
      return node(8, 54, 58, "받은 파일") +
        arrow(68, 68, 84) +
        node(86, 54, 70, "이력 확인", "dev-accent") +
        path("M156 68H168") +
        elbowArrow(168, 68, 186, 38, "vh", "dev-accent") +
        label(229, 18, "이력 있음", "research-diagram-note") +
        node(188, 24, 82, "서명 · 도구", "dev-accent") +
        elbowArrow(168, 68, 186, 98, "vh", "dev-dashed") +
        node(188, 84, 82, "알 수 없음", "dev-dashed") +
        label(229, 128, "처음 올라온 곳 찾기", "research-diagram-note");
    });

  /* 6장 · 뽑고 다듬기 */
  register("추출표 (Data Extraction Form)",
    "여러 문헌에서 ID, 대상, 결과, 근거를 같은 항목과 기준으로 추출표에 기록하고 시범 적용으로 애매한 칸을 수정한다.",
    function () {
      return label(140, 16, "같은 항목 · 같은 기준으로 기록", "research-diagram-note") +
        node(10, 56, 56, "문헌 A") +
        node(10, 90, 56, "문헌 B") +
        arrow(69, 70, 90, "dev-accent") +
        arrow(69, 102, 90, "dev-accent") +
        grid(94, 26, [36, 44, 48, 48], 30, [
          ["ID", "대상", "결과", "근거"],
          ["A", "기준", "값", "쪽"],
          ["B", "기준", "값", "쪽"]
        ]) +
        label(182, 134, "시범 적용으로 애매한 칸 수정", "research-diagram-note");
    });

  register("값 출처 표시 (Derived Value Flag)",
    "추출표의 결과값 옆에 값 출처와 근거 열을 두어 원문 보고값과 계산값, 대체값을 구별해 기록한다.",
    function () {
      return label(140, 16, "결과 열 옆에 출처 표시 열을 둔다", "research-diagram-note") +
        grid(14, 24, [66, 86, 100], 24, [
          ["결과값", "값 출처", "근거"],
          ["원문값", "원문 보고", "표 · 본문 쪽"],
          ["계산값", "계산", "입력값 · 식"],
          ["대체값", "대체", "대체 규칙"]
        ]) +
        path("M80 48H166V120H80Z", "dev-accent") +
        label(140, 135, "원문 보고와 계산 · 대체를 섞지 않는다", "research-diagram-note");
    });

  register("독립 이중 추출 (Duplicate Extraction)",
    "같은 원자료에서 두 검토자가 서로의 답을 보지 않고 독립적으로 추출한 뒤 대조하고 합의하며, 불일치는 사전 해결 규칙으로 판정한다.",
    function () {
      return node(8, 56, 56, "원자료") +
        elbowArrow(36, 56, 86, 30, "vh") +
        elbowArrow(36, 84, 86, 110, "vh") +
        node(90, 16, 68, "검토자 A") +
        node(90, 96, 68, "검토자 B") +
        label(124, 63, "독립 · 비공개", "research-diagram-note") +
        path("M86 72H162", "dev-dashed") +
        elbowArrow(158, 30, 228, 54, "hv") +
        elbowArrow(158, 110, 228, 86, "hv") +
        node(184, 56, 88, "대조 · 합의", "dev-accent") +
        label(228, 132, "불일치 해결 규칙", "research-diagram-note");
    });

  register("타이디 데이터 (Tidy Data)",
    "주차가 열로 흩어진 넓은 표를 변수마다 열 하나, 관측마다 행 하나, 관측 단위마다 표 하나를 두는 타이디 표로 바꾼다.",
    function () {
      return label(64, 16, "넓은 표", "research-diagram-note") +
        label(210, 16, "타이디 표", "research-diagram-note") +
        grid(8, 22, [28, 42, 42], 24, [
          ["ID", "주차 A", "주차 B"],
          ["A", "값", "값"],
          ["B", "값", "값"]
        ], false) +
        arrow(124, 58, 144, "dev-accent") +
        grid(148, 22, [30, 46, 48], 20, [
          ["ID", "주차", "측정값"],
          ["A", "주차 A", "값"],
          ["A", "주차 B", "값"],
          ["B", "주차 A", "값"],
          ["B", "주차 B", "값"]
        ]) +
        label(64, 110, "주차가 열로 흩어짐", "research-diagram-note") +
        label(140, 136, "열=변수 · 행=관측 · 표=단위", "research-diagram-note");
    });

  register("패싯 (Facet)",
    "패싯 집계 구조(예시 · 구성 예문). 원본을 바꾸지 않고 회사명 열의 값을 고유값별로 모아 Acme 42건, ACME 5건, Acme Inc. 2건처럼 건수를 확인한다.",
    function () {
      return label(140, 15, "원본 변경 없이 고유값 · 건수 확인", "research-diagram-note") +
        grid(8, 24, [78], 19, [
          ["회사명 열"],
          ["Acme"],
          ["ACME"],
          ["Acme"],
          ["Acme Inc."]
        ], false) +
        arrow(90, 70, 122, "dev-accent") +
        grid(126, 24, [96, 48], 23, [
          ["고유값", "건수"],
          ["Acme", "42"],
          ["ACME", "5"],
          ["Acme Inc.", "2"]
        ]) +
        sourceMark("구성 예문");
    });

  register("표기 통일 (Normalization)",
    "표기 통일 구조(예시 · 구성 예문). 확인된 동의 표기인 USA, U.S.A., United States를 대표값 United States로 맞추고 원래 표기를 대응표에 기록한다.",
    function () {
      return label(140, 15, "확인된 동의 표기만 대표값으로 통일", "research-diagram-note") +
        box(8, 24, 104, 24) + label(60, 40, "USA", "research-diagram-term") +
        box(8, 56, 104, 24) + label(60, 72, "U.S.A.", "research-diagram-term") +
        box(8, 88, 104, 24) + label(60, 104, "United States", "research-diagram-term") +
        path("M112 36H130V100H112 M112 68H130") +
        arrow(130, 68, 154, "dev-accent") +
        label(215, 42, "대표값", "research-diagram-note") +
        box(158, 50, 114, 36, "dev-accent") +
        label(215, 72, "United States", "research-diagram-term") +
        label(215, 104, "대응표에 원표기 기록", "research-diagram-note") +
        sourceMark("구성 예문");
    });

  register("결측치 (Missing Value)",
    "결측치 구분(예시 · 구성 예문). 한 열에 섞인 빈칸, N/A, 0을 원문에서 확인해 미확인 결측(NA), 해당 없음, 실제 관측값 0으로 나누어 표시한다.",
    function () {
      return label(140, 15, "빈칸 · N/A · 0을 섞지 않고 구분", "research-diagram-note") +
        grid(10, 24, [66], 23, [
          ["측정 열"],
          ["(빈칸)"],
          ["N/A"],
          ["0"]
        ], false) +
        label(194, 38, "원문에서 뜻 구분", "research-diagram-note") +
        arrow(80, 57, 114, "dev-alert") +
        arrow(80, 82, 114) +
        arrow(80, 107, 114, "dev-accent") +
        box(118, 46, 152, 22, "dev-alert") + label(194, 61, "결측 (NA) · 미확인") +
        box(118, 71, 152, 22) + label(194, 86, "해당 없음 · 비대상") +
        box(118, 96, 152, 22, "dev-accent") + label(194, 111, "실제 관측값 0") +
        sourceMark("구성 예문");
    });

  register("정제 기록 (Cleaning Log)",
    "원본을 보존하고 복사본을 정제하면서 수정·삭제한 대상, 원래 값, 바꾼 값, 변경 이유를 정제 기록 표에 남긴다.",
    function () {
      return node(12, 12, 84, "원본 (보존)") +
        label(117, 18, "복사", "research-diagram-note") +
        arrow(100, 26, 134, "dev-accent") +
        node(138, 12, 130, "복사본 정제", "dev-accent") +
        varrow(203, 40, 58, "dev-accent") +
        label(74, 53, "정제 기록 (변경 추적)", "research-diagram-note") +
        grid(12, 62, [46, 58, 58, 94], 22, [
          ["대상", "원래 값", "바꾼 값", "변경 이유"],
          ["수정", "원값", "대표값", "표기 통일"],
          ["삭제", "원값", "제외", "중복 · 오류"]
        ]);
    });

  /* 7장 · 종합·판정 */
  register("판단유보",
    "근거가 부족할 때의 두 갈래 대응 비교. 단순 다수결로 결론을 내리면 중복 인용에 따른 착시가 생기므로, 판단유보로 남기고 재검토 조건을 적는다.",
    function () {
      return node(8, 52, 68, "근거 부족") +
        elbowArrow(42, 52, 94, 28, "vh", "dev-alert") +
        node(96, 14, 78, "다수 쪽 결론", "dev-alert") +
        arrow(176, 28, 194, "dev-alert") +
        node(196, 14, 76, "중복 착시", "dev-alert") +
        label(184, 58, "표본·원자료 부족 무시", "research-diagram-note") +
        elbowArrow(42, 80, 94, 104, "vh", "dev-accent") +
        node(96, 90, 78, "판단유보", "dev-accent") +
        arrow(176, 104, 194, "dev-accent") +
        node(196, 90, 76, "재검토 조건", "dev-accent") +
        label(184, 134, "보완 근거 생기면 재검토", "research-diagram-note");
    });

  register("절반의 사실",
    "복합 주장을 단위별로 나눠 판정하는 구조. 확인된 부분과 틀리거나 누락된 부분이 함께 있으면 전체 사실로 묶지 않고 절반의 사실로 판정한다.",
    function () {
      return node(8, 50, 68, "복합 주장") +
        elbowArrow(42, 50, 98, 28, "vh", "dev-accent") +
        node(100, 14, 76, "확인된 부분", "dev-accent") +
        label(138, 68, "단위 분리", "research-diagram-note") +
        elbowArrow(42, 78, 98, 100, "vh", "dev-alert") +
        node(100, 86, 76, "틀림·누락", "dev-alert") +
        elbowArrow(176, 28, 234, 48, "hv", "dev-accent") +
        elbowArrow(176, 100, 234, 80, "hv", "dev-alert") +
        node(196, 50, 76, "절반의 사실", "dev-accent") +
        label(140, 134, "전체 사실로 묶지 않고 나눠 판정", "research-diagram-note");
    });

  register("크로스 레퍼런스 (Cross-reference)",
    "동일 항목의 값을 여러 출처에서 찾아 나란히 대조하는 표. 값이 다르면 평균을 내지 않고 단위, 기간, 집계 범위, 원자료 일치 여부를 함께 확인한다.",
    function () {
      return grid(10, 12, [52, 62, 62, 84], 24, [
        ["항목", "출처 A", "출처 B", "확인 기준"],
        ["값", "수치 1", "수치 2", "단위·기간"],
        ["집계", "기준 1", "기준 2", "집계 범위"],
        ["원자료", "출처 X", "출처 Y", "원자료 일치"]
      ], true) +
        label(140, 128, "평균 내지 않고 값·기준을 나란히 대조", "research-diagram-note");
    });

  register("연구 묶어 비교 (Grouping)",
    "개별 연구를 대상, 중재, 연구 설계 등 계획한 기준에 따라 묶음 A와 묶음 B로 나눈 뒤 각 그룹 안에서 결과를 비교하는 구조.",
    function () {
      return node(8, 48, 64, "개별 연구") +
        arrow(74, 62, 88) +
        node(90, 48, 74, "기준별 묶음", "dev-accent") +
        label(127, 94, "대상·중재·설계", "research-diagram-note") +
        path("M164 62h12 M176 34v58") +
        arrow(176, 34, 190, "dev-accent") +
        arrow(176, 92, 190, "dev-accent") +
        box(192, 14, 80, 40, "dev-accent") +
        label(232, 30, "묶음 A") +
        label(232, 46, "그룹 내 비교", "research-diagram-note") +
        box(192, 72, 80, 40, "dev-accent") +
        label(232, 88, "묶음 B") +
        label(232, 104, "그룹 내 비교", "research-diagram-note") +
        label(140, 134, "편수 합산 대신 같은 조건끼리 비교", "research-diagram-note");
    });

  register("종합 (Synthesis)",
    "여러 자료를 단순 나열하지 않고 공통점 비교, 차이 대비, 설명 조건으로 정리해 하나의 질문에 맞춰 답하는 흐름.",
    function () {
      return node(8, 12, 60, "자료 A") +
        node(8, 48, 60, "자료 B") +
        node(8, 84, 60, "자료 C") +
        path("M68 26h12 M68 62h12 M68 98h12 M80 26v72") +
        arrow(80, 62, 94, "dev-accent") +
        box(96, 22, 84, 80, "dev-accent") +
        label(138, 42, "공통점 비교") +
        path("M106 50h64", "dev-dashed") +
        label(138, 68, "차이 대비") +
        path("M106 76h64", "dev-dashed") +
        label(138, 94, "설명 조건") +
        arrow(180, 62, 198, "dev-accent") +
        node(200, 48, 72, "질문별 정리", "dev-accent") +
        label(140, 134, "단순 나열 대신 조건으로 차이를 설명", "research-diagram-note");
    });

  register("근거 확실성 (Certainty of Evidence)",
    "효과 추정 범위가 판단 기준 안에 있는지를 살피고, 연구 설계 이름만이 아니라 불확실성을 함께 평가해 확실성 수준을 정하는 구조.",
    function () {
      return label(140, 14, "판단 기준", "research-diagram-note") +
        path("M140 18V62", "dev-dashed") +
        path("M20 44H260") +
        label(78, 36, "기준 밖", "research-diagram-note") +
        label(196, 30, "기준 안", "research-diagram-key") +
        path("M158 44H234 M158 38V50 M234 38V50", "dev-accent") +
        dot(196, 44, "dev-accent") +
        label(196, 64, "효과 추정 범위", "research-diagram-note") +
        tradeoff(24, 108, 232, "확실성 낮음", "확실성 높음", 0.72, "dev-accent") +
        label(140, 132, "설계 이름만이 아니라 불확실성 함께 평가", "research-diagram-note");
    });

  register("근거 등급 (Evidence Tiers)",
    "분류 규칙에 따라 근거를 상위, 중위, 하위로 나누고 각 유형이 실제로 뒷받침하는 역할 범위를 표시하는 표.",
    function () {
      return grid(10, 12, [56, 102, 102], 24, [
        ["등급", "근거 유형", "뒷받침 범위"],
        ["상위", "통제 실험·문서", "직접 근거"],
        ["중위", "구현·현장 관찰", "조건부 근거"],
        ["하위", "초기 가설·의견", "탐색·참고"]
      ], true) +
        label(140, 130, "분류 기준을 밝히고 역할 범위만 서술", "research-diagram-note");
    });

  register("다중 출처 합의 검증 (MECV)",
    "요약 문장을 여러 검색원의 근거와 다중 모델로 검증해 지지와 모순을 비교하고, 합의된 내용은 유지하며 근거가 약한 부분만 수정하는 흐름.",
    function () {
      return node(8, 12, 62, "요약 문장") +
        node(8, 48, 62, "검색원 A") +
        node(8, 84, 62, "검색원 B") +
        path("M70 26h12 M70 62h12 M70 98h12 M82 26v72") +
        arrow(82, 62, 94, "dev-accent") +
        box(96, 26, 80, 72, "dev-accent") +
        label(136, 48, "다중 모델") +
        path("M106 59h60", "dev-dashed") +
        label(136, 78, "지지·모순") +
        path("M176 62h10 M186 32v60") +
        arrow(186, 32, 200, "dev-accent") +
        node(202, 18, 70, "합의 유지", "dev-accent") +
        arrow(186, 92, 200, "dev-alert") +
        node(202, 78, 70, "부분 수정", "dev-alert") +
        label(140, 134, "근거가 약한 대목만 골라 반복 교정", "research-diagram-note");
    });

  /* 8장 · 기록·인용 */
  register("재인용 표기 (As Cited In)",
    "재인용 경로와 기재 범위. 직접 확인하지 못한 원문 A를 읽은 문헌 B를 거쳐 인용할 때, 본문에는 A(B에서 재인용)처럼 경로를 밝히고 참고문헌에는 직접 확인한 B만 기재한다.",
    function () {
      return box(10, 10, 68, 28, "dev-dashed") +
        label(44, 28, "원문 A") +
        arrow(82, 24, 100, "dev-dashed") +
        node(104, 10, 80, "읽은 문헌 B", "dev-accent") +
        arrow(188, 24, 206, "dev-accent") +
        node(210, 10, 60, "내 글") +
        label(44, 52, "미확인", "research-diagram-note") +
        label(144, 52, "직접 확인", "research-diagram-note") +
        path("M240 38v26 M76 64H240") +
        varrow(76, 64, 76) +
        varrow(210, 64, 76, "dev-accent") +
        box(10, 78, 132, 54) +
        label(76, 95, "본문 표기", "research-diagram-cell-head") +
        label(76, 111, "A (B에서 재인용)") +
        label(76, 125, "인용 경로 함께 표시", "research-diagram-note") +
        box(150, 78, 120, 54, "dev-accent") +
        label(210, 95, "참고문헌", "research-diagram-cell-head") +
        label(210, 111, "B만 기재") +
        label(210, 125, "원문 A는 제외", "research-diagram-note");
    });

  register("본문 인용·참고문헌 (In-text Citation / References)",
    "본문 인용과 참고문헌의 양방향 대조. 본문 주장 옆의 짧은 인용 표시가 글 끝 참고문헌의 저자·날짜·제목·출처와 DOI 링크에 일대일로 대응한다.",
    function () {
      return box(8, 14, 112, 102) +
        label(64, 30, "본문 인용", "research-diagram-cell-head") +
        box(16, 40, 96, 34, "dev-accent") +
        label(64, 55, "주장 옆 짧은 표시", "research-diagram-cell") +
        label(64, 68, "(저자, 연도)", "research-diagram-key") +
        box(16, 82, 96, 26) +
        label(64, 99, "다른 주장 인용", "research-diagram-cell") +
        arrow(123, 53, 149, "dev-accent") +
        arrow(149, 61, 123, "dev-accent") +
        arrow(123, 91, 149) +
        arrow(149, 99, 123) +
        box(152, 14, 120, 102) +
        label(212, 30, "참고문헌", "research-diagram-cell-head") +
        box(158, 40, 108, 34, "dev-accent") +
        label(212, 55, "저자·날짜·제목·출처", "research-diagram-cell") +
        label(212, 68, "doi.org/식별자", "research-diagram-key") +
        box(158, 82, 108, 26) +
        label(212, 99, "상세 서지 항목", "research-diagram-cell") +
        label(140, 132, "본문과 목록을 양방향 대조", "research-diagram-note");
    });

  register("식 ([sic])",
    "원문 오타 인용 전후 비교(예시 · 구성 예문). 원문 ‘연구 결과을’을 임의로 ‘연구 결과를’로 고치면 편집본이 원문처럼 남고, 원문 표기를 그대로 두고 [sic]를 붙여야 원문 그대로임을 밝힐 수 있다.",
    function () {
      return box(74, 8, 132, 34) +
        label(140, 21, "원문 (오타 포함)", "research-diagram-note") +
        label(140, 36, "“연구 결과을”", "research-diagram-term") +
        path("M140 42v10") +
        elbowArrow(140, 52, 68, 64, "hv", "dev-alert") +
        elbowArrow(140, 52, 206, 64, "hv", "dev-accent") +
        box(8, 66, 120, 54, "dev-alert") +
        label(68, 82, "임의 수정") +
        label(68, 98, "“연구 결과를”", "research-diagram-term") +
        label(68, 113, "원문과 달라짐", "research-diagram-note") +
        box(140, 66, 132, 54, "dev-accent") +
        label(206, 82, "원문 유지", "research-diagram-cell-head") +
        label(206, 98, "“연구 결과을 [sic]”", "research-diagram-term") +
        label(206, 113, "원문 그대로임을 표시", "research-diagram-note") +
        sourceMark("구성 예문");
    });

  register("접근 날짜 (Access Date)",
    "웹 출처 확인 시점과 보관본 분기. 시간이 지나 원 주소의 내용이 바뀌거나 끊겨도, 확인 시점의 접근 날짜와 보관 주소를 함께 남기면 인용 당시 판본을 대조할 수 있다.",
    function () {
      return label(47, 14, "확인 시점", "research-diagram-note") +
        node(10, 20, 74, "원 주소") +
        label(120, 26, "시간 경과", "research-diagram-note") +
        arrow(88, 34, 152, "dev-dashed") +
        box(156, 16, 114, 36, "dev-alert") +
        label(213, 31, "내용 변경 · 끊김") +
        label(213, 45, "당시 판본 확인 불가", "research-diagram-cell") +
        varrow(47, 48, 72, "dev-accent") +
        box(10, 74, 114, 44, "dev-accent") +
        label(67, 91, "접근 날짜 + 보관", "research-diagram-cell-head") +
        label(67, 108, "Perma.cc · Wayback", "research-diagram-cell") +
        arrow(128, 96, 152, "dev-accent") +
        box(156, 74, 114, 44, "dev-accent") +
        label(213, 92, "인용 판본 보존", "research-diagram-cell-head") +
        label(213, 108, "나중에도 대조 가능", "research-diagram-cell") +
        label(140, 134, "접근 날짜 = 확인 시점 (발행일과 별개)", "research-diagram-note");
    });

  register("검색 기록 (Search Log)",
    "재현 가능한 검색 기록표와 중복 제거 흐름(예시 · 구성 예문). 검색원별 날짜, 검색식·필터, 결과 건수를 표로 남기고 초기 합계 200건에서 중복 40건을 뺀 160건이 선별로 넘어가는 과정을 추적한다.",
    function () {
      return grid(8, 10, [52, 48, 116, 48], 22, [
          ["검색원", "날짜", "검색식·필터", "건수"],
          ["DB A", "03-01", "주제어·기간 필터", "120"],
          ["DB B", "03-01", "주제어·언어 필터", "80"]
        ]) +
        varrow(140, 76, 88, "dev-accent") +
        node(14, 90, 68, "초기 200") +
        arrow(85, 104, 103) +
        node(106, 90, 68, "중복 -40", "dev-alert") +
        arrow(177, 104, 195, "dev-accent") +
        node(198, 90, 68, "선별 160", "dev-accent") +
        sourceMark("구성 예문");
    });

  register("출처 기록 (Provenance Logging)",
    "원자료에서 변환·추론을 거쳐 주장·결정에 이르는 출처 기록 구조. 주장·값, 자료 위치, 해석·추론을 서로 다른 칸에 분리해 기록하고 모델 추론을 표시한다.",
    function () {
      return node(10, 12, 72, "원자료") +
        arrow(86, 26, 102) +
        node(106, 12, 68, "변환·추론", "dev-dashed") +
        arrow(178, 26, 194, "dev-accent") +
        node(198, 12, 72, "주장·결정", "dev-accent") +
        varrow(140, 40, 54, "dev-accent") +
        grid(8, 56, [80, 96, 88], 22, [
          ["주장 · 값", "자료 위치", "해석 · 추론"],
          ["보고된 수치", "문서 · 쪽/문단", "원문 그대로"],
          ["종합 결론", "복수 문서 연결", "모델 추론 표시"]
        ]) +
        label(140, 136, "자료 위치와 해석을 분리 기록", "research-diagram-note");
    });

  register("저장한 까닭 남기기 (Save Context)",
    "자료만 저장하면 나중에 다시 열어도 왜 담았는지 모를 수 있다. 저장할 때 까닭이나 쓸 곳을 한 줄 함께 남기면 다시 열 때 그 줄을 볼 수 있다(예시 · 구성 예문).",
    function () {
      return node(10, 18, 72, "자료만 저장") +
        arrow(86, 32, 128, "dev-dashed") +
        label(107, 24, "한 달 뒤", "research-diagram-note") +
        node(132, 18, 138, "왜 담았더라?", "dev-alert") +
        box(10, 66, 118, 48, "dev-accent") +
        label(69, 84, "자료 + 한 줄", "research-diagram-cell-head") +
        label(69, 101, "“표지 색 참고용”", "research-diagram-cell") +
        arrow(132, 90, 160, "dev-accent") +
        box(164, 66, 106, 48, "dev-accent") +
        label(217, 84, "다시 열기", "research-diagram-cell-head") +
        label(217, 101, "까닭이 함께 보임", "research-diagram-cell") +
        label(140, 134, "예시 · 구성 예문", "research-diagram-note");
    });

  /* 9장 · 낡은 근거 다시 보기 */
  register("링크 부식 (Link Rot)",
    "시간 축 위 링크 부식. 인용 시점에는 원 자료가 열렸지만 현재는 같은 URL이 접속 불가 상태다. 원 주소를 유지하고 DOI나 보관본으로 대체 경로를 찾는다.",
    function () {
      return arrow(18, 26, 262) +
        dot(68, 26) +
        dot(212, 26, "dev-alert") +
        label(68, 14, "인용 시점", "research-diagram-note") +
        label(212, 14, "현재", "research-diagram-note") +
        varrow(68, 33, 42) +
        varrow(212, 33, 42, "dev-alert") +
        node(22, 44, 92, "원 자료 열림") +
        path("M120 58H160", "dev-dashed") +
        label(140, 52, "같은 URL", "research-diagram-note") +
        label(140, 70, "끊김", "research-diagram-note") +
        node(166, 44, 92, "접속 불가", "dev-alert") +
        varrow(68, 72, 88, "dev-dashed") +
        varrow(212, 72, 88, "dev-dashed") +
        node(22, 90, 92, "원 주소 유지") +
        arrow(118, 104, 162, "dev-accent") +
        node(166, 90, 92, "DOI · 보관본", "dev-accent") +
        label(140, 135, "삭제 대신 식별자 · 보관본으로 확인", "research-diagram-note");
    });

  register("콘텐츠 드리프트 (Content Drift)",
    "시간 축 위 콘텐츠 드리프트. 현재도 같은 URL이 열리지만 내용이 A에서 B로 바뀌었다. 당시 보관본과 현재 내용을 대조해 차이를 표시한다.",
    function () {
      return arrow(18, 26, 262) +
        dot(68, 26) +
        dot(212, 26, "dev-alert") +
        label(68, 14, "인용 시점", "research-diagram-note") +
        label(212, 14, "현재", "research-diagram-note") +
        varrow(68, 33, 42) +
        varrow(212, 33, 42, "dev-alert") +
        node(22, 44, 92, "인용 내용 A") +
        arrow(118, 58, 162) +
        label(140, 52, "같은 URL", "research-diagram-note") +
        label(140, 70, "접속됨", "research-diagram-note") +
        node(166, 44, 92, "현재 내용 B", "dev-alert") +
        varrow(68, 72, 88, "dev-accent") +
        varrow(212, 72, 88, "dev-dashed") +
        node(22, 90, 92, "당시 보관본", "dev-accent") +
        arrow(118, 104, 162, "dev-accent") +
        node(166, 90, 92, "차이 대조", "dev-accent") +
        label(140, 135, "접속 여부와 내용 일치를 따로 확인", "research-diagram-note");
    });

  register("갱신 (Update)",
    "시간 축 위 갱신 흐름. 기존 판본 이후 새 근거나 방법 변화가 나오면 결론 영향을 검토해 갱신 판본을 내고 변경 사유와 날짜를 함께 기록한다.",
    function () {
      return arrow(18, 26, 262) +
        dot(48, 26) +
        dot(140, 26) +
        dot(232, 26, "dev-accent") +
        label(48, 14, "기존 판본", "research-diagram-note") +
        label(140, 14, "새 근거 등장", "research-diagram-note") +
        label(232, 14, "갱신 시점", "research-diagram-note") +
        varrow(48, 33, 42) +
        varrow(140, 33, 42) +
        varrow(232, 33, 42, "dev-accent") +
        node(12, 44, 72, "기존 결론") +
        arrow(88, 58, 100) +
        node(104, 44, 72, "영향 검토") +
        arrow(180, 58, 192, "dev-accent") +
        node(196, 44, 72, "갱신 판본", "dev-accent") +
        varrow(48, 72, 88, "dev-dashed") +
        varrow(232, 72, 88, "dev-accent") +
        node(12, 90, 118, "방법 · 기준 재확인") +
        arrow(134, 104, 146, "dev-accent") +
        node(150, 90, 118, "변경 사유 · 날짜", "dev-accent") +
        label(140, 135, "날짜만 바꾸지 않고 판단 변화와 이유를 공개", "research-diagram-note");
    });

  register("리빙 리뷰 (Living Systematic Review)",
    "시간 축 위 리빙 리뷰. 정해진 주기마다 프로토콜에 따라 주기 검색, 기준 판별, 지속 통합을 반복해 판본 v1, v2, v3으로 계속 갱신한다.",
    function () {
      return arrow(18, 26, 262) +
        dot(50, 26) +
        dot(140, 26) +
        dot(230, 26, "dev-accent") +
        label(50, 14, "1차 주기", "research-diagram-note") +
        label(140, 14, "2차 주기", "research-diagram-note") +
        label(230, 14, "3차 주기", "research-diagram-note") +
        varrow(50, 33, 42) +
        varrow(140, 33, 42) +
        varrow(230, 33, 42, "dev-accent") +
        node(16, 44, 68, "판본 v1") +
        arrow(88, 58, 102) +
        node(106, 44, 68, "판본 v2") +
        arrow(178, 58, 192, "dev-accent") +
        node(196, 44, 68, "판본 v3", "dev-accent") +
        varrow(95, 88, 66, "dev-dashed") +
        varrow(185, 88, 66, "dev-accent") +
        box(16, 90, 248, 28, "dev-dashed") +
        label(56, 108, "주기 검색") +
        arrow(84, 104, 102) +
        label(140, 108, "기준 판별") +
        arrow(174, 104, 192, "dev-accent") +
        label(228, 108, "지속 통합", "research-diagram-key") +
        label(140, 135, "정해진 주기 · 기준 · 공개 조건으로 반복 갱신", "research-diagram-note");
    });

  register("최신성 (Currency)",
    "시간 축 위 최신성. 실제 관측 기간과 발행일, 갱신일이 서로 다를 수 있으므로 세 시점을 따로 적고 질문 기준 기간과 맞는지 비교한다.",
    function () {
      return arrow(18, 26, 262) +
        dot(62, 26, "dev-alert") +
        dot(173, 26) +
        dot(236, 26, "dev-accent") +
        label(62, 14, "관측 시점", "research-diagram-note") +
        label(173, 14, "발행", "research-diagram-note") +
        label(236, 14, "갱신", "research-diagram-note") +
        varrow(62, 33, 42, "dev-alert") +
        varrow(173, 33, 42) +
        varrow(236, 33, 42, "dev-accent") +
        node(16, 44, 92, "실제 관측 기간", "dev-alert") +
        path("M112 58H142", "dev-dashed") +
        label(127, 52, "시차", "research-diagram-note") +
        node(146, 44, 54, "발행일") +
        node(208, 44, 56, "갱신일") +
        path("M146 74V88", "dev-dashed") +
        label(78, 108, "기준 기간 밖 수치 주의", "research-diagram-note") +
        node(146, 90, 118, "질문 기준 기간", "dev-accent") +
        label(140, 135, "관측 기간 · 발행일 · 갱신일을 따로 확인", "research-diagram-note");
    });

  register("정정 (Correction)",
    "시간 축 위 정정 절차. 공개 본문에서 오류가 확인되면 수정과 함께 기존 값과 수정 값, 날짜와 근거, 결론 영향을 독자에게 밝힌다.",
    function () {
      return arrow(18, 26, 262) +
        dot(48, 26) +
        dot(140, 26, "dev-alert") +
        dot(232, 26, "dev-accent") +
        label(48, 14, "공개 시점", "research-diagram-note") +
        label(140, 14, "오류 발견", "research-diagram-note") +
        label(232, 14, "정정 공개", "research-diagram-note") +
        varrow(48, 33, 42) +
        varrow(140, 33, 42, "dev-alert") +
        varrow(232, 33, 42, "dev-accent") +
        node(12, 44, 72, "공개 본문") +
        arrow(88, 58, 100) +
        node(104, 44, 72, "오류 확인", "dev-alert") +
        arrow(180, 58, 192, "dev-accent") +
        node(196, 44, 72, "수정 · 고지", "dev-accent") +
        path("M232 72V81 M51 81H232 M51 81V90 M140 81V90 M232 81V90", "dev-accent") +
        node(8, 90, 86, "기존·수정 값") +
        node(100, 90, 80, "날짜 · 근거") +
        node(186, 90, 86, "결론 영향", "dev-accent") +
        label(140, 135, "조용히 고치지 않고 변경 내역을 공개", "research-diagram-note");
    });
})();
