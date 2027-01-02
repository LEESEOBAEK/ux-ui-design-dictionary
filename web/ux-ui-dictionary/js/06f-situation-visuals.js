/* Card diagrams for dictionaries where a picture is optional (game, planning, media).
   Drawn with the shared kit (06a), like the developer diagrams (06c). */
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
  var ring = kit.ring;
  var grid = kit.grid;

  function register(dictionaryId, term, description, draw) {
    kit.register(dictionaryId, term, description, draw, "research-diagram");
  }

  register("game", "친구 화면과 내 화면이 다를 때 (지연 보상, Lag Compensation)",
    "같은 순간인데 내 화면의 캐릭터는 문 앞에 있고, 소식이 늦게 간 친구 화면의 캐릭터는 아직 출발한 곳에 있다.",
    function () {
      return box(12, 14, 104, 84, "dev-accent") + label(64, 34, "내 화면") +
        path("M22 78H106 M98 52v26") + dot(86, 71, "dev-accent") +
        box(164, 14, 104, 84) + label(216, 34, "친구 화면") +
        path("M174 78H258 M250 52v26") + dot(184, 71, "dev-accent") +
        arrow(120, 60, 160, "dev-dashed") + label(140, 50, "늦음") +
        label(140, 124, "같은 순간, 다른 자리");
    });

  register("planning", "모두에게 같은 질문으로 면접하기 (구조화 면접, Structured Interview)",
    "지원자 가와 나에게 같은 질문 두 개를 같은 차례로 묻고 같은 기준으로 점수를 주어 나란히 견준다.",
    function () {
      return grid(30, 16, [92, 64, 64], 26, [["같은 차례", "지원자 가", "지원자 나"], ["질문 1", "5점", "3점"], ["질문 2", "3점", "5점"]]) +
        label(140, 120, "점수 기준도 면접 전에 똑같이 정한다");
    });

  register("media", "목소리가 깡통처럼 들릴 때 (마이크 거리, Mic Distance)",
    "마이크가 입에서 멀면 둘레 소리가 더 담기고, 가까우면 목소리가 더 담긴다.",
    function () {
      return ring(28, 38, 12) + label(28, 42, "입") + path("M44 38H148", "dev-dashed") + node(152, 24, 56, "마이크") + label(244, 42, "멀고 얇게") +
        label(98, 28, "둘레 소리") +
        ring(28, 96, 12) + label(28, 100, "입") + path("M44 96H60", "dev-accent") + node(64, 82, 56, "마이크", "dev-accent") + label(168, 100, "목소리가 더 담김");
    });

  register("media", "가까이서 찍어 얼굴이 달라 보일 때 (원근 왜곡, Perspective Distortion)",
    "얼굴 너비를 똑같이 맞춰 견주면, 30센티미터에서 찍은 얼굴의 코가 1.5미터에서 찍은 얼굴의 코보다 넓다.",
    function () {
      return ring(74, 58, 38) + path("M58 46h6 M84 46h6 M62 78h24") +
        '<ellipse class="dev-diagram-box dev-alert" cx="74" cy="62" rx="12" ry="9"/>' + label(74, 122, "30cm: 코가 넓게") +
        ring(206, 58, 38) + path("M190 46h6 M216 46h6 M194 78h24") +
        '<ellipse class="dev-diagram-box dev-accent" cx="206" cy="62" rx="9" ry="7"/>' + label(206, 122, "1.5m: 거의 그대로");
    });

  register("game", "얼굴 모양과 재질의 그림체 맞추기 (Shape / Material Stylization)",
    "모양은 만화 쪽인데 피부는 사실 쪽이면 크게 어긋난다. 둘을 비슷한 자리로 옮기면 어긋남이 줄어든다.",
    function () {
      return label(64, 18, "만화") + label(232, 18, "사실") +
        label(24, 42, "모양") + path("M48 38H256") + dot(72, 38, "dev-accent") +
        label(24, 66, "피부") + path("M48 62H256") + dot(226, 62, "dev-alert") +
        arrow(214, 62, 100, "dev-dashed") + dot(88, 62, "dev-accent") +
        label(140, 98, "피부만 멀리 있으면 어색할 수 있다") + label(140, 120, "둘을 비슷한 자리로 맞춘다");
    });

  register("game", "물건을 잡는 점 (기준점, Pivot / Origin)",
    "의자의 기준점이 의자 밖 멀리 있으면 손잡이가 엉뚱한 데 나온다. 바닥 가운데로 옮기면 의자에서 바로 잡힌다.",
    function () {
      var chair = "v44m0 -20h30v20";
      return path("M76 30" + chair) + dot(26, 92, "dev-alert") + path("M34 90L72 76", "dev-dashed") + label(70, 118, "기준점이 멀리 있음") +
        arrow(122, 60, 158, "dev-dashed") +
        path("M196 30" + chair) + dot(211, 76, "dev-accent") + label(212, 118, "바닥 가운데로 옮김");
    });

  register("game", "가져온 물건의 크기와 방향 맞추기 (Import Scale / Axis)",
    "한 변이 1미터인 시험 상자를 가져와 엔진의 기본 상자와 나란히 놓으니 훨씬 작다. 단위 설정을 고치면 두 상자가 같아진다.",
    function () {
      return box(20, 34, 48, 48, "dev-accent") + label(44, 24, "기본 상자") + path("M82 64h18v18h-18z", "dev-alert") + label(92, 102, "가져온 상자") +
        arrow(122, 60, 158, "dev-dashed") + label(140, 48, "단위") +
        box(166, 34, 48, 48, "dev-accent") + box(220, 34, 48, 48, "dev-accent") + label(217, 102, "둘이 같음") +
        label(140, 126, "1m 상자로 먼저 시험한다");
    });

  register("game", "배경 조각이 틈 없이 이어지게 (모듈 키트, Modular Kit)",
    "기본 칸이 4일 때 2짜리 조각 두 개는 딱 맞고, 3짜리 조각은 1만큼 틈이 남는다.",
    function () {
      return label(28, 32, "기본") + box(52, 14, 96, 26, "dev-accent") + label(100, 32, "4") +
        label(28, 68, "배수") + box(52, 50, 48, 26, "dev-accent") + box(100, 50, 48, 26, "dev-accent") + label(76, 68, "2") + label(124, 68, "2") + label(212, 68, "딱 맞음") +
        label(28, 104, "아님") + box(52, 86, 72, 26) + label(88, 104, "3") + box(124, 86, 24, 26, "dev-alert") + label(212, 104, "틈이 남음");
    });

  register("game", "같은 조각이 되풀이돼 티 날 때 (아트 피로, Art Fatigue)",
    "세 방에 똑같은 장식이 같은 자리에 있으면 되풀이가 눈에 띈다. 벽은 그대로 두고 장식의 자리와 수만 바꾼다.",
    function () {
      var rooms = "";
      for (var i = 0; i < 3; i++) {
        var x = 62 + i * 70;
        rooms += box(x, 10, 62, 40) + dot(x + 16, 38, "dev-alert") + dot(x + 46, 38, "dev-alert") + box(x, 68, 62, 40);
      }
      return label(30, 34, "전") + label(30, 92, "뒤") + rooms +
        dot(78, 96, "dev-accent") + dot(174, 84, "dev-accent") + dot(150, 96, "dev-accent") + dot(238, 96, "dev-accent") +
        label(160, 128, "벽은 그대로, 장식만 다르게");
    });

  register("media", "그림자를 부드럽게 (부드러운 빛·딱딱한 빛, Soft / Hard Light)",
    "천을 조명에 딱 붙이면 빛이 나오는 면이 작아 그림자 경계가 또렷하다. 더 큰 천을 떼어 놓으면 면이 커져 경계가 흐려진다.",
    function () {
      return box(14, 28, 22, 20) + path("M40 26v24", "dev-accent") + path("M44 28L112 36 M44 48L112 40", "dev-dashed") + ring(124, 38, 12) + label(210, 34, "면이 작음") + label(210, 50, "경계 또렷") +
        box(14, 88, 22, 20) + path("M76 72v52", "dev-accent") + path("M80 74L112 94 M80 122L112 102", "dev-dashed") + ring(124, 98, 12) + label(210, 94, "면이 큼") + label(210, 110, "경계 흐림");
    });

  register("media", "뒤가 밝아 얼굴이 까말 때 (역광, Backlight)",
    "창문을 등지고 앉으면 카메라에 보이는 얼굴이 어둡다. 이 사전의 권장은 창문을 마주 보게 돌아앉아 얼굴에 빛을 받는 것이다.",
    function () {
      return node(8, 20, 48, "창문", "dev-accent") + arrow(60, 34, 84) + ring(100, 34, 12, "dev-alert") + node(150, 20, 56, "카메라") + label(244, 38, "얼굴 어두움") +
        node(8, 80, 48, "창문", "dev-accent") + node(66, 80, 56, "카메라") + arrow(128, 94, 156) + ring(174, 94, 12, "dev-accent") + label(238, 92, "권장: 얼굴에") + label(238, 108, "빛을 받음");
    });
})();
