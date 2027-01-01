/* 05c-guide-modal.js — Dictionary-aware 3-minute usage guide modal */
(function () {
  "use strict";

  var app = window.UXDictApp;
  if (!app || typeof app.registerModule !== "function") return;

  var GUIDES = {
    ux: {
      label: "UX/UI 사전",
      title: "UX/UI 사전 3분 사용법",
      subtitle: "화면 설계·리뷰·프롬프트 작성에 실무 용어를 정확히 골라 쓰는 흐름",
      steps: [
        {
          num: "1",
          title: "설계 6단계와 상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "필터의 개발 단계(문제 → 흐름 → 뼈대 → 토큰 → 스펙 → 구현)나 검색창에 \"메뉴에서 어디로 가야 할지 모르겠어\"처럼 평소 말을 입력하면 알맞은 UX/UI 카드를 바로 찾아줍니다."
        },
        {
          num: "2",
          title: "도식·인터랙티브 랩으로 동작 체감하기",
          body: "각 카드의 시각 도식과 110개 인터랙티브 랩·미니 UI를 직접 조작해 상태 전환, 여백, 레이아웃 차이를 눈으로 확인하세요."
        },
        {
          num: "3",
          title: "프롬프트 장바구니(+ 담기)로 요구사항 묶기",
          body: "필요한 용어를 '+ 담기'로 모으면 AI나 협업자에게 바로 전달할 수 있는 UX 스펙 프롬프트가 자동으로 조합됩니다."
        },
        {
          num: "4",
          title: "언어화 연습 모드로 실무 표현 익히기",
          body: "오른쪽 위 메뉴의 '언어화 연습'을 누르면 상황 문장을 보고 알맞은 용어를 고르는 4지선다 퀴즈를 풀 수 있습니다."
        }
      ],
      examples: [
        {
          situation: "메뉴에서 환불 정책을 어디서 찾아야 할지 모르겠어",
          term: "IA (정보 구조)",
          dictId: "ux",
          id: "ch01-01-ia-information-architecture"
        },
        {
          situation: "상품 선택부터 주문 확인까지 화면을 어떻게 이어야 할까",
          term: "User Flow (사용자 흐름)",
          dictId: "ux",
          id: "ch01-02-user-flow"
        },
        {
          situation: "처음 들어온 사람에게 아직 항목이 없고 뭘 하면 되는지 알려주고 싶어",
          term: "Empty State (빈 상태)",
          dictId: "ux",
          id: "ch05-01-empty-state"
        }
      ]
    },
    dev: {
      label: "개발 사전",
      title: "개발 사전 3분 사용법",
      subtitle: "비개발자가 AI 코딩 에이전트에게 정확히 지시하는 실전 흐름",
      steps: [
        {
          num: "1",
          title: "상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "정확한 용어를 몰라도 괜찮습니다. \"배포 뒤 오류가 늘었어\", \"아까 걸로 돌려놔\"처럼 평소 말이나 구어체 별칭을 입력하면 가장 가까운 카드와 비슷한 이웃 말을 찾아줍니다."
        },
        {
          num: "2",
          title: "카드 읽고 지시 고치기",
          body: "카드의 '이렇게 말하면'(나쁜 지시·결과)과 '이렇게 말하세요'(좋은 지시)를 나란히 비교하세요. '헷갈리는 말'로 비슷한 용어를 구분하고, 'AI 프롬프트 미리보기'는 바로 복사해 쓸 수 있습니다."
        },
        {
          num: "3",
          title: "인터랙티브 랩으로 개념 체감하기",
          body: "리베이스·스쿼시, 트랜잭션 롤백, 단계적 롤아웃·킬 스위치, 가드레일 등 14개 핵심 개발 카드에는 직접 조작해 보는 미니 랩이 들어 있습니다."
        },
        {
          num: "4",
          title: "언어화 연습 모드로 실무 표현 익히기",
          body: "오른쪽 위 메뉴의 '언어화 연습'을 누르면 상황 문장을 보고 알맞은 용어를 고르는 4지선다 퀴즈를 풀 수 있습니다. 헷갈리는 말이 오답 보기로 출제되어 실전 구분력을 기릅니다."
        }
      ],
      examples: [
        {
          situation: "배포 뒤 오류가 늘었는데 빨리 되돌리고 싶어",
          term: "롤백 (Rollback)",
          dictId: "dev",
          id: "dev:롤백 (Rollback)"
        },
        {
          situation: "AI가 요청한 버그 말고 주변 코드까지 다 고쳐 놨어",
          term: "최소 변경 (Minimal Change)",
          dictId: "dev",
          id: "dev:최소 변경 (Minimal Change)"
        },
        {
          situation: "외부 API 키를 코드에 바로 넣으려는데 유출될까 불안해",
          term: "시크릿 (.env / Secret)",
          dictId: "dev",
          id: "dev:시크릿 (.env / Secret)"
        }
      ]
    },
    research: {
      label: "리서치 사전",
      title: "리서치 사전 3분 사용법",
      subtitle: "질문 세우기부터 출처 검증·종합·재검토까지 조사 지시를 정확히 쓰는 흐름",
      steps: [
        {
          num: "1",
          title: "조사 5단계와 상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "필터의 상황 순서(질문·출처 → 찾기·거르기 → 검증·정제 → 종합·기록 → 다시 보기)에서 지금 막힌 순간을 고르거나 평소 말로 검색해 알맞은 카드를 찾으세요."
        },
        {
          num: "2",
          title: "도식과 '이렇게 말하면 / 말하세요' 비교하기",
          body: "65개 리서치 카드의 도식으로 조사 절차를 한눈에 보고, 모호한 요청을 구체적인 조사 지시로 고치는 예문을 바로 참고하세요."
        },
        {
          num: "3",
          title: "근거 기준과 출처 표기 점검하기",
          body: "카드 상세에서 '헷갈리는 말'로 비슷한 조사 개념을 구분하고, '예시 · 사례'와 '예시 · 구성 예문'의 차이를 확인하며 인용·검증 기준을 세우세요."
        },
        {
          num: "4",
          title: "언어화 연습 모드로 조사 표현 익히기",
          body: "오른쪽 위 메뉴의 '언어화 연습'에서 리서치 사전을 선택하면 실제 조사 난관 문장을 보고 정확한 용어를 고르는 퀴즈를 풀 수 있습니다."
        }
      ],
      examples: [
        {
          situation: "조사할 주제는 있는데 뭘 물어봐야 할지 모르겠어",
          term: "리서치 퀘스천 (Research Question)",
          dictId: "research",
          id: "research:리서치 퀘스천 (Research Question)"
        },
        {
          situation: "처음 보는 사이트 글을 공유하려는데 괜찮을까",
          term: "시프트 (SIFT)",
          dictId: "research",
          id: "research:시프트 (SIFT)"
        },
        {
          situation: "예전 보고서의 참고 링크가 오류 페이지로 열려",
          term: "링크 부식 (Link Rot)",
          dictId: "research",
          id: "research:링크 부식 (Link Rot)"
        }
      ]
    },
    planning: {
      label: "기획 사전",
      title: "기획 사전 3분 사용법",
      subtitle: "무엇을 할지, 어디까지 할지, 잘됐는지 볼 기준을 정하는 흐름",
      steps: [
        {
          num: "1",
          title: "상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "\"무엇부터 할지 모르겠어\"처럼 막힌 일을 평소 말로 적으면 맞는 카드를 찾아 줍니다."
        },
        {
          num: "2",
          title: "만들기 전에 정할 것을 문장으로 적기",
          body: "카드의 '이렇게 말하면 / 이렇게 말하세요'를 견주어, 만들어 달라는 말 대신 무엇을 알아보고 무엇을 뺄지 적으세요."
        },
        {
          num: "3",
          title: "함께 살필 상황으로 이어 보기",
          body: "정한 것을 화면으로 그리거나 개발에 맡길 때 볼 카드가 UX/UI 사전과 개발 사전으로 이어집니다."
        }
      ],
      examples: [
        {
          situation: "만들기 전에 정말 필요한 기능인지 확인하고 싶어",
          term: "디스커버리 (Discovery)",
          dictId: "planning",
          id: "planning:디스커버리 (Discovery)"
        },
        {
          situation: "하고 싶은 기능이 많은데 무엇부터 만들어야 할지 모르겠어",
          term: "우선순위 정하기 (Prioritisation)",
          dictId: "planning",
          id: "planning:우선순위 정하기 (Prioritisation)"
        },
        {
          situation: "만들고 나서 잘됐는지 무엇으로 봐야 할지 모르겠어",
          term: "성공 지표 (Success Metrics)",
          dictId: "planning",
          id: "planning:성공 지표 (Success Metrics)"
        }
      ]
    },
    visibility: {
      label: "검색 노출 사전",
      title: "검색 노출 사전 3분 사용법",
      subtitle: "검색과 AI 답변에서 찾히게 하고, 들어온 사람이 할 일을 마치게 하는 흐름",
      steps: [
        {
          num: "1",
          title: "다섯 말부터 구별하기",
          body: "SEO, AEO, GEO, AIO, SXO 카드의 '헷갈리는 말'을 견주어 지금 필요한 일이 어느 쪽인지 고르세요."
        },
        {
          num: "2",
          title: "상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "\"구글에 우리 사이트가 안 나와\"처럼 막힌 일을 평소 말로 적으면 맞는 카드를 찾아 줍니다."
        },
        {
          num: "3",
          title: "어느 회사의 규칙인지, 언제 확인했는지 보기",
          body: "검색 서비스의 규칙은 자주 바뀝니다. 카드의 '실무 기준'에 적힌 회사와 확인한 날짜를 보고, 링크에서 지금 규칙을 다시 확인하세요."
        }
      ],
      examples: [
        {
          situation: "검색에 잘 나오게 하고 싶은데 무엇부터 해야 할지 모르겠어",
          term: "SEO (Search Engine Optimization)",
          dictId: "visibility",
          id: "visibility:SEO (Search Engine Optimization)"
        },
        {
          situation: "새로 만든 홈페이지가 구글과 네이버에서 검색이 안 돼",
          term: "색인 (Indexing)",
          dictId: "visibility",
          id: "visibility:색인 (Indexing)"
        },
        {
          situation: "챗GPT한테 물어보면 우리 회사를 모른다고 해",
          term: "GEO (Generative Engine Optimization)",
          dictId: "visibility",
          id: "visibility:GEO (Generative Engine Optimization)"
        }
      ]
    },
    ai: {
      label: "AI 활용 사전",
      title: "AI 활용 사전 3분 사용법",
      subtitle: "AI가 이상하게 답하는 까닭을 알고, 알아듣게 시키고, 비용과 안전을 챙기는 흐름",
      steps: [
        {
          num: "1",
          title: "이상한 답의 이름부터 찾기",
          body: "맞장구만 치는지, 옛날 소식만 아는지, 앞에 한 말을 놓치는지에 따라 할 일이 다릅니다. 1장 카드에서 겪는 일과 같은 것을 고르세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'를 내 일로 바꾸기",
          body: "좋은 지시의 가게, 문서, 숫자를 내 상황으로 바꿔 쓰는 AI에 붙여 넣으세요. AI의 답은 같은 지시에도 달라질 수 있으니 결과는 꼭 확인하세요."
        },
        {
          num: "3",
          title: "자료를 넣기 전에 확인하기",
          body: "회사 문서나 개인정보를 넣기 전에 회사 규칙과 서비스의 학습 설정을 먼저 보세요. 어느 회사의 설명인지와 확인한 날짜는 카드의 '실무 기준'에 있습니다."
        }
      ],
      examples: [
        {
          situation: "내 말이 틀렸는데도 AI가 맞다고만 해",
          term: "비위 맞추기 (Sycophancy)",
          dictId: "ai",
          id: "ai:비위 맞추기 (Sycophancy)"
        },
        {
          situation: "대화가 길어지니까 AI가 처음에 한 말을 잊어버려",
          term: "긴 대화에서 놓치기 (Context Rot)",
          dictId: "ai",
          id: "ai:긴 대화에서 놓치기 (Context Rot)"
        },
        {
          situation: "우리 회사 문서를 보고 AI가 답하게 하고 싶어",
          term: "RAG (Retrieval-Augmented Generation)",
          dictId: "ai",
          id: "ai:RAG (Retrieval-Augmented Generation)"
        }
      ]
    },
    marketing: {
      label: "광고·마케팅 사전",
      title: "광고·마케팅 사전 3분 사용법",
      subtitle: "무엇을 말할지 정하고, 광고를 돌리고, 쓴 돈의 성과를 읽는 흐름",
      steps: [
        {
          num: "1",
          title: "어디서 막혔는지부터 고르기",
          body: "보는 사람이 없는지, 와서 사지 않는지, 어디서 왔는지 모르는지에 따라 할 일이 다릅니다. 겪는 일과 같은 상황 문장이 있는 카드를 여세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 내 숫자 넣기",
          body: "좋은 지시의 광고비, 방문, 구매 숫자를 내 것으로 바꿔 쓰는 AI에 붙여 넣으세요. 숫자마다 기간과 세는 방법을 함께 적으면 엉뚱한 비교를 줄일 수 있습니다."
        },
        {
          num: "3",
          title: "돈을 쓰기 전에 원문 확인하기",
          body: "광고 회사의 화면과 규칙은 자주 바뀝니다. 어느 회사의 설명인지와 확인한 날짜는 카드의 '실무 기준'에 있습니다. 후기 광고는 최신 심사지침을 꼭 확인하세요."
        }
      ],
      examples: [
        {
          situation: "들어오는 사람은 많은데 사는 사람이 없어",
          term: "전환율 (Conversion Rate)",
          dictId: "marketing",
          id: "marketing:전환율 (Conversion Rate)"
        },
        {
          situation: "광고비 쓴 만큼 벌고 있는지 모르겠어",
          term: "광고비 대비 매출 (ROAS)",
          dictId: "marketing",
          id: "marketing:광고비 대비 매출 (ROAS)"
        },
        {
          situation: "인스타에서 온 사람인지 카톡에서 온 사람인지 구분이 안 돼",
          term: "UTM 꼬리표 (UTM Parameters)",
          dictId: "marketing",
          id: "marketing:UTM 꼬리표 (UTM Parameters)"
        }
      ]
    },
    game: {
      label: "게임 제작 사전",
      title: "게임 제작 사전 3분 사용법",
      subtitle: "재미를 만들고, 움직임과 충돌을 바로잡고, 느려짐과 출시를 챙기는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "원인을 몰라도 됩니다. '총알이 벽을 뚫고 지나가', '때려도 때린 느낌이 안 나'처럼 화면에서 보이는 일을 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 엔진과 버전 넣기",
          body: "좋은 지시에서 쓰는 엔진과 버전, 2D인지 3D인지, 보이는 증상을 내 것으로 바꿔 AI에 붙여 넣으세요. 버전을 빼면 AI가 다른 버전의 방법을 답할 수 있습니다."
        },
        {
          num: "3",
          title: "한 번에 하나만 고치고 직접 해 보기",
          body: "여러 곳을 한꺼번에 고치면 무엇이 나아졌는지 알 수 없습니다. 하나를 고칠 때마다 실제 기기에서 다시 해 보세요. 고치기 전에는 프로젝트를 백업하세요."
        }
      ],
      examples: [
        {
          situation: "컴퓨터가 좋으면 캐릭터가 더 빨리 움직여",
          term: "델타 타임 (Delta Time)",
          dictId: "game",
          id: "game:델타 타임 (Delta Time)"
        },
        {
          situation: "처음엔 재밌는데 십 분만 지나면 할 게 없어져",
          term: "핵심 루프 (Core Loop)",
          dictId: "game",
          id: "game:핵심 루프 (Core Loop)"
        },
        {
          situation: "게임이 느린데 어디가 문제인지 모르겠어",
          term: "프로파일링 (Profiling)",
          dictId: "game",
          id: "game:프로파일링 (Profiling)"
        }
      ]
    },
    unity: {
      label: "유니티 사전",
      title: "유니티 사전 3분 사용법",
      subtitle: "물체와 코드를 잇고, 차례를 맞추고, 보이는 방식과 용량을 정하는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "'에셋을 가져왔더니 전부 분홍색으로 보여', '널 레퍼런스 오류가 자꾸 나'처럼 유니티에서 보이는 일을 적으세요. 오류 글의 영어를 그대로 붙여도 됩니다."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 내 버전 넣기",
          body: "좋은 지시에서 유니티 버전, 2D인지 3D인지, 보이는 증상을 내 것으로 바꿔 AI에 붙여 넣으세요. 버전마다 메뉴와 이름이 달라서, 버전을 빼면 AI가 다른 방법을 답할 수 있습니다."
        },
        {
          num: "3",
          title: "백업한 뒤 하나씩 고치기",
          body: "파일을 바꾸기 전에 프로젝트를 백업하세요. 어느 엔진에서나 쓰는 말은 게임 제작 사전에 있습니다."
        }
      ],
      examples: [
        {
          situation: "3초 기다렸다가 문이 열리게 하고 싶은데 게임이 멈춰",
          term: "코루틴 (Coroutine)",
          dictId: "unity",
          id: "unity:코루틴 (Coroutine)"
        }
      ]
    },
    godot: {
      label: "고도 사전",
      title: "고도 사전 3분 사용법",
      subtitle: "씬을 나누고 이어서, 움직임과 충돌을 맞추고, 내보낸 파일까지 확인하는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "'내 총알에 내가 맞아', '화면을 넘기면 점수가 0으로 돌아가'처럼 고도에서 보이는 일을 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 내 버전 넣기",
          body: "좋은 지시에서 고도 버전, 2D인지 3D인지, 보이는 증상을 내 것으로 바꿔 AI에 붙여 넣으세요. 버전마다 메뉴와 이름이 달라서, 버전을 빼면 AI가 다른 방법을 답할 수 있습니다."
        },
        {
          num: "3",
          title: "백업한 뒤 하나씩 고치기",
          body: "파일을 바꾸기 전에 프로젝트를 백업하세요. 어느 엔진에서나 쓰는 말은 게임 제작 사전에 있습니다."
        }
      ],
      examples: [
        {
          situation: "내 총알에 내가 맞아",
          term: "충돌 레이어와 마스크 (Collision Layer / Mask)",
          dictId: "godot",
          id: "godot:충돌 레이어와 마스크 (Collision Layer / Mask)"
        }
      ]
    },
    unreal: {
      label: "언리얼 사전",
      title: "언리얼 사전 3분 사용법",
      subtitle: "블루프린트를 짜고 이어서, 필요한 것만 불러오고, 패키징까지 확인하는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "'에디터에서는 보이던 게 패키징하면 안 보여', '내 화면에서는 문이 열렸는데 친구 화면에서는 닫혀 있어'처럼 언리얼에서 보이는 일을 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 내 버전 넣기",
          body: "좋은 지시에서 언리얼 버전, 2D인지 3D인지, 보이는 증상을 내 것으로 바꿔 AI에 붙여 넣으세요. 버전마다 메뉴와 이름이 달라서, 버전을 빼면 AI가 다른 방법을 답할 수 있습니다."
        },
        {
          num: "3",
          title: "백업한 뒤 하나씩 고치기",
          body: "파일을 바꾸기 전에 프로젝트를 백업하세요. 어느 엔진에서나 쓰는 말은 게임 제작 사전에 있습니다."
        }
      ],
      examples: [
        {
          situation: "에디터에서는 보이던 게 패키징하면 안 보여",
          term: "쿠킹과 패키징 (Cooking / Packaging)",
          dictId: "unreal",
          id: "unreal:쿠킹과 패키징 (Cooking / Packaging)"
        }
      ]
    },
    media: {
      label: "이미지·영상 만들기 사전",
      title: "이미지·영상 만들기 사전 3분 사용법",
      subtitle: "바라는 그림을 얻고, 나누고 색을 맞춰, 움직이게 해 내보내는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "이름을 몰라도 됩니다. '같은 주인공인데 그림마다 얼굴이 달라', '자막을 다 읽기도 전에 넘어가'처럼 눈에 보이는 일을 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 지킬 것과 바꿀 것 넣기",
          body: "좋은 지시에서 그대로 둘 것, 바꿀 것, 쓸 곳의 크기를 내 것으로 바꿔 AI에 붙여 넣으세요. 바꿀 것만 적으면 마음에 들던 부분까지 달라질 수 있습니다."
        },
        {
          num: "3",
          title: "원본을 남기고 나란히 견주기",
          body: "고치기 전의 파일을 따로 두고, 고친 것과 나란히 놓고 보세요. 남의 그림을 참고로 쓸 때는 써도 되는지 먼저 확인하세요."
        }
      ],
      examples: [
        {
          situation: "같은 주인공인데 그림마다 얼굴이 다른 사람이 돼",
          term: "여러 장의 일관성 (Consistency)",
          dictId: "media",
          id: "media:여러 장의 일관성 (Consistency)"
        },
        {
          situation: "자막을 다 읽기도 전에 다음 화면으로 넘어가",
          term: "장면 길이 (Shot Duration)",
          dictId: "media",
          id: "media:장면 길이 (Shot Duration)"
        }
      ]
    },
    "local-ai": {
      label: "로컬 AI 모델 사전",
      title: "로컬 AI 모델 사전 3분 사용법",
      subtitle: "내 컴퓨터에 맞는 모델을 고르고, 막힌 설정을 풀고, 다른 프로그램과 잇는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "이름을 몰라도 됩니다. '답이 문장 중간에서 끊겨', '모델을 켜니까 메모리가 부족하대'처럼 보이는 일을 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 내 컴퓨터 넣기",
          body: "좋은 지시에서 GPU 메모리, 모델 이름, 하려는 일을 내 것으로 바꿔 AI에 붙여 넣으세요. 컴퓨터를 빼면 돌아가지 않는 모델을 권할 수 있습니다."
        },
        {
          num: "3",
          title: "설정은 하나씩 바꾸고 재기",
          body: "한꺼번에 바꾸면 무엇이 나아졌는지 알 수 없습니다. 하나를 바꿀 때마다 같은 질문으로 다시 해 보세요."
        }
      ],
      examples: [
        {
          situation: "답이 문장 중간에서 뚝 끊겨",
          term: "출력 한도 (Max Output Tokens)",
          dictId: "local-ai",
          id: "local-ai:출력 한도 (Max Output Tokens)"
        },
        {
          situation: "모델이 너무 커서 내 컴퓨터에 안 들어가",
          term: "양자화 (Quantization)",
          dictId: "local-ai",
          id: "local-ai:양자화 (Quantization)"
        }
      ]
    },
    computer: {
      label: "내 컴퓨터·기기 사전",
      title: "내 컴퓨터·기기 사전 3분 사용법",
      subtitle: "안 켜지는 까닭을 찾고, 고친 것이 보이는지 확인하고, 지우기 전에 살피는 흐름",
      steps: [
        {
          num: "1",
          title: "보이는 일 그대로 찾기",
          body: "'껐는데 작업 관리자에 남아 있어', '고쳤다는데 내 화면은 그대로야'처럼 보이는 일을 적으세요. 오류 글을 그대로 붙여도 됩니다."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'에 하지 말 것 넣기",
          body: "좋은 지시에서 파일과 프로그램 이름을 내 것으로 바꿔 AI에 붙여 넣으세요. 지우거나 끄기 전에 먼저 보여 달라는 말은 남겨 두세요."
        },
        {
          num: "3",
          title: "백업하고 하나씩 하기",
          body: "지우거나 줄이기 전에 중요한 파일을 다른 곳에 복사하세요. 한 단계마다 정말 풀렸는지 확인하세요."
        }
      ],
      examples: [
        {
          situation: "고쳤다는데 내 화면에서는 달라진 게 없어",
          term: "강력 새로고침 (Hard Refresh)",
          dictId: "computer",
          id: "computer:강력 새로고침 (Hard Refresh)"
        },
        {
          situation: "파일을 지우려는데 다른 프로그램에서 열려 있다고 해",
          term: "사용 중인 파일 (File in Use)",
          dictId: "computer",
          id: "computer:사용 중인 파일 (File in Use)"
        }
      ]
    },
    privacy: {
      label: "개인정보·프라이버시 사전",
      title: "개인정보·프라이버시 사전 3분 사용법",
      subtitle: "처음부터 안전하게 설계하고, 공정하게 동의를 받고, 눈속임과 권한 구멍을 점검하는 흐름",
      steps: [
        {
          num: "1",
          title: "막힌 화면 상황 그대로 찾기",
          body: "'마케팅 동의 기본 체크해도 되나요', '거절 버튼을 숨겨도 되나요'처럼 기획·화면에서 헷갈리는 말을 그대로 적으세요."
        },
        {
          num: "2",
          title: "카드의 '이렇게 말하세요'로 기본값 못박기",
          body: "좋은 지시에서 비공개 기본값, 짧은 만료, 거절 버튼 동등 배치 같은 조건을 내 화면에 맞게 바꿔 AI에 넘기세요."
        },
        {
          num: "3",
          title: "실제 코드와 공식 원문으로 다시 확인하기",
          body: "화면만 숨기지 않고 서버 권한과 삭제 규칙이 맞는지 점검하고, 실제 약관·법령 판단은 공식 원문과 전문가 확인을 거치세요."
        }
      ],
      examples: [
        {
          situation: "마케팅 수신 동의 체크박스를 기본으로 켜 두면 안 되나요",
          term: "명시적 동의 · 옵트인/옵트아웃 (Opt-in / Opt-out)",
          dictId: "privacy",
          id: "privacy:명시적 동의 · 옵트인/옵트아웃 (Opt-in / Opt-out)"
        },
        {
          situation: "기획서에는 30일 뒤 삭제라고 썼는데 실제 서버에 그대로 남아 있었어요",
          term: "권한 범위 점검 · 추적성 (Permission Audit)",
          dictId: "privacy",
          id: "privacy:권한 범위 점검 · 추적성 (Permission Audit)"
        }
      ]
    },
    "contract-tax": {
      label: "계약·세금 사전",
      title: "계약·세금 사전 3분 사용법",
      subtitle: "남의 것을 쓰고, 일을 맡기고, 돈을 줄 때 무엇을 먼저 확인할지 찾는 흐름",
      steps: [
        {
          num: "1",
          title: "막힌 일을 그대로 적기",
          body: "'무료 글꼴을 로고에 써도 돼?', '프리랜서한테 돈 줄 때 세금을 얼마나 떼?'처럼 헷갈리는 말을 그대로 적으세요."
        },
        {
          num: "2",
          title: "내 사정을 넣어 AI에 묻기",
          body: "카드의 좋은 지시에서 누가, 누구에게, 언제, 얼마를 내 사정으로 바꾸고, 근거가 된 조항을 함께 적어 달라고 하세요."
        },
        {
          num: "3",
          title: "공식 원문의 날짜 확인하기",
          body: "법과 세율은 바뀝니다. 카드에 적힌 확인 날짜를 보고 공식 원문을 다시 연 뒤, 돈이 걸린 일은 전문가에게 확인하세요."
        }
      ],
      examples: [
        {
          situation: "무료 글꼴을 로고에 써도 돼?",
          term: "글꼴·그림을 써도 되는 범위 (Usage Rights)",
          dictId: "contract-tax",
          id: "contract-tax:글꼴·그림을 써도 되는 범위 (Usage Rights)"
        },
        {
          situation: "프리랜서한테 돈 줄 때 세금을 얼마나 떼?",
          term: "외주비에서 세금 떼기 (원천징수, Withholding Tax)",
          dictId: "contract-tax",
          id: "contract-tax:외주비에서 세금 떼기 (원천징수, Withholding Tax)"
        }
      ]
    },
    test: {
      label: "테스트 사전",
      title: "테스트 사전 3분 사용법",
      subtitle: "지킬 기준 못박기부터 실패 확인·수정 재검증까지 테스트를 지시하는 흐름",
      steps: [
        {
          num: "1",
          title: "검증 6단계와 상황 검색으로 용어 찾기 (/ 키나 검색창)",
          body: "필터의 상황 순서(지킬 기준 → 깨질 곳 찾기 → 시험 설계 → 시험하기 → 판정·보고 → 고친 뒤 다시 확인)에서 현재 막힌 지점을 골라 해당 카드를 추려보세요."
        },
        {
          num: "2",
          title: "지킬 기준과 기대 결과를 문장으로 고정하기",
          body: "카드의 '이렇게 말하면 / 이렇게 말하세요'를 비교해 \"잘 되는지 봐줘\" 대신 불변 조건·기대 결과·실행 기록을 요구하는 지시로 바꾸세요."
        },
        {
          num: "3",
          title: "판정 보류와 수정 확인 기준 구분하기",
          body: "응답이 끊겼을 때 섣불리 실패로 단정하지 않고 판정 보류로 기록하거나, 버그 수정 뒤 원래 기능까지 함께 확인하는 기준을 카드로 익히세요."
        },
        {
          num: "4",
          title: "언어화 연습 모드로 테스트 표현 익히기",
          body: "오른쪽 위 메뉴의 '언어화 연습'에서 테스트 사전을 선택해 장애·검증 상황 문장을 정확한 테스트 용어로 바꾸는 연습을 할 수 있습니다."
        }
      ],
      examples: [
        {
          situation: "저장 버튼을 두 번 눌렀어. 같은 기록이 두 개 생기면 안 돼",
          term: "불변 조건 (Invariant)",
          dictId: "test",
          id: "test:불변 조건 (Invariant)"
        },
        {
          situation: "두 번 누르거나 저장 중에 화면을 나가면 어디부터 봐야 할까?",
          term: "리스크 기반 테스트 (Risk-Based Testing)",
          dictId: "test",
          id: "test:리스크 기반 테스트 (Risk-Based Testing)"
        },
        {
          situation: "중복 저장을 고쳤대. 실패했던 경우와 정상 저장 모두 확인하고 싶어",
          term: "수정 확인 테스트 (Confirmation Testing)",
          dictId: "test",
          id: "test:수정 확인 테스트 (Confirmation Testing)"
        }
      ]
    }
  };

  function initGuide(appInstance) {
    var trigger = document.getElementById("guide-trigger");
    if (!trigger) return;

    var modal = document.createElement("div");
    modal.id = "guide-modal";
    modal.className = "dm-backdrop";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "guide-modal-title");

    var panel = document.createElement("div");
    panel.className = "dm-panel";
    modal.appendChild(panel);
    document.body.appendChild(modal);

    var esc = appInstance.escapeHtml;

    function getActiveGuide() {
      var dictId = appInstance.getContextDictionary().id;
      return GUIDES[dictId] || GUIDES.dev;
    }

    function syncTrigger() {
      var g = getActiveGuide();
      trigger.setAttribute("aria-label", g.label + " 사용법 열기");
      trigger.setAttribute("title", g.title + " 보기");
    }

    function renderGuide() {
      var g = getActiveGuide();

      var stepsHtml = g.steps.map(function (s) {
        return '<div class="dm-step">' +
          '<span class="dm-step-n">' + s.num + "</span>" +
          '<div><div style="font-size:14px;font-weight:700;margin-bottom:3px">' + esc(s.title) + "</div>" +
          '<p style="margin:0;font-size:13px;line-height:1.5;opacity:.88">' + esc(s.body) + "</p></div></div>";
      }).join("");

      var exHtml = g.examples.map(function (ex, idx) {
        return '<button type="button" data-g-example="' + idx + '" class="dm-ex">' +
          '<span style="font-size:13px">“' + esc(ex.situation) + '”</span>' +
          '<strong style="font-size:12px;white-space:nowrap;color:var(--primary,#2563eb)">' + esc(ex.term) + " →</strong></button>";
      }).join("");

      panel.innerHTML =
        '<div class="dm-head">' +
        '<div><h2 id="guide-modal-title" class="dm-title">' + esc(g.title) + "</h2>" +
        '<p class="dm-sub">' + esc(g.subtitle) + "</p></div>" +
        '<button type="button" data-g-close class="icon-btn" aria-label="사용법 닫기">✕</button></div>' +
        '<div class="dm-grid" style="margin-bottom:16px">' + stepsHtml + "</div>" +
        '<div style="margin-bottom:16px"><h3 style="margin:0 0 8px;font-size:14px">자주 쓰는 상황별 빠른 시작 (클릭하면 카드가 열립니다)</h3>' +
        '<div class="dm-grid">' + exHtml + "</div></div>" +
        '<div class="dm-foot">' +
        '<button type="button" data-g-practice class="uxlab-btn">언어화 연습 바로 시작</button>' +
        '<button type="button" data-g-close class="uxlab-btn is-active">닫기</button></div>';

      panel.querySelectorAll("[data-g-close]").forEach(function (btn) {
        btn.addEventListener("click", close);
      });

      panel.querySelectorAll("[data-g-example]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var ex = g.examples[Number(btn.getAttribute("data-g-example"))];
          if (!ex) return;
          close();
          appInstance.openCard(appInstance.getEntryById(ex.id));
        });
      });

      var practiceBtn = panel.querySelector("[data-g-practice]");
      if (practiceBtn) {
        practiceBtn.addEventListener("click", function () {
          close();
          var pt = document.getElementById("practice-trigger");
          if (pt) pt.click();
        });
      }
    }

    function syncBodyScrollLock() {
      var anyOpen = Boolean(document.querySelector(".dm-backdrop:not([hidden])"));
      document.body.classList.toggle("is-modal-open", anyOpen);
    }

    function close() {
      modal.hidden = true;
      modal.style.display = "none";
      syncBodyScrollLock();
      document.getElementById("more-btn").focus();
    }

    function open() {
      renderGuide();
      modal.hidden = false;
      modal.style.display = "flex";
      syncBodyScrollLock();
      var firstBtn = panel.querySelector("[data-g-close]");
      if (firstBtn) firstBtn.focus();
    }

    syncTrigger();
    if (typeof appInstance.subscribe === "function") {
      appInstance.subscribe(syncTrigger);
    }

    trigger.addEventListener("click", open);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Tab" && typeof appInstance.trapFocus === "function") {
        appInstance.trapFocus(panel, e);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
  }

  app.registerModule("guide", initGuide);
})();
