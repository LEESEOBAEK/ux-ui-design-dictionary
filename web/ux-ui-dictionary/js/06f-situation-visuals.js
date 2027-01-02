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
})();
