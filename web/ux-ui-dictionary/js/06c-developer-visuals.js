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
})();
