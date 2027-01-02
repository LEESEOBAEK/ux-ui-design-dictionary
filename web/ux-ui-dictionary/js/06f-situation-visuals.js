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

  register("game", "그림자에 줄무늬가 생길 때 (섀도 아크네, Shadow Acne)",
    "바이어스가 낮으면 상자 옆면에 줄무늬가 생기고, 알맞으면 깨끗하고, 높으면 그림자가 상자에서 떨어진다.",
    function () {
      return [[8, 0], [102, 0], [196, 12]].map(function (spot) {
        return box(spot[0] + 8, 50, 26, 26) + path("M" + spot[0] + " 76h76") + path("M" + (spot[0] + 34 + spot[1]) + " 73h28", "dev-accent");
      }).join("") + path("M20 58l12 12 M20 66l6 6 M26 54l12 12", "dev-alert") +
        label(46, 26, "낮음") + label(140, 26, "알맞음") + label(234, 26, "높음") +
        label(46, 104, "줄무늬") + label(140, 104, "깨끗함") + label(234, 104, "떨어짐");
    });

  register("game", "겹친 면이 깜빡일 때 (Z 파이팅, Z-fighting)",
    "포스터가 벽과 같은 자리에 있으면 번갈아 보여 깜빡인다. 벽 앞으로 조금 떼면 멈춘다.",
    function () {
      return label(70, 20, "같은 자리") + box(58, 30, 14, 70) + path("M58 46v38", "dev-alert") + label(70, 124, "깜빡임") +
        arrow(122, 64, 158, "dev-dashed") +
        label(210, 20, "조금 뗌") + box(206, 30, 14, 70) + path("M196 46v38", "dev-accent") + label(210, 124, "멈춤");
    });

  register("game", "손발을 한 자리에 붙여 두기 (IK · FK)",
    "FK는 엉덩이에서 무릎, 발 차례로 돌린다. IK는 발을 바닥에 두면 무릎과 엉덩이가 따라온다.",
    function () {
      var leg = "M60 34L82 66L60 98";
      return path(leg) + dot(60, 34, "dev-accent") + dot(82, 66) + dot(60, 98) + label(60, 18, "FK") + label(100, 38, "1") + label(100, 70, "2") + label(100, 102, "3") + label(66, 130, "위에서 차례로") +
        '<g transform="translate(140 0)">' + path(leg) + dot(60, 34) + dot(82, 66) + dot(60, 98, "dev-accent") + path("M36 106h48") + label(60, 18, "IK") + label(66, 130, "발을 두면 따라옴") + "</g>";
    });

  register("game", "동작이 뻣뻣하고 가벼워 보일 때 (예비 동작, Anticipation)",
    "앉는 동작을 서기, 숙이기, 닿기, 펴기 네 자세로 나눈다. 숙이기에서 윗몸을 앞으로 숙이며 엉덩이를 뒤로 빼기 시작한다.",
    function () {
      return [[30, 0, 0], [98, 16, -10, "dev-accent"], [168, 8, -14], [238, -14, -14]].map(function (pose) {
        var head = pose[0] + pose[1], hip = pose[0] + pose[2];
        return ring(head, 32, 8, pose[3]) + path("M" + head + " 40L" + hip + " 68L" + (pose[0] + 6) + " 80V100", pose[3]);
      }).join("") + path("M144 74h22 M214 74h22") +
        label(32, 124, "서기") + label(102, 124, "숙이기") + label(168, 124, "닿기") + label(234, 124, "펴기");
    });

  register("game", "동작이 바뀔 때 툭 끊기면 (애니메이션 블렌딩, Animation Blending)",
    "걷기와 뛰기에서 왼발과 오른발이 닿는 때를 같은 자리에 맞춘 다음 섞는다.",
    function () {
      return label(28, 42, "걷기") + path("M56 38H264") + label(28, 92, "뛰기") + path("M56 88H264") +
        dot(64, 38, "dev-accent") + dot(160, 38) + dot(64, 88, "dev-accent") + dot(160, 88) +
        path("M64 46V80 M160 46V80", "dev-dashed") + label(64, 20, "왼발") + label(160, 20, "오른발") + label(140, 124, "발 닿는 때를 맞춘 뒤 섞는다");
    });

  register("game", "연기가 바닥에 칼같이 잘려 보일 때 (소프트 파티클, Soft Particles)",
    "연기가 바닥과 만나는 곳에 선이 보인다. 바닥에 가까울수록 흐려지게 하면 선이 사라진다.",
    function () {
      return ring(70, 62, 30) + path("M20 84h100") + path("M50 84h40", "dev-alert") + label(70, 20, "끄면") + label(70, 118, "선이 보임") +
        arrow(124, 62, 156, "dev-dashed") +
        path("M182.5 74A30 30 0 1 1 237.5 74") + path("M182.5 74A30 30 0 0 0 189.6 84 M237.5 74A30 30 0 0 1 230.4 84", "dev-dashed") + path("M160 84h100") + label(210, 20, "켜면") + label(210, 118, "가까울수록 흐림");
    });

  register("game", "멀리서도 누군지 알아보게 (실루엣, Silhouette)",
    "세 캐릭터를 윤곽만 남기면 처음에는 모두 같다. 모자, 어깨, 무기를 다르게 하면 구별된다.",
    function () {
      return label(28, 36, "전") + label(28, 104, "뒤") +
        [[90, 20, "dev-alert"], [160, 20, "dev-alert"], [230, 20, "dev-alert"], [90, 88, "dev-accent"], [230, 88, "dev-accent"]].map(function (man) {
          return ring(man[0], man[1], 7, man[2]) + box(man[0] - 8, man[1] + 9, 16, 22, man[2]);
        }).join("") + path("M78 82h24L90 64Z", "dev-accent") +
        ring(160, 88, 7, "dev-accent") + box(144, 97, 32, 22, "dev-accent") +
        path("M244 78q14 20 0 40Z", "dev-accent") +
        label(90, 137, "모자") + label(160, 137, "어깨") + label(232, 137, "무기");
    });

  register("unity", "내가 만든 도구도 되돌리기가 되게 (에디터 실행 취소, Editor Undo)",
    "바꾸기 전에 기록하면 Ctrl+Z로 원래 크기로 돌아온다. 바꾼 뒤에 기록하면 바뀐 크기만 남는다.",
    function () {
      return label(140, 18, "바꾸기 전에 기록한다") +
        box(22, 62, 22, 22) + label(33, 104, "원래") + arrow(54, 73, 92) + dot(112, 73, "dev-accent") + label(112, 104, "기록") +
        arrow(130, 73, 168) + box(186, 46, 44, 44, "dev-accent") + label(208, 110, "바꿈") +
        path("M208 40C180 24 60 24 33 54 M33 54l2 -9 M33 54l8 -5", "dev-dashed") + label(140, 132, "Ctrl+Z를 누르면 원래로");
    });

  register("game", "어떤 휴대폰에서만 꺼질 때 (기기별 시험, Device Testing)",
    "휴대폰 네 대에서 같은 보스 방을 해 본다. 그래픽 칩 가인 두 대는 되고, 칩 나인 두 대는 꺼진다.",
    function () {
      return [[34, "칩 가", 1], [104, "칩 가", 1], [174, "칩 나", 0], [244, "칩 나", 0]].map(function (phone) {
        return box(phone[0] - 18, 28, 36, 60, phone[2] ? "dev-accent" : "dev-alert") +
          path(phone[2] ? "M" + (phone[0] - 9) + " 58l7 8 12 -16" : "M" + (phone[0] - 8) + " 50l16 16 M" + (phone[0] + 8) + " 50l-16 16", phone[2] ? "dev-accent" : "dev-alert") +
          label(phone[0], 104, phone[1]);
      }).join("") + label(140, 16, "같은 보스 방") + label(140, 130, "꺼진 기기의 같은 점을 찾는다");
    });

  register("game", "배경음악이 처음으로 돌아갈 때 끊기면 (루프 지점, Loop Point)",
    "곡의 앞부분은 한 번만 나온다. 끝까지 가면 맨 앞이 아니라 되풀이 시작점으로 돌아간다.",
    function () {
      return box(18, 56, 64, 30) + label(50, 75, "한 번만") + box(82, 56, 178, 30, "dev-accent") + label(171, 75, "되풀이") +
        path("M256 50C236 20 108 20 86 48 M86 48l2 -10 M86 48l9 -4", "dev-dashed") +
        path("M82 50v44", "dev-accent") + label(88, 112, "되풀이 시작점") + label(244, 112, "끝");
    });

  register("game", "소리와 움직임이 어긋날 때 (싱크, Audio Sync)",
    "발이 땅에 닿는 때에 소리 파일을 틀어도, 파일 앞이 비어 있으면 소리는 늦게 난다. 빈 곳을 자르면 함께 난다.",
    function () {
      return label(88, 16, "발이 닿는 때") + path("M88 24V118", "dev-dashed") +
        label(36, 50, "전") + box(88, 32, 44, 28, "dev-alert") + label(110, 50, "빈 곳") + box(132, 32, 70, 28) + label(167, 50, "발소리") + label(238, 50, "늦음") +
        label(36, 100, "뒤") + box(88, 82, 70, 28, "dev-accent") + label(123, 100, "발소리") + label(238, 100, "함께");
    });

  register("media", "이어 붙일 컷이 모자랄 때 (커버리지, Coverage)",
    "같은 사람을 넓게, 가운데, 가깝게 찍고 손도 따로 찍는다. 말을 자른 곳은 손 화면으로 덮는다.",
    function () {
      return [[10, "넓게"], [78, "가운데"], [146, "가깝게"], [214, "손"]].map(function (shot, index) {
        var x = shot[0] + 28;
        return box(shot[0], 14, 56, 42, index === 3 ? "dev-accent" : "") + label(x, 72, shot[1]) +
          (index === 0 ? ring(x, 36, 3) + path("M" + x + " 39v11") : index === 1 ? ring(x, 30, 6) + path("M" + (x - 9) + " 56v-10q9 -9 18 0v10") :
            index === 2 ? ring(x, 36, 14) : path("M" + (x - 12) + " 48V34h4v-10h5v10h5v-7h5v7h5v14Z", "dev-accent"));
      }).join("") +
        box(30, 88, 80, 22) + label(70, 103, "말") + box(110, 88, 50, 22, "dev-accent") + label(135, 103, "손") + box(160, 88, 90, 22) + label(205, 103, "말") +
        label(140, 131, "자른 곳을 손 화면으로 덮는다");
    });

  register("media", "반짝이는 상품 찍기 (반사 다루기, Controlling Reflections)",
    "조명을 바로 비추면 텀블러에 날카로운 점이 비친다. 사이에 흰 천을 두면 부드러운 띠가 비친다.",
    function () {
      return label(68, 16, "바로 비추면") + ring(24, 62, 9) + arrow(38, 62, 66) + box(76, 32, 36, 62) + path("M84 58l10 10 M94 58l-10 10 M89 55v16 M81 63h16", "dev-alert") + label(68, 116, "날카로운 점") +
        label(210, 16, "흰 천을 두면") + ring(158, 62, 9) + path("M186 30v66", "dev-accent") + label(186, 110, "천") + arrow(194, 62, 216) + box(226, 32, 36, 62) + path("M234 40v46 M238 40v46", "dev-accent") + label(228, 130, "부드러운 띠");
    });
})();
