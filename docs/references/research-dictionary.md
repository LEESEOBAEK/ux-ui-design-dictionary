# 리서치 사전

예문은 리서치 사전 단계별 지도(`research-dictionary-scenes-2026-12-09.md`, Research Archive에서 9단계별로 모은 원문 발췌와 교차 검증 결과)를 바탕으로 정제했습니다. 숫자 데이터 분석(탐색, 분석, 시각화, 해석)은 이 사전의 범위 밖이고, 6장은 값을 뽑아 같은 형식으로 다듬는 데까지만 다룹니다. 법적 결론(합법·위법)은 적지 않습니다.

지시 비교의 출처 표시는 지도의 판정을 그대로 옮겼습니다. (사례)는 지도가 원문 발췌에서 확인한 지시나 방법입니다. 영어 원문은 원문을 두고 괄호에 뜻을 붙이거나 우리말로 옮겼습니다. (구성 예문)은 원문의 원칙에 맞춰 이 사전을 위해 지은 문장입니다. 지도에서 쌍의 한쪽만 원문에 있으면 그 한쪽만 (사례)로 적었습니다.

## 1. 질문 세우기

막히는 순간: "뭘 찾아야 할지 모르겠다." 찾기 전에 무엇을 물을지, 어디까지 볼지, AI에게 어떤 배경과 제약을 줄지 정하는 단계입니다.

**주요 1차 출처**
- [Cochrane Handbook Chapter 2: Determining the scope of the review and the questions it will address](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-02)
- [Cochrane Handbook Chapter 3: Defining the criteria for including studies](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-03)
- [Anthropic, Best practices for prompt engineering](https://claude.com/resources/articles/best-practices-for-prompt-engineering)
- [OpenAI, GPT-5.2 Prompting Guide](https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-2_prompting_guide)

### 리서치 퀘스천 (Research Question)

#### 정의
조사로 답할 내용을 한 문장으로 적은 질문.

#### 중요도
핵심

#### 상황 문장
- 조사할 주제는 있는데 뭘 물어봐야 할지 모르겠어
- 뭘 찾아야 할지 감이 안 와
- 조사 주제만 정했고 질문을 어떻게 만들어야 할지 모르겠어
- 교수님이 연구 질문을 한 문장으로 써 오래
- 조사로 뭘 알아내고 싶은 건지 한마디로 못 하겠어

#### 별칭
- 연구 질문
- 조사 질문

#### 지시 비교
- 나쁜 지시 (구성 예문): 전기차 배터리에 대해 조사해 줘.
  - 결과: 무엇에 답하려는지 없어 검색어를 고를 기준이 없고, 이미 아는 내용의 나열로 끝난다.
- 좋은 지시 (구성 예문): 찾기 전에 이 조사가 답할 질문을 한 문장으로 먼저 써 줘. 그 문장에 든 개념을 검색어 후보로 뽑아 줘.

#### 헷갈리는 말
- 가설 (Hypothesis) | 조사 전에 미리 내놓은 답 | 답을 정해 두고 맞는지 볼 땐 가설, 무엇을 물을지 정할 땐 리서치 퀘스천.

#### 함께 살필 상황
- 주제 좁히기 (Narrowing a Topic) | 질문이 너무 크면 답할 수 없는 크기가 된다
- 검색식 (Search String) | 좋은 질문에 든 개념이 그대로 검색 개념의 체크리스트가 된다
- 피코 (PICO) | 효과를 묻는 질문이면 네 조각으로 쪼개 검색할 수 있게 만든다
- 명확화 질문 (Clarifying Question) | 질문이 덜 정해졌으면 AI가 먼저 되묻게 한다
- UX/UI 사전 > JTBD (Jobs To Be Done) | 사용자가 무엇을 하려는지 묻는 UX 조사 질문은 UX/UI 사전이 다룬다

#### 실무 기준
[Murdoch University, Defining your review question](https://libguides.murdoch.edu.au/systematic/defining)은 좋은 질문이 검색에 넣을 주요 개념의 체크리스트가 된다고 쓴다("provides a checklist for the main concepts to be included in your search strategy"). 학위논문·보고서 질문을 고친 국내 사례는 아직 수집되지 않았다.

### 주제 좁히기 (Narrowing a Topic)

#### 정의
너무 넓은 주제를 측면·장소·시간 같은 기준 하나로 줄여 감당할 수 있는 크기로 만드는 일.

#### 중요도
핵심

#### 상황 문장
- 주제가 너무 크다는 말을 들었어
- 자료가 끝도 없이 나와서 어디서 멈출지 모르겠어
- 주제가 너무 넓대서 좁혀 오라는데 어떻게 좁혀
- 환경 문제로 쓰려는데 주제 범위가 너무 커
- 주제를 지역이나 나이로 잘라서 작게 만들고 싶어

#### 별칭
- 스코프
- 범위 좁히기

#### 지시 비교
- 나쁜 지시 (사례): 서아프리카 안의 무역 관계를 조사해 줘.
  - 결과: 선행 연구가 너무 많고 서로 엇갈려 감당할 수 없다.
- 부족한 지시 (구성 예문): 서아프리카 무역을 장소, 시간, 품목으로 한꺼번에 다 좁혀서 조사해 줘.
  - 결과: 좁히는 기준을 여러 개 겹치면 너무 좁아져 근거로 쓸 연구를 찾지 못한다.
- 좋은 지시 (사례): 장소를 좁혀서 니제르와 카메룬의 무역 관계를 조사해 줘.

#### 헷갈리는 말
- 포함 기준 (Eligibility Criteria) | 어떤 자료를 넣고 뺄지 미리 정한 조건 | 주제 자체를 줄일 땐 주제 좁히기, 줄인 주제 안에서 자료를 고를 규칙을 정할 땐 포함 기준.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 좁힌 주제를 답할 질문 한 문장으로 옮긴다
- 스크리닝 (Screening) | 넓은 질문은 포함 기준을 흔들고 거를 결과를 감당 못 하게 만든다
- 최신 정보 기간 지정 | 시간으로 좁힐 땐 '최근'을 처음부터 날짜로 못박는다
- 개발 사전 > 스코프 (Scope) | 작업 범위를 합의하는 말과 같은 생각을 조사 범위에 쓴다
- 개발 사전 > 스코프 크립 (Scope Creep) | 조사하다 범위가 슬금슬금 불어나는 것도 같은 문제다

#### 실무 기준
[USC Libraries, Narrowing a Topic Idea](https://libguides.usc.edu/writingguide/narrowtopic)는 측면·구성요소·방법론·장소·관계·시간·유형·조합 여덟 가지 중 하나를 먼저 적용하라고 한다. 여러 개를 겹치면 "your problem becomes too narrowly defined and you can't locate enough research or data to support your study"라고 쓴다. 예문의 서아프리카 → 니제르·카메룬 쌍은 이 가이드의 영어 예를 옮긴 것이다.

### 피코 (PICO)

#### 정의
효과를 묻는 질문을 대상·중재·비교·결과 네 조각으로 나누는 틀.

#### 중요도
알면 좋음

#### 상황 문장
- 이게 효과가 있나 알아보고 싶은데 어디서부터 찾을지 모르겠어
- 효과를 묻는 질문인데 검색어로 어떻게 옮길지 모르겠어
- 이 약이 저 약보다 효과가 있는지 비교하는 질문을 만들고 싶어
- 누구에게 무엇을 해서 효과가 있었는지 나눠서 질문을 적고 싶어
- 운동이 효과가 있는지 찾으려는데 질문을 어떻게 쪼개

#### 별칭
- 대상·중재·비교·결과

#### 지시 비교
- 나쁜 지시 (구성 예문): 명상이 효과가 있는지 찾아 줘.
  - 결과: 누구에게, 무엇과 비교해, 어떤 결과에 효과인지 없어 검색어와 고를 기준이 흩어진다.
- 좋은 지시 (구성 예문): 이 질문을 피코로 쪼개 줘. 대상, 무엇을 해 봤는지, 무엇과 비교하는지, 어떤 결과를 보는지 한 줄씩.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 쪼개기 전에 답할 질문 한 문장이 있어야 한다
- 포함 기준 (Eligibility Criteria) | 대상·중재·비교와 연구 유형이 그대로 포함 기준이 된다
- 검색식 (Search String) | 네 조각이 검색 개념이 되고, 조각마다 동의어를 OR로 묶는다
- 연구 묶어 비교 (Grouping) | 결과가 엇갈리면 같은 조각별로 묶어 본다

#### 맥락 예외
효과를 묻지 않는 질문(현황, 의견, 역사)에는 잘 맞지 않는다.

#### 실무 기준
[Cochrane Handbook 3장](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-03)은 대상·중재·비교와 연구 유형으로 포함 기준을 정하고, 결과는 포함 기준으로 거의 쓰지 않는다고 쓴다("It is rare to use outcomes as eligibility criteria").

### 포함 기준 (Eligibility Criteria)

#### 정의
어떤 자료를 넣고 뺄지 조사 전에 미리 정한 조건.

#### 중요도
핵심

#### 상황 문장
- 고르다 보니 마음에 드는 자료만 넣고 있는 것 같아
- 어떤 글을 넣고 뺄지 그때그때 바뀌어
- 어떤 논문을 넣고 어떤 논문을 뺄지 기준을 먼저 정하고 싶어
- 논문을 고르는 기준이 사람마다 달라서 넣었다 뺐다 해
- 몇 년도 글까지 넣을지 기준을 못 정하겠어

#### 별칭
- 포함·제외 기준
- 선정 기준

#### 지시 비교
- 나쁜 지시 (구성 예문): 괜찮은 자료만 골라서 정리해 줘.
  - 결과: '괜찮은'의 기준이 없어 고른 이유를 설명할 수 없고, 다시 고르면 결과가 달라진다.
- 좋은 지시 (구성 예문): 포함 기준이랑 제외 기준을 먼저 표로 정하고, 그 기준대로만 자료를 골라. 고른 글마다 어느 항목을 충족했는지 적어.

#### 헷갈리는 말
- 주제 좁히기 (Narrowing a Topic) | 주제 자체를 감당할 크기로 줄이는 일 | 주제가 너무 클 땐 주제 좁히기, 줄인 주제 안에서 넣고 뺄 규칙을 정할 땐 포함 기준.

#### 함께 살필 상황
- 피코 (PICO) | 대상·중재·비교와 연구 유형으로 기준을 세운다
- 스크리닝 (Screening) | 정한 기준으로 제목·초록을 거른다
- 제외 사유 (Reason for Exclusion) | 원문 판정에서 뺀 글에 기준 중 어디에 걸렸는지 붙인다
- 같은 기준으로 선별 | 어디서 찾은 글이든 같은 기준을 적용한다
- 개발 사전 > 인수 조건 (Acceptance Criteria) | 받아들일 조건을 일 시작 전에 정해 두는 같은 생각이다

#### 실무 기준
[Cochrane Handbook 3장](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-03)이 포함 기준을 정하는 법을 다룬다. [ThesisAI, 좋은 문헌 고찰 작성 방법](https://www.thesisai.io/ko/blog/how-to-write-a-literature-review/)(해외 도구 회사 해설의 한국어판)은 데이터베이스·키워드·포함·제외 기준·걸러 낸 수를 함께 적으라고 한다.

### 컨텍스트 (Context)

#### 정의
조사가 왜 필요한지, 누가 읽고 무엇을 정하려는지 지시에 함께 적는 배경 설명.

#### 중요도
핵심

#### 상황 문장
- AI한테 조사를 맡겼더니 뻔한 얘기만 돌아와
- 결과가 일반론이라 내 일에 못 쓰겠어
- AI한테 조사를 시킬 때 내 상황을 얼마나 알려 줘야 해
- AI가 내 회사 사정을 모르고 뻔한 조사 결과만 줘
- 누가 읽을 보고서인지 AI한테 말 안 했더니 결과가 엉뚱해

#### 별칭
- 맥락
- 딥 리서치 지시 5요소

#### 지시 비교
- 나쁜 지시 (사례): 탄소 포집 기술에 대해 알려줘.
  - 결과: 누구를 위한 무슨 판단인지 없어 기술 나열에 그친다.
- 좋은 지시 (사례): 당신은 국제에너지기구(IEA)의 에너지 정책 분석가입니다. 2025년 현재 상용화에 가장 근접한 탄소 포집 기술(CCUS) 3가지를 선정하고, 각 기술의 작동 원리, 경제성, 확장 가능성, 그리고 기술적 한계에 대해 정책 입안자들을 위한 보고서 형식으로 설명해주세요.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 배경과 함께 답할 질문 한 문장이 있어야 한다
- 제약 조건 (Constraints) | 배경을 준 뒤 하지 말 것도 못박는다
- 권위 있는 출처 우선 (Authoritative Sources) | 어떤 출처를 먼저 쓸지도 지시의 일부다
- 개발 사전 > 컨텍스트 (Context) / 컨텍스트 윈도우 | 같은 말이 개발 사전에서는 AI 입력 한도까지 가리킨다

#### 맥락 예외
개발 사전에서 컨텍스트 윈도우는 AI가 한 번에 처리하는 입력 한도를 말한다.

#### AI 프롬프트 미리보기
나는 [역할]이고, 이 조사로 [정할 일]을 정하려고 해. 읽을 사람은 [독자]야.
[기간·지역] 범위에서 [질문]을 조사하고, 결과는 [형식]으로 줘. 범위 밖 내용은 넣지 마.

#### 실무 기준
[지우미션, 딥 리서치용 프롬프트 작성 시 고려할 사항](https://web.archive.org/web/20260215135817/https://jiwumission.org/ai-deepresearch/)(2026년 2월 15일 보관본, 원래 글은 내려감)은 역할, 목표와 맥락, 작업 지시와 분석 틀, 결과물 형식, 범위와 제약의 다섯 요소를 들고 위 예문 쌍을 싣는다. [Anthropic, Best practices for prompt engineering](https://claude.com/resources/articles/best-practices-for-prompt-engineering)도 지시에 이유를 붙이면 모델이 더 잘 따른다고 쓴다.

### 제약 조건 (Constraints)

#### 정의
AI에게 쓰지 말 것, 지어내지 말 것, 억지로 하지 말 것을 못박는 지시.

#### 중요도
핵심

#### 상황 문장
- AI가 없는 이름이나 인용을 지어낼까 봐 걱정돼
- 내가 준 자료 말고 딴 데서 가져와 섞을까 봐 불안해
- 모르면 모른다고 하고 지어내지 말라고 AI한테 시키고 싶어
- 내가 준 자료 안에서만 답하라고 AI한테 못박고 싶어
- AI한테 하지 말라는 것도 적어 줘야 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 인터뷰 자료로 고객 의견을 주제별로 정리해 줘.
  - 결과: 자료에 없는 고객 이름이나 인용이 섞이고, 애매한 응답도 억지로 한 주제에 들어간다.
- 좋은 지시 (사례): Use only the uploaded data. Do not invent customer names or quotes. Flag ambiguous responses instead of forcing them into a theme. (올린 자료만 쓰고 고객 이름·인용을 지어내지 마. 애매한 응답은 억지로 주제에 넣지 말고 표시해.)

#### 함께 살필 상황
- 할루시네이션 (Hallucination) | 지어내지 말라는 제약이 없으면 그럴듯한 문장이 사실처럼 남는다
- 값 출처 표시 (Derived Value Flag) | 채운 값이 어디서 왔는지 표시하게 한다
- 출처 기록 (Provenance Logging) | 자료 근거와 모델 추론을 나눠 적게 한다
- 개발 사전 > 허용·금지 행동 (Allowed / Disallowed Actions) | 에이전트에게 하면 안 되는 일을 못박는 같은 방식이다

#### 실무 기준
[aiunpacking, Gemini Prompts Guide](https://aiunpacking.com/guides/gemini-prompts-best-practices/)의 예문이다.

### 명확화 질문 (Clarifying Question)

#### 정의
지시가 모호할 때 AI가 조사를 시작하기 전에 먼저 되묻는 질문.

#### 중요도
알면 좋음

#### 상황 문장
- 내 질문이 아직 덜 정해진 것 같아
- AI가 내 뜻을 짐작해서 엉뚱한 방향으로 조사해 버려
- AI가 조사 시작하기 전에 나한테 먼저 물어봤으면 좋겠어
- 내가 애매하게 말하면 AI가 되물어 보게 하고 싶어
- AI가 내 질문을 자기 마음대로 짐작하지 말고 확인부터 했으면 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 중소기업 수출 지원 정책 조사해 줘. 나머지는 알아서 판단해.
  - 결과: 어느 나라, 어느 기간, 누구를 위한 조사인지 AI가 짐작으로 채워 엉뚱한 방향으로 간다.
- 좋은 지시 (구성 예문): 시작하기 전에 범위가 애매한 부분을 세 개까지 나한테 먼저 물어봐. 내 답을 받은 뒤에 조사해.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 되물은 답으로 질문 한 문장을 다듬는다
- 주제 좁히기 (Narrowing a Topic) | 되묻는 질문의 대부분은 범위를 좁히는 질문이다
- 판단유보 | 덜 정해진 채로 조사하면 결론을 못 내리는 곳이 늘어난다
- 개발 사전 > 인터뷰 미 (Interview me) 스펙 | 구현 전에 에이전트가 먼저 묻게 하는 같은 방식이다

#### 실무 기준
[Ben Reeve, A Superuser Guide to OpenAI Deep Research](https://benreeve-ow.github.io/tutorials/2025/04/06/deep-research-superuser-guide.html)는 "Ambiguity is the enemy of good research."라고 쓴다.

## 2. 출처 지도 그리기

막히는 순간: "어디를 봐야 하지?" 검색창을 열기 전에 어떤 종류의 자료가 어디에 있는지, 무엇을 먼저 볼지 그리는 단계입니다.

**주요 1차 출처**
- [Cochrane Handbook Chapter 4: Searching for and selecting studies](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04)
- [Applying systematic review search methods to the grey literature: a case study](https://link.springer.com/article/10.1186/s13643-015-0125-0)
- [The selection of search sources influences the findings of a systematic review of people's views](https://pmc.ncbi.nlm.nih.gov/articles/PMC3386863/)
- [Database combinations to retrieve systematic reviews in overviews of reviews](https://d-nb.info/1215094272/34)

### 1차 자료·2차 자료 (Primary / Secondary Source)

#### 정의
원 연구·원 자료 자체(1차 자료)와 그것을 요약·해석한 글(2차 자료)을 나누는 말.

#### 중요도
핵심

#### 상황 문장
- 기사만 읽고 판단해도 되나 싶어
- 어떤 자료부터 봐야 할지 모르겠어
- 기사 말고 원래 자료를 찾아서 봐야 하는 거야
- 누가 요약한 글이랑 원래 연구 자료 중에 뭘 근거로 써
- 블로그에서 정리한 글을 자료로 써도 되는지 모르겠어

#### 별칭
- 원자료
- 원전
- 해설 자료

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 주제 관련 기사 몇 개 찾아서 요약해 줘.
  - 결과: 해설 기사끼리 서로 옮긴 내용만 모여, 원 연구가 실제로 무엇을 말했는지 확인할 수 없다.
- 좋은 지시 (구성 예문): 요약 기사 말고 그 기사가 근거로 삼은 원 논문이나 원 보고서를 찾아서 링크해 줘. 목록에서 2차 자료는 따로 표시하고, 각각 어떤 1차 자료를 요약했는지 적어.

#### 헷갈리는 말
- 1차 조사·2차 조사 (Primary / Secondary Research) | 직접 모으는 조사와 이미 있는 자료를 쓰는 조사 | 자료가 원본인지 해설인지 가를 땐 1차 자료·2차 자료, 직접 물어볼지 있는 자료를 쓸지 정할 땐 1차 조사·2차 조사.

#### 함께 살필 상황
- 시프트 (SIFT) | 주장이 처음 나온 곳까지 따라가는 마지막 동작이 1차 자료 찾기다
- 재인용 (Secondary Citation) | 2차 자료 속 인용을 원문처럼 쓰는 실패로 이어진다
- 인용 추적 (Citation Chasing) | 리뷰 논문의 참고문헌으로 1차 논문을 찾는다
- 근거 등급 (Evidence Tiers) | 1차 논문과 공식 문서를 강한 근거로 친다

#### 맥락 예외
데이터베이스에 따라 "Review" 유형이 문헌고찰이 아니라 서평을 뜻할 수 있다.

#### 실무 기준
[Cornell Library, Primary vs. Secondary Articles](https://guides.library.cornell.edu/c.php?g=543699&p=3725401)는 리뷰 논문이 읽기 쉬운 요약이고 그 참고문헌으로 1차 논문을 찾을 수 있으며, "Review article type may mean book review"라고 쓴다.

### 그레이 리터러처 (Grey Literature)

#### 정의
책이나 학술지 논문으로 정식 출판되지 않은 자료(정부 보고서, 학위논문, 학회 발표 자료 등).

#### 중요도
알면 좋음

#### 상황 문장
- 논문만 보니 한쪽 얘기만 있는 것 같아
- 찾은 연구 결과가 하나같이 좋게만 나와
- 논문 말고 정부 보고서나 학위 논문도 찾아야 해
- 학술지에 안 실린 보고서도 연구 자료로 넣어도 돼
- 효과 없다는 연구 결과는 논문으로 잘 안 나온다던데 어디서 찾아

#### 별칭
- 회색문헌
- 출판 편향 (Publication Bias)

#### 지시 비교
- 나쁜 지시 (사례): 학술지에 실린 논문만 찾아서 효과를 정리해 줘.
  - 결과: 회색문헌을 빼면 효과 추정이 인위적으로 커질 수 있다.
- 좋은 지시 (구성 예문): 학술지 말고 정부 보고서, 학위논문, 학회 발표 자료도 따로 찾아 줘. 어디서, 어떤 검색어로, 언제 찾았는지 적고 그 결과도 포함 여부를 판정해.

#### 함께 살필 상황
- 종합 (Synthesis) | 회색문헌이 빠지면 종합한 결론이 한쪽으로 기운다
- 검색 기록 (Search Log) | 회색문헌은 어디서 어떻게 찾았는지 남겨야 다시 찾을 수 있다
- 1차 자료·2차 자료 (Primary / Secondary Source) | 회색문헌에도 원 자료와 해설이 섞여 있다
- 다중 출처 합의 검증 (MECV) | 검색원이 한쪽에 몰리면 검증도 한쪽에 기운다

#### 실무 기준
[Applying systematic review search methods to the grey literature](https://link.springer.com/article/10.1186/s13643-015-0125-0)는 "failure to include grey literature may artificially amplify estimates of treatment effects"라고 쓴다. [영국 아동 연구 리뷰의 검색원 분석](https://pmc.ncbi.nlm.nih.gov/articles/PMC3386863/)에서는 포함된 연구 28편 중 5편이 보조 검색원 세 곳에서만 찾아졌다. 회색문헌의 정의는 [Cornell Library, Defining Grey Literature](https://guides.library.cornell.edu/public-health/what-gray-literature-is)를 따른다.

### 메타데이터 (Metadata)

#### 정의
데이터에 붙은 설명: 제공 기관, 수집 범위, 갱신일, 제공 주기, 형식, 컬럼 설명, 활용 조건.

#### 중요도
알면 좋음

#### 상황 문장
- 파일 받기 전에 이 숫자가 어떤 기준인지 알고 싶어
- 받아 보니 내가 생각한 단위가 아니야
- 내려받은 데이터 파일에 컬럼 이름이 무슨 뜻인지 설명이 없어
- 이 데이터가 언제 갱신된 건지, 단위가 뭔지 알고 싶어
- 공공데이터 파일을 받기 전에 어떤 기준으로 모은 숫자인지 확인하고 싶어

#### 보이는 모습
내려받은 표가 월별이 아니라 연도별이거나, 지역이 시군구가 아니라 읍면동으로 나뉘어 있다.

#### 지시 비교
- 나쁜 지시 (사례): 이 공공데이터 파일 받아서 바로 지역별로 정리해 줘.
  - 결과: 받고 나서야 "생각한 단위가 아니다", "지역 기준이 시군구가 아니라 읍면동이다", "월별 데이터가 아니라 연도별이다"를 알게 된다.
- 좋은 지시 (구성 예문): 받기 전에 메타데이터부터 읽고 제공 기관, 갱신일, 제공 주기, 단위, 지역 기준, 결측·일부 지역 제외 여부를 표로 정리해 줘. 내 질문과 단위가 안 맞으면 받지 말고 알려 줘.

#### 함께 살필 상황
- 표기 통일 (Normalization) | 단위·지역 기준이 다른 줄 모르고 받으면 다듬는 단계에서 일이 커진다
- 최신성 (Currency) | 갱신일과 제공 주기로 지금도 맞는 숫자인지 본다
- 타이디 데이터 (Tidy Data) | 받을 표의 모양을 미리 알면 정리할 모양도 정할 수 있다
- 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database) | 공식 통계도 기준을 읽고 써야 한다

#### 실무 기준
[FanRuan, 데이터 활용](https://www.fanruan.com/ko-kr/glossary/data-analysis/data-application)은 데이터명 → 제공 기관 → 수집 범위 → 갱신일 → 제공 주기 → 형식 → 컬럼 설명 → 활용 조건 순서로 확인하라고 한다. 근거는 국내 기업 해설 글 하나다.

### 권위 있는 출처 우선 (Authoritative Sources)

#### 정의
학술지·정부 발표·산업 보고서처럼 책임 있는 곳의 자료를 먼저 쓰라고 출처 순서를 정해 주는 지시.

#### 중요도
알면 좋음

#### 상황 문장
- 딥 리서치가 블로그 글이랑 홍보 자료를 섞어 와
- 어떤 출처를 먼저 쓰라고 해야 할지 모르겠어
- AI가 자꾸 블로그를 출처로 가져와서 정부 자료부터 찾게 하고 싶어
- 믿을 만한 기관 출처를 먼저 보라고 AI한테 시키고 싶어
- 광고 글 말고 공식 출처만 쓰라고 하려면 뭐라고 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 회사 실적이랑 시장 전망 조사해 줘.
  - 결과: 컨설팅 회사 홍보물이나 의견 글의 숫자가 공시 자료와 같은 무게로 섞인다.
- 좋은 지시 (사례): Prioritize authoritative sources such as academic journals, government publications, and industry reports. For financial data, favor company financial reports and regulatory filings over consulting firm marketing materials or opinion pieces. (학술지·정부 발표·산업 보고서를 먼저 써. 재무 자료는 컨설팅 회사 홍보물이나 의견 글보다 기업 재무 보고서와 규제 공시를 앞에 둬.)

#### 함께 살필 상황
- 교차 검증 | 권위 있는 출처 한 곳도 다른 출처와 맞춰 본다
- 크로스 레퍼런스 (Cross-reference) | 우선 출처끼리도 숫자가 다르면 나란히 놓고 대조한다
- 컨텍스트 (Context) | 출처 순서는 배경·형식과 함께 지시에 들어간다
- 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database) | 숫자 종류별로 어느 출처가 먼저인지 나눈다

#### 실무 기준
[Ben Reeve, A Superuser Guide to OpenAI Deep Research](https://benreeve-ow.github.io/tutorials/2025/04/06/deep-research-superuser-guide.html)의 예문이다.

### 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database)

#### 정의
시장 조사에서 숫자의 종류에 따라 정부·국제기구 공식 통계, 상업용 데이터베이스, 기업 보고서 중 어디서 찾을지 나누는 것.

#### 중요도
알면 좋음

#### 상황 문장
- 시장 규모나 경쟁사 숫자를 어디서 찾아야 할지 모르겠어
- 기사마다 시장 규모 숫자가 달라
- 사업 계획서에 넣을 시장 규모 통계를 어디서 찾아
- 돈 내고 시장 보고서를 사야 하나 무료 통계로 되나
- 경쟁사 매출 숫자를 찾고 싶은데 통계청에는 없어

#### 보이는 모습
같은 해 같은 시장의 규모가 기사마다 다른 숫자로 나온다.

#### 별칭
- 기업 보고서
- 상업 DB

#### 지시 비교
- 나쁜 지시 (구성 예문): 국내 밀키트 시장 규모랑 주요 회사 점유율 알려 줘.
  - 결과: 출처와 조사 방식이 다른 숫자가 섞여 어느 숫자를 써야 할지 판단할 수 없다.
- 좋은 지시 (구성 예문): 시장 규모는 정부·국제기구 공식 통계와 상업 DB에서, 경쟁사 점유율과 전략은 각 회사 연간 보고서와 투자자 발표에서 찾아. 수치마다 어느 유형의 자료인지, 조사 방식이 뭔지 표시해.

#### 함께 살필 상황
- 크로스 레퍼런스 (Cross-reference) | 출처마다 다른 숫자를 나란히 놓고 맞춰 본다
- 교차 검증 | 공식 통계 같은 정량 자료를 인터뷰 같은 정성 자료와 대조한다
- 1차 조사·2차 조사 (Primary / Secondary Research) | 있는 자료로 답이 안 되면 직접 조사한다
- 메타데이터 (Metadata) | 공식 통계도 단위와 기준을 읽고 써야 한다

#### 실무 기준
[세계의 시장조사, 시장 조사 보고서 작성방법](https://www.globalresearchdata.kr/market-research-methodology/)은 공개 자료·정부 보고서(산업 규모·성장률·정책 변화), 상업용 데이터베이스(Euromonitor, IBISWorld, Statista 등), 경쟁사·기업 보고서(점유율·전략·재무), 학술 논문·컨설팅 보고서를 쓰임새별로 나누고 "공식 통계와 보고서는 신뢰성이 높고"라고 쓴다. 근거는 국내 실무 글 하나다.

### 1차 조사·2차 조사 (Primary / Secondary Research)

#### 정의
설문·인터뷰·관찰처럼 직접 자료를 모으는 조사(1차 조사)와 이미 있는 자료를 쓰는 조사(2차 조사).

#### 중요도
알면 좋음

#### 상황 문장
- 설문을 돌려야 하나, 있는 자료로 충분한가 모르겠어
- 직접 물어볼지 찾아볼지 정해야 해
- 사람들한테 직접 인터뷰를 해야 할지 인터넷 자료로 끝내도 될지 고민이야
- 이미 나온 통계가 있는데 설문을 또 해야 해
- 시간이 없는데 직접 조사부터 해야 하나 찾아보기부터 해야 하나

#### 지시 비교
- 나쁜 지시 (구성 예문): 고객들이 왜 떠나는지 조사해 줘.
  - 결과: 있는 자료로 답할 부분과 직접 물어야 할 부분이 섞여, AI가 남이 쓴 일반론으로 빈자리를 채운다.
- 좋은 지시 (구성 예문): 이 질문을 기존 자료(2차 조사)로 답할 수 있는 부분과 직접 물어봐야 하는 부분(1차 조사)으로 나눠 줘. 1차 조사가 필요한 부분은 설문인지 인터뷰인지도 제안해.

#### 헷갈리는 말
- 1차 자료·2차 자료 (Primary / Secondary Source) | 원 연구 자체와 그것을 요약·해석한 글 | 자료가 원본인지 해설인지 가를 땐 1차 자료·2차 자료.

#### 함께 살필 상황
- 주제 좁히기 (Narrowing a Topic) | 직접 조사할 범위는 좁혀야 감당할 수 있다
- 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database) | 2차 조사에서 숫자를 어디서 찾을지 나눈다
- 교차 검증 | 직접 모은 정성 자료와 기존 정량 자료를 서로 비교한다
- UX/UI 사전 > Usability Testing (사용성 테스트) | 사용자를 직접 관찰하는 1차 조사는 UX/UI 사전이 다룬다

#### 실무 기준
[세계의 시장조사, 시장 조사 보고서 작성방법](https://www.globalresearchdata.kr/market-research-methodology/)은 1차 조사(설문, 심층 인터뷰, 포커스 그룹, 현장 관찰, 전문가 패널·델파이)와 2차 조사를 나누고, 정성·정량 자료를 서로 검증하라고 한다.

### 리스·케이씨아이 (RISS / KCI)

#### 정의
국내 학위논문과 학술논문을 찾는 두 곳. RISS는 한국교육학술정보원의 통합 검색이고, KCI는 심사를 거친 학술지와 인용 관계를 보여 준다.

#### 중요도
알면 좋음

#### 상황 문장
- 국내에서 이 주제를 다룬 연구가 있는지부터 보고 싶어
- 한국어 논문은 어디서 찾아야 해?
- 우리나라 학위 논문을 무료로 찾아보는 사이트가 어디야
- 국내 학술지 논문을 한국어로 검색하고 싶어
- 한국 논문 찾는 곳이 여러 군데인데 뭐가 달라

#### 별칭
- RISS
- KCI
- 학위논문 검색

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 주제 한국 논문 찾아 줘.
  - 결과: 학위논문·학술지 논문·연구보고서가 섞이고, 심사를 거친 논문인지 구분되지 않는다.
- 좋은 지시 (구성 예문): 이 주제가 국내에서 다뤄졌는지 RISS 학위논문부터 훑고, 근거로 쓸 논문은 KCI에서 따로 골라 줘. 학위논문은 부록의 설문 문항이나 실험 절차도 같이 봐.

#### 함께 살필 상황
- 논문 용어로 바꾸기 | 한국어 논문은 일상어로 검색하면 0건이 나온다
- 등재 구분 | KCI 결과가 많으면 학술지 평가 단계로 양을 줄인다
- 인용 추적 (Citation Chasing) | KCI 인용 정보로 앞뒤 논문을 따라간다

#### 실무 기준
[연구할랩, RISS·KCI 논문 검색법](https://www.yeonguhallab.kr/articles/riss-kci)은 RISS를 "한국교육학술정보원이 운영하는 통합 검색 서비스"로 소개하고, 방법·설문 문항은 학위논문에서, 심사를 거친 논문과 인용 횟수는 KCI에서 보라고 한다. 국내 정책연구보고서·공공기관 보고서를 고르는 안내 글은 아직 수집되지 않았다.

## 3. 찾기

막히는 순간: "검색해도 엉뚱한 것만 나온다." 질문을 검색어와 검색식으로 옮기고, AI에게 찾기를 맡길 때 무엇을 얼마나 찾을지 정하는 단계입니다.

**주요 1차 출처**
- [Cochrane Handbook Chapter 4: Searching for and selecting studies](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04)
- [Salvador-Oliván et al. 2019, Errors in search strategies used in systematic reviews (JMLA)](https://jmla.mlanet.org/ojs/jmla/article/view/567)
- [Applying systematic review search methods to the grey literature: a case study](https://link.springer.com/article/10.1186/s13643-015-0125-0)

### 논문 용어로 바꾸기

#### 정의
일상어로 적은 질문을 논문이 쓰는 학술 용어로 바꿔 검색어를 만드는 일.

#### 중요도
핵심

#### 상황 문장
- 한국어 논문 검색이 0건이야
- 내가 쓰는 말로 검색하니 아무것도 안 나와
- 내가 평소 쓰는 말을 논문에서는 뭐라고 하는지 모르겠어
- 논문을 검색하려는데 전문 용어를 몰라서 못 찾겠어
- 쉬운 말로 검색하면 논문이 하나도 안 나와

#### 보이는 모습
RISS나 KCI에서 검색 결과가 0건으로 뜬다.

#### 별칭
- 학술 용어로 바꾸기

#### 지시 비교
- 나쁜 지시 (사례): '핸드폰 많이 씀', '집중력'으로 논문 검색해 줘.
  - 결과: "한국어 검색이 0건으로 나오는 이유는 거의 항상 일상어를 넣었기 때문입니다."
- 좋은 지시 (사례): 관련 논문 한 편을 열어 주제어(키워드) 칸의 학술 용어를 그대로 가져와 다시 검색해 줘.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 질문 문장의 개념이 검색어 후보가 된다
- 메시 (MeSH) | 데이터베이스가 정한 주제어를 함께 쓰는 같은 생각이다
- 리스·케이씨아이 (RISS / KCI) | 바꾼 용어로 상세검색 필드를 골라 다시 찾는다
- 등재 구분 | 결과가 많아지면 학술지 평가 단계로 줄인다

#### 실무 기준
[연구할랩, RISS·KCI 논문 검색법](https://www.yeonguhallab.kr/articles/riss-kci)은 "논문은 일상어를 쓰지 않습니다"라며 집중력 → 주의집중, 스트레스 받는다 → 스트레스 반응/지각된 스트레스, 핸드폰 많이 씀 → 스마트폰 과의존을 예로 든다.

### 검색식 (Search String)

#### 정의
개념 안의 동의어는 OR로 묶고 개념끼리는 AND로 이어 괄호로 정리한 검색 문장.

#### 중요도
핵심

#### 상황 문장
- 검색해도 엉뚱한 것만 나와
- 검색어 한두 개로는 원하는 게 안 걸려
- 논문 사이트에서 비슷한 말을 한 번에 다 넣어서 찾고 싶어
- and랑 or를 어떻게 섞어 써야 하는지 모르겠어
- 검색 결과가 수만 개라 원하는 논문만 좁히고 싶어

#### 별칭
- 불리언 (Boolean)
- 검색 전략

#### 지시 비교
- 나쁜 지시 (구성 예문): 대학생 온라인 투표 논문 찾아 줘.
  - 결과: 'undergraduates', 'college students'처럼 다른 말을 쓴 글이 빠지고, 낱말이 우연히 겹친 엉뚱한 글이 섞인다.
- 좋은 지시 (구성 예문): 개념마다 동의어를 OR로 묶고, 개념끼리는 AND로 이은 검색식을 짜 줘. 예: (electronic OR internet OR web) AND (vote OR voting). NOT은 쓰지 말고, 쓰게 되면 이유를 적어.

#### 함께 살필 상황
- 리서치 퀘스천 (Research Question) | 질문 문장의 개념이 검색식의 개념이 된다
- 메시 (MeSH) | 자유어 동의어에 주제어를 더해야 놓치지 않는다
- 민감도·정밀도 (Sensitivity / Precision) | 넓게 잡을지 좁게 잡을지가 검색식 모양을 바꾼다
- 검색 기록 (Search Log) | 짠 검색식을 날짜·건수와 함께 남겨야 다시 돌릴 수 있다

#### 실무 기준
[Epic Essay, Boolean Search Operators](https://www.epic-essay.com/blogs/boolean-search-operators-for-literature-reviews-how-to-use-and-or-and-not-with-search-string-examples)는 "Think of OR as building each concept, AND as connecting different concepts, and NOT as selectively removing unwanted material."이라고 쓴다. 괄호 예는 [UW Bothell Library, Boolean Operators](https://guides.lib.uw.edu/bothell/databasesearchstrategies/boolean)에서 왔다. [Cochrane Handbook 4장](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04)은 개념 수는 적게, 개념 안 검색어는 OR로 넓게 잡으라고 한다.

### 메시 (MeSH)

#### 정의
PubMed·MEDLINE이 정해 둔 표준 주제어. 자유어·동의어와 함께 써서 같은 개념의 다른 표현을 놓치지 않게 한다.

#### 중요도
알면 좋음

#### 상황 문장
- 결과가 너무 적어서 놓친 게 있을 것 같아
- 같은 뜻인데 논문마다 다른 말을 써
- 의학 논문을 찾는데 같은 병을 부르는 말이 여러 개야
- PubMed에서 정해진 주제어로 검색하는 법을 알고 싶어
- 같은 뜻의 다른 말로 쓴 의학 논문을 놓칠까 봐 걱정돼

#### 별칭
- 통제어휘
- 주제어
- 동의어

#### 지시 비교
- 나쁜 지시 (사례): PubMed에서 내가 준 낱말 그대로만 검색해 줘.
  - 결과: 자연어 동의어와 통제어휘가 빠진다. MEDLINE/PubMed 검색전략을 실은 체계적 문헌고찰 137편을 조사한 연구에서 검색전략의 92.7%에 오류가 있었고, 오류 유형 중 재현율(놓치지 않는 정도)에 영향을 주는 것이 78.1%로 가장 많았다.
- 좋은 지시 (사례): MeSH 데이터베이스로 개념을 확인하고 주제어와 동의어를 모두 고른 뒤, 자유어 검색과 통제어휘 검색을 같이 쓰고, 어미 변화는 절단 기호로 잡아.

#### 함께 살필 상황
- 검색식 (Search String) | 주제어와 동의어를 OR로 묶어 검색식에 넣는다
- 논문 용어로 바꾸기 | 한국어 논문에서는 주제어 칸의 학술 용어가 같은 역할을 한다
- 민감도·정밀도 (Sensitivity / Precision) | 놓치지 않으려고 넓힐 때 주제어가 쓰인다

#### 맥락 예외
MeSH는 의학·보건 데이터베이스의 주제어다. Embase는 Emtree를 쓰고, 다른 분야 데이터베이스도 저마다 주제어 체계가 있다.

#### 실무 기준
[Salvador-Oliván et al. 2019 (JMLA)](https://jmla.mlanet.org/ojs/jmla/article/view/567)의 조사 결과와 결론을 옮겼다. [Cochrane Handbook 4장](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04)도 자유어와 주제어(MeSH, Emtree)를 함께 쓰라고 한다.

### 민감도·정밀도 (Sensitivity / Precision)

#### 정의
찾아야 할 글을 놓치지 않는 정도(민감도)와 결과에 엉뚱한 글이 적은 정도(정밀도).

#### 중요도
알면 좋음

#### 상황 문장
- 놓치면 안 되는 조사인데 결과에 엉뚱한 것도 섞여
- 넓게 찾을지 딱 맞는 것만 찾을지 모르겠어
- 검색을 넓게 하면 엉뚱한 게 많고 좁게 하면 놓치는 게 생겨
- 하나도 놓치면 안 되는 검색이라 결과가 너무 많아
- 딱 맞는 결과만 나오게 하면 놓치는 글이 얼마나 되는지 궁금해

#### 별칭
- 재현율

#### 지시 비교
- 나쁜 지시 (구성 예문): 정확히 맞는 논문만 골라서 찾아 줘.
  - 결과: 정밀도만 노려 검색을 좁히면 다른 표현을 쓴 중요한 연구를 놓친다.
- 좋은 지시 (구성 예문): 이번 검색은 놓치지 않는 게 우선이야. 엉뚱한 결과가 좀 섞여도 괜찮으니 넓게 잡고, 거르는 건 다음 단계에서 하자.

#### 함께 살필 상황
- 검색식 (Search String) | 넓힐지 좁힐지에 따라 OR와 AND를 다르게 쓴다
- 스크리닝 (Screening) | 넓게 찾은 대신 엉뚱한 것은 선별에서 거른다
- 주제 좁히기 (Narrowing a Topic) | 결과가 감당 안 되면 검색을 좁히기보다 질문을 좁힌다
- 개발 사전 > 트레이드오프 (Trade-off) | 하나를 얻으면 다른 하나를 내주는 관계다

#### 실무 기준
[Cochrane Handbook 4장](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04): "Searches should aim for high sensitivity, which may result in relatively low precision."

### 인용 추적 (Citation Chasing)

#### 정의
좋은 논문 한 편에서 출발해 그 참고문헌(뒤로)과 그 논문을 인용한 글(앞으로)을 따라가며 관련 글을 찾는 방법.

#### 중요도
알면 좋음

#### 상황 문장
- 좋은 논문 한 편을 찾았는데 비슷한 걸 더 찾고 싶어
- 키워드 검색으로는 자꾸 빠지는 글이 있어
- 이 논문을 인용한 다른 논문을 찾아보고 싶어
- 좋은 논문 뒤에 있는 참고문헌을 따라가면서 더 찾고 싶어
- 핵심 논문 한 편에서 비슷한 논문을 줄줄이 찾는 방법이 있어

#### 별칭
- 스노볼링 (Snowballing)
- 눈덩이 검색
- 백워드·포워드 추적

#### 지시 비교
- 나쁜 지시 (사례): 이 논문에서 인용 추적만 해서 관련 연구를 다 모아 줘.
  - 결과: "it inherits citation bias and cannot be reproduced across tools" 인용 편향을 그대로 물려받고, 도구마다 결과가 달라 다시 할 수 없다.
- 좋은 지시 (사례): 인용 추적은 데이터베이스 검색 보조로만 쓰고, 앞으로 추적은 인용 색인 두 곳 이상에서 돌려.

#### 함께 살필 상황
- 재인용 (Secondary Citation) | 참고문헌을 따라가는 같은 동작이 원전을 찾는 수단이 된다
- 같은 기준으로 선별 | 인용 추적으로 찾은 글도 같은 기준으로 거른다
- 검색 기록 (Search Log) | 각 글이 어느 씨앗 논문에서 나왔는지 남긴다
- 개발 사전 > 멈춤 조건 (Stop Condition) | 새로 넣을 글이 안 나오는 회차에서 멈춘다는 기준을 미리 정한다

#### 실무 기준
[Citation Chasing & Snowballing in Systematic Reviews](https://www.scribelabwriter.com/blog/citation-chasing-and-snowballing-for-a-systematic-review)는 해설 기준으로 Cochrane 개입 리뷰에서 참고문헌 확인은 필수, 앞으로 추적은 권장이라고 쓴다. [Backward and Forward Snowballing](https://litrevu.com/blog/snowballing-literature-review-citation-chaining)은 "A round returns no new eligible papers"일 때 멈추라고 한다.

### 근거 수집과 보고서 분리

#### 정의
AI 에이전트에게 출처를 모두 모아 저장한 뒤에야 보고서를 쓰게 하는 지시 방식.

#### 중요도
핵심

#### 상황 문장
- AI가 제대로 찾아보기도 전에 그럴듯한 보고서부터 써 와
- 보고서는 매끈한데 어디서 나온 말인지 모르겠어
- AI가 자료를 다 모은 다음에 보고서를 쓰게 하고 싶어
- 출처부터 모으라고 했는데 AI가 바로 보고서를 써 버려
- AI한테 자료 모으기랑 보고서 쓰기를 따로 시키고 싶어

#### 지시 비교
- 나쁜 지시 (사례): research this topic and write me a comprehensive report (이 주제 조사해서 종합 보고서 써 줘.)
  - 결과: "It's a recipe for hallucination dressed up as analysis." 근거 없이 유창한 글이 나온다.
- 좋은 지시 (사례): Save search results to links.json first. Open each result one by one. Save content to disk as Markdown. Build a running insights file. Only write the final report after every source is collected. (검색 결과를 먼저 links.json에 저장해. 결과를 하나씩 열어 내용을 마크다운으로 저장하고, 인사이트 파일을 계속 쌓아. 모든 출처를 모은 뒤에만 최종 보고서를 써.)

#### 함께 살필 상황
- 구체적 추가 검색 지시 | 모은 출처가 모자라면 셀 수 있는 말로 더 찾게 한다
- 할루시네이션 (Hallucination) | 수집 없이 쓴 보고서는 근거 없는 문장을 사실처럼 담는다
- 출처 기록 (Provenance Logging) | 저장한 출처와 보고서 문장을 잇는다
- 검색 기록 (Search Log) | 어디서 무엇을 찾았는지가 파일로 남는다

#### AI 프롬프트 미리보기
검색 결과를 먼저 links.json에 저장해. 결과를 하나씩 열어 내용을 마크다운 파일로 저장하고, 읽으면서 알게 된 점은 insights 파일에 계속 쌓아.
모든 출처를 모으기 전에는 보고서를 쓰지 마. 보고서의 문장마다 어느 저장 파일에서 왔는지 붙여.

#### 실무 기준
[Prompt Engineering: Boost LLM Agent Research Performance](https://cybercorsairs.com/five-prompt-changes-that-pushed-a-research-agent-past-perplexity-on-100-phd-level-tasks/)의 예문이다. 근거는 해설 글 하나다.

### 구체적 추가 검색 지시

#### 정의
"더 찾아봐" 대신 몇 개를, 어디서, 무엇을 더 찾을지 셀 수 있게 적은 지시.

#### 중요도
알면 좋음

#### 상황 문장
- AI한테 더 찾아보라고 했더니 아까랑 비슷한 것만 가져와
- 조사가 얕은데 뭘 더 시켜야 할지 모르겠어
- AI한테 더 찾아봐라고만 하면 똑같은 것만 또 가져와
- 몇 개를 더 찾으라고 AI한테 정확히 시키고 싶어
- AI 조사가 얕아서 더 찾게 하려는데 뭐라고 말해야 해

#### 지시 비교
- 나쁜 지시 (사례): Research more (더 조사해.)
  - 결과: 에이전트에게 아무 뜻도 없는 지시가 된다. 더 많은 출처인지 더 깊게인지 알 수 없다.
- 좋은 지시 (사례): Find 10 additional sources from domains not yet in links.json. (links.json에 아직 없는 도메인에서 출처 10개를 더 찾아.)

#### 함께 살필 상황
- 근거 수집과 보고서 분리 | 무엇을 이미 모았는지 파일로 있어야 '아직 없는 곳'을 말할 수 있다
- 다중 출처 합의 검증 (MECV) | 같은 검색원만 파면 검증도 한쪽으로 기운다
- 크로스 레퍼런스 (Cross-reference) | 더 찾은 출처의 숫자를 기존 출처와 맞춰 본다
- 제약 조건 (Constraints) | 더 찾을 범위와 함께 하지 말 것도 정한다

#### 실무 기준
[Prompt Engineering: Boost LLM Agent Research Performance](https://cybercorsairs.com/five-prompt-changes-that-pushed-a-research-agent-past-perplexity-on-100-phd-level-tasks/)의 예문이다. 이 글의 "research this topic…" 쌍과 "Research more" 쌍은 서로의 수정 전후가 아니어서 카드를 나눴다.

### 최신 정보 기간 지정

#### 정의
'최신'이 언제부터인지 날짜 순서로 못박아 AI에게 검색하게 하는 지시.

#### 중요도
핵심

#### 상황 문장
- AI한테 최신 정보 달라고 했더니 작년 얘기를 가져와
- 요 며칠 사이 바뀐 소식을 모아야 해
- AI한테 이번 달 소식만 찾게 하고 싶어
- 최신 뉴스만 달라는데 AI가 몇 년 전 소식을 섞어 와
- 최근이라고 하면 AI가 언제부터로 알아듣는지 모르겠어

#### 보이는 모습
AI가 '최근' 자료라고 가져온 글의 날짜가 몇 달, 몇 년 전이다.

#### 별칭
- 라이브 룩업 (Live Lookup)
- 실시간 검색 강제

#### 지시 비교
- 나쁜 지시 (사례): 이 사안 최신 정보 가져와 줘.
  - 결과: "AI 기준에서는 최신이 1주일인지 1달인지 1년인지 모호하기 때문에" 기간이 들쭉날쭉한 자료가 섞인다.
- 좋은 지시 (사례): '오늘 - 어제 - 1주일 전...' 순서대로 자료를 검색해.

#### 헷갈리는 말
- 지식 기준일 (Knowledge Cutoff) | AI가 배운 자료가 끝나는 때 | 찾아볼 기간을 정해 줄 땐 최신 정보 기간 지정, AI가 왜 최근 일을 모르는지 말할 땐 지식 기준일을 쓴다.

#### 함께 살필 상황
- 최신성 (Currency) | 모은 자료의 데이터가 언제 것인지 따로 확인한다
- 주제 좁히기 (Narrowing a Topic) | 시간으로 좁힐 땐 기간을 처음부터 날짜로 정한다
- 접근 날짜 (Access Date) | 모은 자료마다 언제 본 것인지 남긴다
- 권위 있는 출처 우선 (Authoritative Sources) | 발언 검증이면 공식 발표를 언론보다 먼저 본다

#### AI 프롬프트 미리보기
이건 학습한 내용으로 답하지 말고 지금 검색해서 찾은 것만 써. 오늘, 어제, 1주일 전 순서로 찾고, 발언 검증이면 공식 발표를 먼저 보고 언론은 그다음에 봐. 문장마다 자료 날짜를 붙여.

#### 실무 기준
김재경의 [Threads 게시물](https://www.threads.com/@tofukyung/post/DTHAa4wEy5p/step-2-1%EC%B0%A8-%EA%B7%BC%EA%B1%B0-%EC%88%98%EC%A7%91%ED%8C%A9%ED%8A%B8%EC%B2%B4%ED%81%AC%EC%97%90%EC%84%9C-%EC%A4%91%EC%9A%94%ED%95%9C-%EA%B1%B4-%EC%B5%9C%EC%8B%A0-%EC%A0%95%EB%B3%B4%EB%A5%BC-%ED%8B%80%EB%A6%AC%EC%A7%80-%EC%95%8A%EA%B3%A0-%EA%B0%80%EC%A0%B8%EC%98%A4%EB%8A%94-%EA%B2%81%EB%8B%88%EB%8B%A4%EA%B7%B8%EB%9E%98%EC%84%9C-%EB%8B%B9%EC%97%B0%ED%9E%88-%EC%A0%95%EB%B0%80%ED%95%9C-%EC%A0%95%EB%B3%B4-%EA%B2%80%EC%83%89%EC%9D%B4-%ED%95%84%EC%9A%94%ED%95%9C%EB%8D%B0%EC%9A%94%EB%8B%A8%EC%88%9C%ED%9E%88-ai)의 실무 방식이다. 근거는 국내 개인 실무 글 하나다. [aiunpacking, Gemini Prompts Guide](https://aiunpacking.com/guides/gemini-prompts-best-practices/)도 이번 주 정보가 필요하면 "write the prompt to force a live lookup"이라고 쓴다.

## 4. 거르기

막히는 순간: "너무 많이 나왔다." 찾은 결과를 미리 정한 기준으로 걸러 내고, 무엇을 왜 뺐는지 숫자로 남기는 단계입니다.

**주요 1차 출처**: 이번 수집에는 이 단계의 1차 출처(PRISMA 2020 원문)가 없다. 아래 해설 글로 대신한다.
- [PRISMA Flow Diagram Explained With an Example](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html)
- [The PRISMA 2020 flow diagram, explained](https://www.ottersr.com/guides/prisma-flow-diagram)
- [PRISMA 2020 Guidelines (clinicapress 해설)](https://clinicapress.com/blog/prisma-2020-guidelines-systematic-review-meta-analysis/)

### 스크리닝 (Screening)

#### 정의
검색 결과를 제목·초록으로 먼저 고르고, 남은 글은 원문으로 다시 확인하는 선별 과정.

#### 중요도
핵심

#### 상황 문장
- 검색 결과가 수백 건 나왔어
- 너무 많이 나와서 뭘 읽어야 할지 모르겠어
- 논문이 몇백 개나 나왔는데 다 읽어야 해
- 제목이랑 초록만 보고 읽을 논문을 먼저 골라내고 싶어
- 검색 결과가 너무 많아서 하나씩 읽고 고르다가 지쳤어

#### 보이는 모습
검색 결과 수가 수백 건 넘게 뜬다.

#### 별칭
- 선별

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 중에서 중요해 보이는 것만 골라 줘.
  - 결과: 고른 기준이 남지 않아 다시 고르면 목록이 달라진다.
- 좋은 지시 (구성 예문): 제목이랑 초록만 보고 포함 기준에 맞는지 1차로 걸러서 '포함/제외/애매'로 표시해 줘. 애매한 건 원문을 보고 다시 판정하자.

#### 함께 살필 상황
- 포함 기준 (Eligibility Criteria) | 거를 기준을 먼저 정해 둬야 선별이 흔들리지 않는다
- 제외 사유 (Reason for Exclusion) | 원문 판정에서 뺀 글에는 사유를 붙인다
- 민감도·정밀도 (Sensitivity / Precision) | 넓게 찾은 만큼 엉뚱한 결과를 여기서 거른다
- 주제 좁히기 (Narrowing a Topic) | 결과가 감당 안 되면 기준을 넓히지 말고 질문을 좁힌다

#### 실무 기준
[PRISMA Flow Diagram Explained With an Example](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html)은 제목·초록 선별 다음에 원문 판정을 두는 흐름을 설명한다. [PRISMA 2020 해설](https://clinicapress.com/blog/prisma-2020-guidelines-systematic-review-meta-analysis/)은 "An overly broad question creates unstable eligibility criteria, unmanageable search results…"라고 쓴다. "1차 선별·2차 선별" 같은 국내 현장 표현은 국내 원문에서 확인하지 못했다.

### 중복 제거 (Deduplication)

#### 정의
여러 데이터베이스 결과를 합칠 때 같은 문서를 가리키는 레코드를 지우는 일.

#### 중요도
알면 좋음

#### 상황 문장
- 여러 곳 결과를 합쳤더니 같은 글이 겹쳐
- 나중에 숫자를 맞춰 보니 위아래가 안 맞아
- 사이트 두 군데서 받은 논문 목록에 똑같은 게 여러 번 나와
- 제목이 조금 달라도 같은 논문인지 어떻게 알아
- 목록을 합친 다음 겹치는 걸 한 번에 지우고 싶어

#### 보이는 모습
같은 논문이 데이터베이스마다 다른 표기로 목록에 두세 번 나온다. 흐름도에서 위 칸 숫자에서 뺀 수를 빼도 아래 칸 숫자가 나오지 않는다.

#### 지시 비교
- 나쁜 지시 (구성 예문): 결과 합쳐서 중복 지우고 남은 것만 보여 줘.
  - 결과: 지운 건수가 남지 않아 선별 전 제거 칸을 채울 수 없고, 흐름도의 위아래 숫자가 맞지 않는다.
- 좋은 지시 (사례): 중복 제거 전 건수와 제거 건수를 먼저 적고, 위 칸 빼기 제거 건수가 아래 칸과 맞는지 확인해.

#### 헷갈리는 말
- 제외 사유 (Reason for Exclusion) | 원문을 보고 뺀 글마다 붙이는 대표 사유 | 같은 문서가 겹쳐 지우는 건 중복 제거, 기준에 안 맞아 빼는 건 제외.

#### 함께 살필 상황
- 프리즈마 (PRISMA) | 지운 중복은 흐름도의 선별 전 제거 칸에 들어간다
- 검색 기록 (Search Log) | 데이터베이스별 건수가 있어야 중복 수를 셀 수 있다
- 정제 기록 (Cleaning Log) | 무엇을 지웠는지 남기는 같은 습관이다

#### 실무 기준
[The PRISMA 2020 flow diagram, explained](https://www.ottersr.com/guides/prisma-flow-diagram)는 "Records that refer to the same report are duplicates."라고 정의하고, "Duplicates are counted as records removed before screening, so count them before you delete them."이라고 쓴다. 숫자 맞추기 규칙은 "each box must equal the box above it minus what was removed"다([PRISMA Flow Diagram Explained With an Example](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html)).

### 제외 사유 (Reason for Exclusion)

#### 정의
원문을 보고 뺀 글마다 붙이는 대표 사유 한 가지.

#### 중요도
알면 좋음

#### 상황 문장
- 왜 그 글을 뺐는지 나중에 설명해야 해
- 뺀 글이 많은데 이유가 기억 안 나
- 뺀 논문마다 왜 뺐는지 이유를 적어야 한대
- 논문을 여러 이유로 뺐는데 이유를 하나만 적어야 해
- 이 글을 왜 뺐냐고 물어보면 이유를 바로 보여 주고 싶어

#### 지시 비교
- 나쁜 지시 (구성 예문): 기준에 안 맞는 건 빼고 남은 것만 정리해 줘.
  - 결과: 뺀 글과 이유가 남지 않아 "그 연구는 왜 빠졌냐"는 질문에 답할 수 없다.
- 좋은 지시 (구성 예문): 원문 보고 뺀 글은 대표 사유를 하나씩 붙여서 사유별 건수를 세 줘. 원문을 못 구한 글은 제외와 따로 세.

#### 헷갈리는 말
- 중복 제거 (Deduplication) | 같은 문서를 가리키는 레코드를 지우는 일 | 기준에 안 맞아 빼는 건 제외, 같은 문서가 겹쳐 지우는 건 중복 제거.

#### 함께 살필 상황
- 포함 기준 (Eligibility Criteria) | 미리 정한 기준 중 어디에 걸렸는지가 사유가 된다
- 프리즈마 (PRISMA) | 사유별 건수는 흐름도의 원문 판정 칸에 들어간다
- 검색 기록 (Search Log) | 걸러 낸 과정도 조사 기록의 일부다

#### 실무 기준
[PRISMA Flow Diagram Explained With an Example](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html)은 원문 판정에서 뺀 글마다 사유를 한 가지씩 적고, 원문을 구하려 한 수·못 구한 수·판정한 수를 따로 세라고 한다. "제외 사유 코드" 같은 국내 현장 표현은 국내 원문에서 확인하지 못했다.

### 프리즈마 (PRISMA)

#### 정의
체계적 문헌고찰을 어떻게 보고할지 정한 지침. 검색부터 포함까지 단계별 건수를 흐름도로 보여 준다.

#### 중요도
핵심

#### 상황 문장
- 걸러 낸 과정을 보고서에 보여 줘야 해
- 어떻게 골랐냐고 물어보면 대답을 못 하겠어
- 논문을 몇 편 찾아서 몇 편 남았는지 그림으로 보여 주고 싶어
- 검색부터 고른 과정까지 건수를 흐름도로 그리래
- 논문을 걸러 낸 과정을 단계별 숫자로 보고해야 해

#### 별칭
- 프리즈마 흐름도
- PRISMA 2020

#### 지시 비교
- 나쁜 지시 (사례): Google Scholar에서 몇 개 찾아서 좋아하는 걸 골라 줘.
  - 결과: 고른 기준이 없어 결과를 믿을 수 없다.
- 좋은 지시 (사례): PRISMA 지침에 따라 'AI AND Education'으로 Scopus, Web of Science, PsycINFO를 검색하고, 중복을 제거한 뒤 검토한 논문 수와 포함 기준에 맞아 남긴 논문 수를 적어.

#### 헷갈리는 말
- 근거 확실성 (Certainty of Evidence) | 결론의 효과 추정을 얼마나 믿을 수 있는지 | 걸러 낸 과정을 보여 줄 땐 프리즈마, 결론을 얼마나 믿을지 말할 땐 근거 확실성.

#### 함께 살필 상황
- 중복 제거 (Deduplication) | 선별 전 제거 칸의 숫자를 채운다
- 제외 사유 (Reason for Exclusion) | 원문 판정 칸의 사유별 건수를 채운다
- 검색 기록 (Search Log) | 흐름도 맨 위 칸은 검색원별 건수다
- 스크리닝 (Screening) | 흐름도 가운데 칸이 선별 결과다

#### 맥락 예외
프리즈마는 보고 지침이지, 그 고찰의 방법이 좋은지 판정하는 도구가 아니다.

#### 실무 기준
[PRISMA 2020 해설](https://clinicapress.com/blog/prisma-2020-guidelines-systematic-review-meta-analysis/)은 27개 항목, 7개 절의 보고 지침이라고 소개하고 "PRISMA is a reporting guideline, not a tool for determining whether the underlying systematic review is methodologically high quality"라고 쓴다. 흐름도는 제거 칸이 0건이어도 0으로 적고("writing zero where needed"), 해당 없는 회색 상자는 지운다([ijcrt](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html), [ottersr](https://www.ottersr.com/guides/prisma-flow-diagram)). 예문 쌍은 [ThesisAI, 좋은 문헌 고찰 작성 방법](https://www.thesisai.io/ko/blog/how-to-write-a-literature-review/)의 나쁜 예·좋은 예를 지시로 옮긴 것이다.

### 등재 구분

#### 정의
KCI에서 논문이 실린 학술지가 어떤 평가 단계에 있는지 나타내는 표시. 논문 한 편의 품질 점수가 아니다.

#### 중요도
알면 좋음

#### 상황 문장
- 한국어 논문이 너무 많아서 양부터 줄이고 싶어
- 등재지에 실렸으면 믿어도 되는 건가 싶어
- 등재지랑 등재 후보가 뭐가 다른 거야
- KCI 등재 학술지에 실린 논문만 써야 해
- 논문이 실린 학술지가 등재지인지 어디서 봐

#### 별칭
- KCI 등재
- 등재지

#### 지시 비교
- 나쁜 지시 (구성 예문): KCI 등재지에 실린 논문이니까 믿을 만하다고 보고 그대로 근거로 써.
  - 결과: 등재는 학술지 평가 단계일 뿐이라, 그 논문의 방법과 주장은 따져지지 않은 채 근거가 된다.
- 좋은 지시 (구성 예문): 결과를 KCI 등재 학술지로 먼저 좁혀서 양을 줄여 줘. 남은 논문이 믿을 만한지는 따로 볼 거야.

#### 함께 살필 상황
- 리스·케이씨아이 (RISS / KCI) | 등재 구분은 KCI 상세검색에서 고른다
- 크랩 테스트 (CRAAP Test) | 논문 한 편이 믿을 만한지는 항목별로 따로 본다
- 근거 등급 (Evidence Tiers) | 학술지 단계와 근거 종류의 등급은 다른 축이다
- 논문 용어로 바꾸기 | 검색어를 고친 뒤에도 결과가 많으면 등재 구분으로 줄인다

#### 실무 기준
[연구할랩, RISS·KCI 논문 검색법](https://www.yeonguhallab.kr/articles/riss-kci)은 등재 구분을 "논문 한 편의 품질 점수가 아니라 그 논문이 실린 학술지가 어떤 평가 단계에 있는지를 나타내는 표시"이자 "근거로 인용할 논문을 고를 때 가장 빠른 필터"라고 쓴다. '기타' 학술지 논문 한 편에 기댈 때는 "그 한 편만으로 주장을 밀어붙이지 말고 등재지 논문 하나를 더 붙여두세요"라고 권한다.

### 같은 기준으로 선별

#### 정의
어디서 어떻게 찾은 글이든, 누가 인용한 글이든 미리 정한 포함 기준을 똑같이 적용해 고르는 것.

#### 중요도
알면 좋음

#### 상황 문장
- 존경하는 교수님이 인용한 글이라 그냥 넣고 싶어
- 유명한 사람이 쓴 글이라 따지기가 망설여져
- 유명한 교수님 논문인데 기준에 안 맞아도 넣어도 돼
- 지인이 추천한 글도 다른 글이랑 똑같은 기준으로 봐야 해
- 유명한 사람 글이라고 기준 없이 넣었더니 치우쳐 보여

#### 지시 비교
- 나쁜 지시 (구성 예문): 이건 내가 믿는 교수님이 인용한 논문이니까 기준 따지지 말고 넣어 줘.
  - 결과: 어떤 글은 기준으로, 어떤 글은 평판으로 들어가 선별 기준이 흔들린다.
- 좋은 지시 (사례): 인용 추적으로 찾은 글도 같은 포함 기준으로 똑같이 걸러.

#### 함께 살필 상황
- 포함 기준 (Eligibility Criteria) | 모든 글에 적용할 기준을 미리 정해 둔다
- 인용 추적 (Citation Chasing) | 인용을 따라 찾은 글이 평판 덕에 쉽게 들어오기 쉽다
- 래터럴 리딩 (Lateral Reading) | 평판 대신 다른 출처가 그 글을 어떻게 다루는지 본다
- 판단유보 | 검토자가 같은 기준을 독립적으로 적용해도 근거가 부족하면 판정을 남겨 둔다

#### 실무 기준
[Backward and Forward Snowballing](https://litrevu.com/blog/snowballing-literature-review-citation-chaining): "A paper found by citation gets no easier ride because someone you respect cited it."

## 5. 믿을 만한지 따지기

막히는 순간: "이 글을 믿어도 되나?" 출처가 누구인지, 주장이 처음 나온 곳이 어디인지, AI가 붙인 인용이 진짜인지 확인하는 단계입니다.

**주요 1차 출처**: 이번 수집에서 이 단계의 근거는 도서관 가이드와 해설 글(2차)이다. 그중 자주 쓴 것은 아래와 같다.
- [Clark College Library, SIFT (The Four Moves)](https://clark.libguides.com/evaluating-information/SIFT)
- [Credo, Lateral Reading: A How-To](https://blog.credoreference.com/lateral-reading-a-how-to)
- [Retraction Watch, Top 10 most highly cited retracted papers](https://retractionwatch.com/the-retraction-watch-leaderboard/top-10-most-highly-cited-retracted-papers/)
- [Hallucinated case law: how to detect fake case citations](https://verdict.io/blog/hallucinated-case-law)

### 시프트 (SIFT)

#### 정의
멈추기, 출처 조사, 더 나은 보도 찾기, 주장 원출처 추적의 네 동작으로 처음 보는 글을 확인하는 방법.

#### 중요도
핵심

#### 상황 문장
- 처음 보는 사이트 글을 공유하려는데 괜찮을까
- 이 글을 믿어도 되나?
- 단톡방에 올라온 글이 진짜인지 빨리 확인하고 싶어
- 처음 보는 사이트인데 이 글을 믿어도 되는지 확인하는 순서가 있어
- 글을 공유하기 전에 믿을 만한지 뭐부터 확인해

#### 별칭
- Four Moves
- 네 가지 동작

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 글 읽고 내용이 맞는지 판단해 줘.
  - 결과: 그 페이지 안에서만 판단해, 글쓴이가 누구인지와 다른 곳에서는 어떻게 다루는지를 확인하지 않는다.
- 좋은 지시 (구성 예문): 이 글 믿기 전에 시프트 순서로 봐 줘. 이 사이트가 누군지, 다른 곳에서 같은 내용을 어떻게 다뤘는지, 주장이 처음 나온 곳이 어딘지.

#### 헷갈리는 말
- 래터럴 리딩 (Lateral Reading) | 그 사이트를 떠나 다른 곳에서 그 출처를 확인하는 읽기 | 출처 하나를 바깥에서 확인하는 동작만 말할 땐 래터럴 리딩, 네 동작 전체를 말할 땐 시프트.

#### 함께 살필 상황
- 1차 자료·2차 자료 (Primary / Secondary Source) | 주장 원출처 추적은 결국 1차 자료 찾기다
- 재인용 (Secondary Citation) | 남의 글 속 인용도 원출처까지 따라가 확인한다
- 교차 검증 | 더 나은 보도 찾기는 다른 곳의 결과와 맞춰 보는 일이다
- 크랩 테스트 (CRAAP Test) | 체크리스트로 한 페이지를 따지는 방식과 비교된다

#### 실무 기준
[SIFT – Persuasion Atlas](https://persuasionatlas.com/posts/sift)는 "Three of its four moves require leaving the page", "SIFT hands students verbs instead"(체크리스트 대신 동사를 준다)라고 쓴다. 네 동작은 Mike Caulfield의 Four Moves이고, [Clark College Library](https://clark.libguides.com/evaluating-information/SIFT)가 정리한다.

### 래터럴 리딩 (Lateral Reading)

#### 정의
원 사이트를 오래 읽지 않고 새 탭을 열어, 그 출처에 대해 다른 곳이 뭐라고 하는지 먼저 보는 읽기.

#### 중요도
핵심

#### 상황 문장
- 사이트가 번듯해서 믿고 싶어
- 단체 소개 페이지만 보면 다 좋은 말뿐이야
- 이 단체가 믿을 만한 곳인지 다른 사이트에서 찾아보고 싶어
- 사이트 소개만 봐서는 어떤 곳인지 모르겠어
- 이 사이트를 남들은 뭐라고 하는지 새 탭으로 찾아봐야 해

#### 별칭
- 수평 읽기

#### 지시 비교
- 나쁜 지시 (사례): 이 사이트 연락처, 저자 이름, 디자인, 광고 수를 보고 믿을 만한지 판단해 줘.
  - 결과: CTRL-F 사전검사에서 사이트를 믿는 이유를 물었을 때 79%가 이런 겉 요소를 들었고, 특정 반성소수자(anti-LGBTQ) 사이트의 숨은 의도를 알아챈 학생은 6%였다.
- 좋은 지시 (구성 예문): 이 사이트를 떠나서 다른 출처가 이 기관을 뭐라고 하는지 먼저 찾아 와. 그다음에 본문을 읽자.

#### 헷갈리는 말
- 시프트 (SIFT) | 래터럴 리딩을 포함한 네 동작의 확인 방법 | 네 동작 전체를 말할 땐 시프트.
- 크랩 테스트 (CRAAP Test) | 한 페이지 안에서 항목별로 따지는 체크리스트 | 페이지 안 표시를 하나씩 점검할 땐 크랩 테스트.
- 버티컬 리딩 (Vertical Reading) | 한 페이지 안에서만 위아래로 따져 보는 읽기 | 페이지 안에만 머무는 읽기를 가리킬 땐 버티컬 리딩.

#### 함께 살필 상황
- 교차 검증 | 다른 곳의 설명과 맞춰 보는 같은 동작이다
- 1차 자료·2차 자료 (Primary / Secondary Source) | 바깥 평판을 본 다음엔 원 자료를 찾는다
- 같은 기준으로 선별 | 평판이나 겉모습에 기대지 않는다

#### 실무 기준
[Credo, Lateral Reading: A How-To](https://blog.credoreference.com/lateral-reading-a-how-to)는 Wineburg와 McGrew의 연구에서 팩트체커가 원 사이트에 "spent barely any time on the original site"라고 소개한다. [The Case for a Lateral Reading Approach](https://canadianteachermagazine.com/2022/09/26/11507/)는 CTRL-F 수치를 싣고, CRAAP 같은 버티컬 리딩을 "outdated approach that is prone to backfire"라고 비판한다.

### 크랩 테스트 (CRAAP Test)

#### 정의
최신성·관련성·권위·정확성·목적 다섯 항목으로 자료 한 편을 점검하는 체크리스트.

#### 중요도
알면 좋음

#### 상황 문장
- 자료 한 편을 항목별로 따져 보고 싶어
- 이 자료 써도 되는지 뭘 기준으로 봐야 할지 모르겠어
- 이 자료를 써도 되는지 점검할 체크리스트가 필요해
- 자료가 믿을 만한지 항목별로 점수를 매기고 싶어
- 과제에 쓸 자료를 어떤 기준으로 점검해야 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 크랩 테스트로 점수 매겨서 통과한 자료만 써.
  - 결과: 통과·탈락 관문처럼 쓰면 항목 사이의 판단이 사라지고, 페이지 안 표시만으로 결론을 낸다.
- 좋은 지시 (구성 예문): 이 자료를 최신성, 관련성, 권위, 정확성, 목적 순서로 한 줄씩 짚어 줘. 점수는 매기지 말고, 판단이 어려운 항목은 바깥 출처로 확인할 거리로 남겨.

#### 헷갈리는 말
- 래터럴 리딩 (Lateral Reading) | 사이트를 떠나 다른 곳에서 그 출처를 확인하는 읽기 | 페이지 바깥에서 평판을 확인할 땐 래터럴 리딩.

#### 함께 살필 상황
- 최신성 (Currency) | 첫 항목 Currency가 9장의 최신성과 같다
- 1차 자료·2차 자료 (Primary / Secondary Source) | 권위와 정확성을 보려면 원 자료를 찾는다
- 등재 구분 | 학술지 평가 단계만으로는 논문 한 편을 판단하지 못한다
- 개발 사전 > 패스/페일 기준·체크 (Pass/Fail) | 크랩 테스트는 통과·탈락을 가르는 기준이 아니라는 점에서 대비된다

#### 실무 기준
[ResearchProspect, The CRAAP Test](https://www.researchprospect.com/how-to-apply-the-craap-test/)는 이 점검이 "not a pass-or-fail gate"라고 쓴다. [TAMUCC Library, CRAAP Test](https://guides.library.tamucc.edu/craap-test)도 같은 다섯 항목을 쓴다. 예문은 원문에 없어 구성했다.

### 재인용 (Secondary Citation)

#### 정의
원문을 직접 보지 않고 다른 글에 인용된 문장을 다시 가져다 쓰는 것.

#### 중요도
핵심

#### 상황 문장
- 기사 속 인용문을 내 글에 옮기고 싶어
- 논문에 나온 남의 말을 원문 확인 없이 써도 되나 싶어
- 다른 논문에 인용된 문장을 그대로 가져다 써도 돼
- 책에서 본 남의 인용문을 원문은 안 보고 쓰려고 해
- 인용한 걸 또 인용해도 괜찮은지 모르겠어

#### 별칭
- 2차 인용
- as cited in

#### 지시 비교
- 나쁜 지시 (사례): B 논문에 인용된 문장을 원문처럼 그대로 내 글에 넣어 줘.
  - 결과: 처음 옮긴 사람의 번역 오류나 뉘앙스 차이가 그대로 옮겨진다.
- 좋은 지시 (사례): B 논문의 참고문헌을 보고 1차 저작물을 찾아서 열람해. 외국어 원전이면 인용 부분을 새로 번역해.

#### 함께 살필 상황
- 재인용 표기 (As Cited In) | 원문을 끝내 못 봤으면 표기로 남긴다
- 인용 추적 (Citation Chasing) | 참고문헌을 따라가는 같은 동작이 원전을 찾는 수단이 된다
- 1차 자료·2차 자료 (Primary / Secondary Source) | 인용된 문장의 원래 자리가 1차 자료다
- 시프트 (SIFT) | 주장 원출처 추적과 같은 동작이다

#### 실무 기준
[논문 재인용 하기](https://m.blog.naver.com/kairoskyk/223050580971)는 "B의 논문의 참고문헌을 보고 1차 저작물을 찾아서 열람하기를 권합니다", "외국어로된 원전을 찾았다면 반드시 새로 번역하기를 추천"이라고 쓴다. [Secondary Citations: When You Can Use Them](https://referencechecker.org/blog/secondary-citations-when-to-use-them)은 재인용이 "often reached for out of convenience rather than genuine necessity"라고 쓴다.

### 할루시네이션 (Hallucination)

#### 정의
유창하고 확신에 차 있지만 틀렸거나 근거 없는 AI 출력.

#### 중요도
핵심

#### 상황 문장
- AI가 쓴 글에 출처가 매끄럽게 붙어 있는데 진짜인지 모르겠어
- AI가 그럴듯한 숫자를 내놨는데 어디서 나온 건지 없어
- AI가 없는 사실을 진짜처럼 지어내서 말해
- 챗GPT가 자신 있게 말했는데 찾아보니 틀린 내용이야
- AI가 거짓말을 하는 것 같은데 왜 그런 거야

#### 별칭
- 환각

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 주제 핵심 사실들 정리해 줘.
  - 결과: 출처를 요구하지 않아 확인할 수 없는 주장이 사실처럼 남는다.
- 좋은 지시 (사례): For every factual claim you make, cite the specific file, line number, or documentation source. If you cannot cite a source, say 'I believe X but cannot verify — please confirm before acting.' (사실 주장마다 파일·줄 번호·문서 출처를 붙여. 출처를 못 대면 '그렇게 생각하지만 확인 못 함, 쓰기 전에 확인해 달라'고 적어.)

#### 헷갈리는 말
- 비위 맞추기 (Sycophancy) | 사용자의 의견이나 기분에 맞춰 답하는 AI의 버릇 | 없는 사실이나 출처를 지어냈을 땐 할루시네이션, 내 의견에 맞춰 주느라 틀린 것을 맞다고 할 땐 비위 맞추기를 쓴다.

#### 함께 살필 상황
- 가짜 인용 점검 (Fake Citation Check) | 붙은 인용이 진짜인지 따로 확인한다
- 제약 조건 (Constraints) | 지어내지 말라는 제약을 처음부터 건다
- 출처 기록 (Provenance Logging) | '확인 못 함' 표시와 '모델 추론' 표시를 함께 쓴다
- 근거 수집과 보고서 분리 | 출처를 다 모은 뒤에 쓰게 해서 지어낼 틈을 줄인다

#### 실무 기준
[LLM-Tutorial, Hallucination and Factuality Evaluation](https://github.com/Al-Hasib/LLM-Tutorial/tree/main/Phase-08-Evaluation-of-LLMs/04-Hallucination-and-Factuality-Evaluation)은 환각이 겉으로는 정상 문장과 구분되지 않는다고 쓴다. [AI Agent Hallucination Prevention](https://ddaekeu3-cyber.github.io/synapse-ai/guide/hallucination-prevention)은 "Agents hallucinate less when required to cite sources for every claim"이라고 쓴다. [2025 EBU-BBC 연구 해설](https://p4sc4l.substack.com/p/the-2025-ebu-bbc-study-exposes-a)에 따르면 AI 어시스턴트의 뉴스 답변 중 45%에 중대한 문제가 있었고 경미한 것까지 치면 81%였으며, 가장 잦은 문제는 출처 표시였다(Gemini 72%).

### 가짜 인용 점검 (Fake Citation Check)

#### 정의
AI가 붙인 인용이 조회되는지, 이름 댄 그 문헌이 맞는지, 인용한 문장이 원문에 실제로 있는지 나눠 확인하는 점검.

#### 중요도
핵심

#### 상황 문장
- AI가 써 준 인용문이 원문에 정말 있는지 확인해야 해
- 판례나 논문 제목은 진짜 있는데 내용이 맞는지 모르겠어
- AI가 알려 준 논문을 검색해도 안 나와
- AI가 단 인용이 진짜 있는 논문인지 확인하고 싶어
- AI가 준 참고 논문 링크를 눌렀더니 다른 논문이 나와

#### 보이는 모습
인용한 판례·논문을 검색하면 조회되지 않거나, 조회돼도 인용문이 본문에 없다.

#### 지시 비교
- 나쁜 지시 (사례): AI가 붙인 판례 인용이 실제로 있는 판례인지만 확인해 줘.
  - 결과: 존재만 보고 넘어가면 실제 판례에 없는 인용문과 틀린 판시가 그대로 남는다.
- 좋은 지시 (사례): 인용마다 조회되는지, 이름 댄 그 사건이 맞는지, 인용문이 판결문에 실제로 있는지 따로 확인해서 표로 줘. (원문 점검: "Does the citation resolve?" / "Is it the case you named?" / "Does the quotation appear in the opinion?")

#### 함께 살필 상황
- 할루시네이션 (Hallucination) | 가짜 인용은 환각이 인용의 모습으로 나타난 것이다
- 본문 인용·참고문헌 (In-text Citation / References) | 둘 다 원 출처를 직접 열어 맞춰 본다
- 출처 기록 (Provenance Logging) | 확인하지 못한 인용은 '확인 못 함'으로 남긴다
- 재인용 (Secondary Citation) | 원문을 직접 열어 보는 같은 습관이다

#### 실무 기준
[Hallucinated case law](https://verdict.io/blog/hallucinated-case-law)는 위 세 가지에 "그 판례가 문장을 뒷받침하는가"를 더해 네 부분으로 나누고, 앞의 셋은 원문과 대조할 수 있지만 넷째는 변호사의 판단이라고 쓴다. 조회되지 않는다고 모두 가짜는 아니니 "없다"와 "여기서는 못 찾았다"를 나누라고 한다. [Damien Charlotin, AI Hallucination Cases](https://www.damiencharlotin.com/hallucinations/)(2026년 12월 29일 확인)는 법원 결정 2,478건을 모았고, 가짜 인용이 2,009건, 없는 인용문이 652건, 내용 왜곡이 1,050건이다. 한 사건이 여러 유형에 들 수 있다. [Plagiarism Tools Miss Hallucinated Citations](https://www.briefcatch.com/blog/blog-plagiarism-tools-miss-hallucinated-citations)는 표절 검사기가 Mata 사건의 가짜 판례 6건을 잡지 못했다고 쓴다. 이 카드는 인용 확인 절차만 다루고 법적 평가는 하지 않는다.

### 철회 논문 (Retracted Paper)

#### 정의
학술지가 공식적으로 철회한 논문. 철회된 뒤에도 인용이 이어지는 일이 많다.

#### 중요도
알면 좋음

#### 상황 문장
- 유명한 옛 논문을 근거로 쓰려는데 괜찮을까
- 많이 인용된 논문이니 믿어도 되겠지 싶어
- 내가 인용한 논문이 나중에 취소됐대
- 이 논문이 철회된 건지 어디서 확인해
- 논문 제목 옆에 Retracted라고 써 있는데 써도 돼

#### 지시 비교
- 나쁜 지시 (사례): 인용 많이 된 대표 논문 위주로 근거를 모아 줘.
  - 결과: 철회된 뒤에도 인용이 쌓인 논문(Wakefield 논문, PREDIMED 등)이 근거로 섞인다.
- 좋은 지시 (구성 예문): 근거 논문마다 Retraction Watch에서 철회·정정 여부를 확인하고 결과를 적어. 철회됐으면 목록에서 빼고 표시해.

#### 함께 살필 상황
- 갱신 (Update) | 철회와 낡음은 둘 다 근거 상태를 다시 보는 일이다
- 근거 확실성 (Certainty of Evidence) | 철회된 연구가 빠지면 결론을 믿을 정도가 달라진다
- 최신성 (Currency) | 오래된 근거는 지금도 맞는지 함께 본다

#### 실무 기준
[Retraction Watch, Top 10 most highly cited retracted papers](https://retractionwatch.com/the-retraction-watch-leaderboard/top-10-most-highly-cited-retracted-papers/)에 따르면 PREDIMED 논문은 철회된 뒤에도 922회 인용됐다.

### 팩트체크 6단계

#### 정의
팩트체크 아이템 찾기 → 검증 가능 여부 판단 → 선행 팩트체크 확인 → 검증 대상 진술문 작성 → 검증 자료 조사 → 결과물 작성의 여섯 단계로 주장 하나를 검증하는 순서.

#### 중요도
알면 좋음

#### 상황 문장
- 주장 하나가 맞는지 차근차근 확인하고 싶어
- 뭐부터 확인해야 할지 순서를 모르겠어
- 정치인이 한 말이 사실인지 순서대로 확인하고 싶어
- 소문이 사실인지 확인해서 글로 쓰려는데 순서를 모르겠어
- 이 주장이 맞는지 확인하려면 어떤 단계를 거쳐야 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 말이 사실인지 확인해 줘.
  - 결과: 검증할 수 있는 주장인지, 이미 누가 검증했는지 보지 않고 바로 판정부터 한다.
- 좋은 지시 (구성 예문): 이 발언에서 검증할 수 있는 주장만 한 문장으로 뽑고, 다른 팩트체크 기관이 이미 검증했는지 먼저 찾아. 그다음에 검증 자료를 모아 판정 근거를 적어.

#### 함께 살필 상황
- 판단유보 | 검증 자료가 모자라면 결론을 보류한다
- 절반의 사실 | 주장 일부만 맞으면 판정 척도의 중간 범주를 쓴다
- 교차 검증 | 선행 팩트체크 확인은 다른 기관 결과와 맞춰 보는 일이다
- 1차 자료·2차 자료 (Primary / Secondary Source) | 검증 자료는 원 자료에서 찾는다

#### 실무 기준
[한국언론진흥재단 '저널리즘 하우투' 팩트체크 기고문](https://kpf.or.kr/front/research/consumerDetail.do?seq=592620)이 팩트체크넷 도식으로 소개한 순서다. 예문은 원문에 없어 구성했다.

### 교차 검증

#### 정의
같은 주장이나 숫자를 다른 기관·다른 종류의 자료와 맞춰 보는 확인.

#### 중요도
핵심

#### 상황 문장
- 출처 한 곳만 보고 믿어도 될지 망설여져
- 인터뷰에서 들은 말이랑 통계가 다르게 들려
- 다른 기관 자료에서도 같은 숫자가 나오는지 맞춰 보고 싶어
- 한 군데 말만 믿기 불안해서 다른 자료로도 확인하고 싶어
- 들은 말이 통계랑 맞는지 다른 출처로 확인해야 해

#### 별칭
- 교차 확인
- 삼각검증 (Triangulation)

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 기사 하나 보고 이 주장 맞는지 판단해 줘.
  - 결과: 출처 한 곳의 오류나 치우침이 그대로 결론이 된다.
- 좋은 지시 (구성 예문): 이 주장을 다른 팩트체크 기관이 이미 검증했는지 찾고, 결과가 다르면 각자의 근거를 나란히 놓아 줘.

#### 헷갈리는 말
- 크로스 레퍼런스 (Cross-reference) | 정해 둔 출처 몇 개의 수치를 서로 맞춰 보는 일 | 정해 둔 출처의 숫자를 맞출 땐 크로스 레퍼런스, 다른 기관·다른 종류의 자료로 주장을 다시 볼 땐 교차 검증.

#### 함께 살필 상황
- 팩트체크 6단계 | 선행 팩트체크 확인 단계가 교차 검증이다
- 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database) | 정량 자료를 다른 종류의 자료와 대조한다
- 1차 조사·2차 조사 (Primary / Secondary Research) | 직접 모은 정성 자료와 기존 정량 자료를 맞춰 본다
- 다중 출처 합의 검증 (MECV) | AI 요약을 여러 출처로 다시 확인하는 같은 생각이다

#### 맥락 예외
시장 조사에서는 직접 모은 정성 자료와 기존 정량 자료를 비교하는 것도 교차 검증이라 한다. 데이터 과학의 교차 검증(cross-validation)은 모델을 평가하는 방법으로 다른 뜻이다.

#### 실무 기준
[한국언론진흥재단 팩트체크 기고문](https://kpf.or.kr/front/research/consumerDetail.do?seq=592620)은 "검증하고자 하는 아이템 고갈에 대한 또 다른 해법은 교차 검증과 협업을 적극 활용하는 것이다"라고 쓰고, [세계의 시장조사](https://www.globalresearchdata.kr/market-research-methodology/)는 "서로 다른 자료를 교차 검증함으로써"라고 쓴다.


### 제작 이력 (Content Credentials / C2PA)

#### 정의
그림이나 소리 같은 파일이 어디서 만들어지고 어떻게 고쳐졌는지 파일에 붙여 두는 기록.

#### 쉬운 설명
식품 포장의 원산지 표시와 비슷합니다. 누가 어떤 도구로 만들고 고쳤는지 적혀 있지만, 표시가 없다고 가짜라는 뜻은 아닙니다.

#### 예시
받은 홍보 사진을 확인 사이트에 올려 보니 AI 도구로 만들었다는 기록이 나온다. 다른 사진은 기록이 없어서, 처음 올라온 곳과 찍은 사람을 따로 찾는다.

#### 중요도
알면 좋음

#### 상황 문장
- 이 그림이 AI로 만든 건지 알고 싶어
- 받은 사진을 누가 어떻게 고쳤는지 알 수 있어?
- AI가 만들었는지 확인하는 사이트에서 아무것도 안 나왔는데 그럼 진짜야?
- 뉴스에 쓸 자료가 원본 그대로인지 확인해야 해
- 내가 만든 그림에 AI로 만들었다는 기록이 남는지 궁금해

#### 별칭
- 콘텐츠 자격 증명
- 콘텐츠 크리덴셜
- 씨투피에이
- AI 이미지 확인

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 사진이 AI로 만든 건지 맞혀 줘.
  - 결과: 눈으로 본 느낌만으로 단정해, 진짜 사진을 가짜라고 하거나 그 반대로 말할 수 있다.
- 좋은 지시 (구성 예문): 이 사진의 출처를 확인하려고 해. 먼저 파일에 제작 이력이 있는지 보는 방법을 알려 줘. 있으면 누가 서명했는지, 어떤 도구로 무엇을 했는지 읽는 법을 적어 줘. 없으면 "알 수 없음"으로 두고, 처음 올라온 곳을 찾는 순서를 알려 줘. 느낌으로 AI인지 단정하지는 마.

#### 헷갈리는 말
- 출처 기록 (Provenance Logging) | 내 글의 주장과 숫자가 어느 자료에서 왔는지 내가 적는 기록 | 받은 그림 파일에 붙은 이력을 볼 땐 제작 이력, 내가 쓴 글의 근거를 남길 땐 출처 기록을 쓴다.
- AI로 만들었다고 알리기 (AI Transparency Notice) | AI를 썼다는 사실을 쓰는 사람에게 밝히는 일 | 받은 그림의 기록을 살피는 것은 제작 이력, 내가 내놓을 때 밝히는 것은 AI로 만들었다고 알리기다.

#### 함께 살필 상황
- 시프트 (SIFT) | 이력이 없으면 처음 올라온 곳과 다른 보도를 찾아본다
- 교차 검증 | 이력이 있어도 사진 속 일이 사실인지는 다른 자료와 맞춰 본다
- 팩트체크 6단계 | 사진과 함께 퍼진 주장까지 확인할 때 순서대로 따라간다

#### 실무 기준
[C2PA의 설명서 2.4판](https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html)(2026년 12월 31일 확인)에 따르면 이 기록에는 언제 어디서 만들었는지, 어떤 도구로 무엇을 고쳤는지, AI를 썼는지를 담을 수 있다. 하지만 기록은 지울 수 있고 늘 완전하지도 않다. 기록이 있느냐 없느냐만으로 파일을 믿을지 정하지 말라고 한다. 기록이 멀쩡해도 사진 속 내용이 사실이라는 뜻은 아니다. [OpenAI의 제작 이력 안내](https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools)(2026년 12월 31일 확인)는 화면을 찍거나 파일 형식을 바꾸기만 해도 기록이 사라질 수 있다고 한다. OpenAI의 확인 사이트는 OpenAI가 남긴 표시만 찾는다. 거기서 아무것도 안 나와도 AI가 만들지 않았다는 증거는 아니다.

## 6. 뽑고 다듬기

여러 자료에서 같은 항목을 뽑고, 표기나 형식을 맞추면서 원래 값과 바뀐 이유를 남기는 단계입니다.

### 추출표 (Data Extraction Form)

#### 정의
문헌마다 같은 항목을 같은 기준으로 뽑아 기록하는 양식.

#### 중요도
핵심

#### 상황 문장
- 자료마다 숫자와 조건을 적는 방식이 달라
- 논문마다 인원수랑 결과를 표 하나에 옮겨 적고 싶어
- 논문 여러 편에서 같은 항목을 뽑아 적을 표가 필요해
- 자료마다 적는 항목이 달라서 표로 비교가 안 돼
- 숫자랑 조건을 어떤 칸으로 나눠 적어야 할지 모르겠어

#### 지시 비교
- 나쁜 지시 (구성 예문): 열 개 논문을 요약해서 표로 줘.
  - 결과: 같은 결과가 다른 이름이나 단위로 기록되어 서로 비교하기 어려워진다.
- 좋은 지시 (구성 예문): 연구 ID, 대상, 측정 시점, 결과값, 근거 쪽을 열로 만들고 처음 다섯 편에 적용해서 애매한 칸을 확인해 줘.

#### 함께 살필 상황
- 포함 기준 (Eligibility Criteria) | 무슨 연구를 추출표 안에 넣을지 미리 정한다
- 값 출처 표시 (Derived Value Flag) | 숫자의 출처를 기록할 칸을 마련한다
- 독립 이중 추출 (Duplicate Extraction) | 같은 양식으로 추출해야 불일치의 이유를 찾을 수 있다

#### 실무 기준
몇 편에 먼저 적용해 판정이 갈리는 칸을 찾아 고친다. 본 작업에서 양식을 바꾸면 버전과 변경 이유를 남긴다. [Cochrane Data Extraction: A Practical, Piloted Playbook](https://papersynapse.com/blog/cochrane-data-extraction)

### 값 출처 표시 (Derived Value Flag)

#### 정의
값이 원문에 보고됐는지, 저자에게 받았는지, 다른 값으로부터 계산하거나 대체했는지 적는 표시.

#### 중요도
핵심

#### 상황 문장
- AI가 빈칸을 그럴듯한 숫자로 채웠어
- 이 숫자가 논문에 있던 값인지 내가 계산한 값인지 헷갈려
- 표에서 어떤 값이 추정한 값인지 표시하고 싶어
- AI가 채운 숫자랑 원문에 있던 숫자를 구분하고 싶어
- 빈칸에 넣은 값이 원문에 없던 거라고 표시해야 해

#### 보이는 모습
추출표에서 같은 결과 열에 원문 값과 계산한 값이 있습니다. 옆 열을 보면 어느 값이 어떻게 만들어졌는지 각각 표시되어 있습니다.

#### 지시 비교
- 나쁜 지시 (구성 예문): 빈칸은 주변 값으로 알아서 메워 줘.
  - 결과: 원문이 보고한 값과 작업자가 만든 값이 섞여 다시 확인할 수 없다.
- 좋은 지시 (구성 예문): 값마다 원문 보고·저자 제공·계산·대체를 표시하고, 계산값에는 입력값과 식을 남겨 줘.

#### 함께 살필 상황
- 추출표 (Data Extraction Form) | 값과 그 출처를 별도 열에 적는다
- 결측치 (Missing Value) | 확인할 수 없는 값은 대체한 값과 구별한다
- 출처 기록 (Provenance Logging) | 원문 위치나 계산 근거를 다시 찾게 한다

#### 실무 기준
원문 보고값, 저자 제공값, 신뢰구간에서 역산한 값과 대체값을 구분한다. [Cochrane Data Extraction: A Practical, Piloted Playbook](https://papersynapse.com/blog/cochrane-data-extraction)

### 독립 이중 추출 (Duplicate Extraction)

#### 정의
같은 자료의 항목을 두 검토자가 서로의 답을 보지 않고 뽑은 뒤 대조하는 방식.

#### 중요도
알면 좋음

#### 상황 문장
- 표로 옮겨 적다가 실수한 값이 있을까 걱정돼
- 두 사람이 따로 옮겨 적고 나중에 맞춰 보게 하고 싶어
- 혼자 표로 옮기니까 틀린 값이 있어도 모르겠어
- 둘이서 같은 논문 값을 뽑았는데 서로 달라
- 옮겨 적은 값에 실수가 없는지 다른 사람이 다시 뽑아 봐야 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 한 사람이 결과를 옮겨 적고 한 번 더 읽어 줘.
  - 결과: 한 사람이 결과 열을 잘못 읽으면 같은 해석으로 다시 확인하게 된다.
- 좋은 지시 (사례): 각 결과를 두 사람이 독립적으로 추출하고, 추출을 시작하기 전에 불일치 해결 규칙을 프로토콜에 기록한다.

#### 함께 살필 상황
- 추출표 (Data Extraction Form) | 두 사람이 같은 항목 정의로 작업한다
- 값 출처 표시 (Derived Value Flag) | 서로 다른 출처의 값을 골랐는지 확인한다
- 정제 기록 (Cleaning Log) | 차이가 난 값과 최종 결정의 이유를 남긴다

#### 실무 기준
독립적으로 입력한 두 결과에서 차이가 나는 칸을 찾는다. 합의가 어려울 때 누가 판정할지 사전에 정한다. [Cochrane Data Extraction: A Practical, Piloted Playbook](https://papersynapse.com/blog/cochrane-data-extraction)

### 타이디 데이터 (Tidy Data)

#### 정의
변수마다 열 하나, 관측마다 행 하나, 관측 단위마다 표 하나를 두는 데이터 구조.

#### 중요도
알면 좋음

#### 상황 문장
- 주차별 측정값이 열 여러 개로 흩어져 있어
- 엑셀 표에 1월 2월 3월이 열로 늘어서 있어서 분석이 안 돼
- 한 칸에 값이 두 개씩 들어 있어서 표를 다시 짜야 해
- 표를 행이랑 열로 어떻게 정리해야 프로그램이 읽어
- 측정값을 한 열에 모으고 싶은데 표 모양이 이상해

#### 지시 비교
- 나쁜 지시 (구성 예문): 주차가 추가될 때마다 오른쪽에 열을 하나 더 붙여 줘.
  - 결과: 주차 조건을 걸 때마다 여러 열의 이름을 읽고 해석해야 한다.
- 좋은 지시 (구성 예문): 사람별 주차별 측정 한 건을 한 행으로 두고, 사람 ID·주차·측정값을 각각 열로 만들어 줘.

#### 함께 살필 상황
- 추출표 (Data Extraction Form) | 어떤 단위에서 어떤 변수를 뽑을지 먼저 정한다
- 표기 통일 (Normalization) | 같은 항목을 여러 이름으로 저장하면 한 변수 안에서도 따로 센다
- 메타데이터 (Metadata) | 각 열의 뜻과 단위를 확인할 수 있게 한다

#### 실무 기준
한 행이 무엇을 관측한 것인지 먼저 정한다. 넓은 표는 관측 단위와 변수 구조에 맞을 때 긴 표로 바꾼다. [Hadley Wickham, Tidy data](http://vita.had.co.nz/papers/tidy-data.html)

### 패싯 (Facet)

#### 정의
열의 값을 종류나 범위별로 모아 건수를 확인하고 해당 행을 골라 보는 기능.

#### 중요도
알면 좋음

#### 상황 문장
- 회사 이름 열에 어떤 값이 섞였는지 보고 싶어
- 한 열에 어떤 값이 몇 개씩 있는지 세어 보고 싶어
- 엑셀 열에서 이상한 값만 골라 보고 싶어
- 값 종류별로 건수를 보면서 해당 행만 걸러 보고 싶어
- 회사 이름이 몇 종류나 들어 있는지 한눈에 보고 싶어

#### 보이는 모습
회사명 열의 고유값이 한 건씩 모여 보입니다. 같은 회사로 보이는 표기 두 개 옆에 서로 다른 건수가 붙어 있습니다.

#### 지시 비교
- 나쁜 지시 (구성 예문): 표를 위에서부터 읽으면서 이상한 값을 찾아 줘.
  - 결과: 반복이 많은 값에 가려 드문 오타나 빈 값이 눈에 잘 띄지 않는다.
- 좋은 지시 (구성 예문): 회사명 열의 고유값과 건수를 보여 주고, 표기가 비슷한 값끼리 확인할 수 있게 해 줘.

#### 함께 살필 상황
- 표기 통일 (Normalization) | 값 분포를 보고 같은 대상의 표기 후보를 찾는다
- 결측치 (Missing Value) | 빈 값이나 특수 표기가 몇 개인지 확인한다
- 메타데이터 (Metadata) | 드문 값을 고치기 전에 열의 뜻과 단위를 확인한다

#### 실무 기준
텍스트 패싯은 값과 건수를, 숫자 패싯은 범위별 분포를 보여 준다. 골라 보는 동작 자체로 원본 값이 바뀌지는 않는다. [OpenRefine, Exploring facets](https://openrefine.org/docs/manual/facets)

### 표기 통일 (Normalization)

#### 정의
같은 대상을 가리키는 여러 표기를 정한 대표값으로 맞추는 작업.

#### 중요도
핵심

#### 상황 문장
- USA와 United States가 표에서 다른 나라로 세어져
- 서울이랑 서울시랑 서울특별시가 다 따로 세어져
- 같은 회사인데 표기가 여러 개라 합계가 안 맞아
- 이름을 띄어 쓴 거랑 붙여 쓴 게 다른 값으로 잡혀
- 표기가 제각각인 나라 이름을 하나로 맞추고 싶어

#### 지시 비교
- 나쁜 지시 (구성 예문): 비슷해 보이는 이름은 전부 하나로 합쳐 줘.
  - 결과: 이름이 비슷한 다른 조직까지 합쳐 건수가 달라질 수 있다.
- 좋은 지시 (구성 예문): 확인된 동의 표기만 대표값으로 바꾸고 원래 표기와 바꾼 표기의 대응표를 줘.

#### 함께 살필 상황
- 패싯 (Facet) | 같은 열에 실제로 들어 있는 표기와 건수를 먼저 본다
- 정제 기록 (Cleaning Log) | 바꾼 값과 이유를 추적할 수 있게 한다
- 중복 제거 (Deduplication) | 표기를 맞춰도 별개의 관측 행은 구별한다

#### 실무 기준
같은 대상을 다르게 쓴 값인지 원자료와 식별자로 확인하고, 대응표를 남긴다. [UND Library, Data Cleaning](https://libguides.und.edu/digitalscholarship/data-cleaning)

### 결측치 (Missing Value)

#### 정의
관측하거나 확인해야 할 값이 기록되지 않은 상태.

#### 중요도
핵심

#### 상황 문장
- 빈칸, N/A, 0이 한 열에 섞여 있어
- 설문에 답을 안 한 칸이 많은데 0으로 채워도 돼
- 데이터 중간중간이 비어 있어서 평균을 내도 되는지 모르겠어
- 빈 값이 있는 사람은 통째로 빼야 하나
- 값이 안 들어온 날이 있어서 그래프가 끊겨

#### 별칭
- 결측값
- MCAR·MAR·MNAR

#### 지시 비교
- 나쁜 지시 (구성 예문): 빈칸이나 N/A는 전부 0으로 바꿔 줘.
  - 결과: 측정하지 않은 값이 실제 0으로 집계돼 결과를 바꾼다.
- 좋은 지시 (구성 예문): 빈칸·해당 없음·실제 0을 원문에서 구분하고, 확인하지 못한 값은 결측으로 표시해 분포부터 보여 줘.

#### 함께 살필 상황
- 패싯 (Facet) | 결측 표기가 어디에 얼마나 모였는지 확인한다
- 값 출처 표시 (Derived Value Flag) | 결측, 원문 보고값, 대체값을 구분한다
- 정제 기록 (Cleaning Log) | 삭제하거나 대체했다면 판단 근거와 영향을 남긴다

#### 실무 기준
빈 값의 뜻은 수집 방식과 변수에 따라 달라진다. [UND Library, Data Cleaning](https://libguides.und.edu/digitalscholarship/data-cleaning)은 빈 값이 N/A, 0, 빈칸처럼 입력한 사람마다 다르게 적힌다고 쓴다. MCAR·MAR·MNAR은 값이 빠질 확률이 무엇에 달렸는지로 결측을 나눈 말이다. [van Buuren, Flexible Imputation of Missing Data](https://stefvanbuuren.name/fimd/sec-MCAR.html)는 누구나 확률이 같은 MCAR은 현실에서 드물고, 우리가 모르는 이유로 빠지는 MNAR은 알아채기 어려울 수 있다고 쓴다.

### 정제 기록 (Cleaning Log)

#### 정의
자료를 손보면서 바꾼 대상과 변경 이유를 남기는 기록.

#### 중요도
핵심

#### 상황 문장
- 표를 손봤는데 어떤 행을 왜 지웠는지 기억이 안 나
- 엑셀 자료를 고친 뒤에 원본이랑 왜 다른지 설명을 못 하겠어
- 내가 숫자를 어떻게 바꿨는지 나중에 남이 따라 할 수 있게 적어 두고 싶어
- 이상한 값을 몇 개 뺐는데 어디에 써 놔야 해
- 설문 응답을 손질했는데 뭘 고쳤냐고 물어보면 답을 못 해

#### 별칭
- 코드북

#### 지시 비교
- 나쁜 지시 (구성 예문): 원본 파일에서 빠르게 고치고 덮어써 줘.
  - 결과: 차이가 어디서 생겼는지 확인하거나 원래 값으로 돌아가기 어렵다.
- 좋은 지시 (사례): 원본 파일의 복사본을 만든 뒤, 값을 변경하기 전에 파일을 검토한다.

#### 함께 살필 상황
- 표기 통일 (Normalization) | 대표값으로 바꾼 행과 기준을 기록한다
- 결측치 (Missing Value) | 결측값을 어떻게 처리했는지 재검토할 수 있게 한다
- 출처 기록 (Provenance Logging) | 변경 전의 원자료를 다시 찾을 수 있게 한다

#### 실무 기준
삭제·수정·대체·표시한 항목을 원래 값, 바꾼 값, 이유와 함께 적는다. 변수 뜻·단위·허용값은 코드북에서 관리할 수 있다. [Data Cleaning in SPSS](https://researchcrave.com/blog/data-cleaning)

## 7. 종합·판정

출처 사이의 공통점과 차이를 비교하고, 확보한 근거로 어디까지 말할 수 있는지 정하는 단계입니다.

### 판단유보

#### 정의
현재 확보한 근거로는 주장의 사실 여부를 판정할 수 없다고 남기는 결정.

#### 중요도
핵심

#### 상황 문장
- 표본이 너무 작아서 사실로 봐도 될지 모르겠어
- 자료가 부족해서 맞다 틀리다를 말 못 하겠어
- 근거가 모자라면 결론을 안 내려도 되는 거야
- 사실인지 아닌지 아직 모르겠다고 써도 돼
- 확인할 자료가 없는데 사실이라고 해야 할지 거짓이라고 해야 할지 모르겠어

#### 지시 비교
- 나쁜 지시 (구성 예문): 찬반 자료 중 많은 쪽으로 결론을 내려 줘.
  - 결과: 비슷한 자료가 여러 번 인용되면 독립적인 근거가 많아 보일 수 있다.
- 좋은 지시 (구성 예문): 판정에 필요한 표본이나 원자료가 부족하면 판단유보로 표시하고, 어떤 근거가 생기면 다시 볼지 적어 줘.

#### 함께 살필 상황
- 팩트체크 6단계 | 원자료와 판정 기준을 확인하고 근거가 충분한지 살핀다
- 절반의 사실 | 확인 불가와 일부 확인을 구분한다
- 갱신 (Update) | 판정을 바꿀 수 있는 근거가 나오면 다시 검토한다

#### 실무 기준
단비뉴스 사례는 하위 집단의 표본이 작고 표본오차가 크다는 지적을 판정에 반영했다. 검토자들이 독립적으로 판단한 뒤 의견 차이를 기록할 수 있다. [단비뉴스, 단비의 도전, 팩트체크에 뛰어들다](https://www.danbinews.com/news/articleView.html?idxno=32156)

### 절반의 사실

#### 정의
검증한 주장에 확인되는 부분과 틀리거나 중요한 맥락이 빠진 부분이 함께 있을 때 쓰는 판정 척도의 한 범주.

#### 중요도
알면 좋음

#### 상황 문장
- 주장 속 숫자는 맞는데 적용 대상을 잘못 말했어
- 말한 숫자는 맞는데 중요한 얘기를 빼먹었어
- 반은 맞고 반은 틀린 주장을 뭐라고 판정해
- 틀린 말은 아닌데 듣는 사람이 오해하게 말했어
- 주장에서 맞는 부분이랑 틀린 부분이 섞여 있어

#### 별칭
- 판정 척도

#### 지시 비교
- 나쁜 지시 (구성 예문): 숫자가 맞으니 주장 전체를 사실로 표시해 줘.
  - 결과: 맞는 숫자가 원문이 뒷받침하지 않는 주장까지 사실처럼 보이게 한다.
- 좋은 지시 (구성 예문): 숫자와 적용 대상을 별개 주장으로 나누고, 각각 무엇이 확인됐는지 근거와 함께 써 줘.

#### 함께 살필 상황
- 판단유보 | 일부가 틀렸다는 근거와 근거를 찾지 못한 상태를 구분한다
- 팩트체크 6단계 | 검증할 수 있는 주장 단위로 먼저 나눈다
- 출처 기록 (Provenance Logging) | 어떤 근거가 어느 부분을 뒷받침하는지 적는다

#### 실무 기준
단비뉴스는 여러 단계의 판정 척도를 사용한다. 실제 판정에선 각 부분의 근거와 빠진 맥락을 공개한다. [단비뉴스, 단비의 도전, 팩트체크에 뛰어들다](https://www.danbinews.com/news/articleView.html?idxno=32156)

### 크로스 레퍼런스 (Cross-reference)

#### 정의
동일한 항목으로 제시된 값을 여러 출처에서 찾아 나란히 대조하는 작업.

#### 중요도
핵심

#### 상황 문장
- 같은 회사 매출인데 출처마다 숫자가 달라
- 같은 숫자가 자료마다 달라서 나란히 놓고 비교하고 싶어
- 회사 직원 수가 기사마다 다른데 어느 출처가 맞아
- 여러 출처에서 같은 항목 값을 찾아 비교해야 해
- 출처 두 곳의 매출 숫자가 왜 다른지 모르겠어

#### 지시 비교
- 나쁜 지시 (구성 예문): 숫자가 다른 경우 평균을 내서 한 줄로 써 줘.
  - 결과: 연결 매출과 별도 매출처럼 기준이 다른 수치가 섞인다.
- 좋은 지시 (사례): 2번, 5번, 8번 출처의 매출 수치를 서로 대조해.

#### 헷갈리는 말
- 교차 검증 | 서로 독립적인 출처로 주장이나 판단을 확인하는 방법 | 이미 모은 수치를 맞춰 볼 땐 크로스 레퍼런스, 서로 다른 경로에서 주장이 뒷받침되는지 볼 땐 교차 검증.

#### 함께 살필 상황
- 교차 검증 | 대조한 출처가 서로 독립적인지 확인한다
- 공식 통계·상업 데이터베이스 (Official Statistics / Commercial Database) | 자료마다 집계 방법과 범위가 다를 수 있다
- 값 출처 표시 (Derived Value Flag) | 원문 값인지 가공해서 얻은 값인지 구분한다

#### 실무 기준
예문의 대조 지시는 원문을 옮겼다. 값이 갈리면 기간·단위·집계 범위와 각 출처가 같은 원자료를 인용하는지 함께 적는다. [Prompt Engineering: Boost LLM Agent Research Performance](https://cybercorsairs.com/five-prompt-changes-that-pushed-a-research-agent-past-perplexity-on-100-phd-level-tasks/)

### 연구 묶어 비교 (Grouping)

#### 정의
공통된 대상·중재·결과·연구 설계를 기준으로 연구를 묶고 묶음별로 결과를 살피는 방식.

#### 중요도
핵심

#### 상황 문장
- 연구마다 결론이 달라 어떤 차이가 중요한지 모르겠어
- 연구마다 대상이 달라서 비슷한 연구끼리 묶어 보고 싶어
- 논문들 결론이 서로 다른데 무엇별로 나눠서 비교해
- 아이 대상 연구랑 어른 대상 연구를 따로 묶어야 해
- 연구 방법이 다른 논문을 한꺼번에 비교해도 돼

#### 지시 비교
- 나쁜 지시 (구성 예문): 효과가 있다고 한 연구와 없다고 한 연구의 편수를 세 줘.
  - 결과: 비교하기 어려운 연구를 같은 조건으로 세어 결과 차이를 가린다.
- 좋은 지시 (구성 예문): 대상, 중재, 결과 지표, 연구 설계별로 계획한 기준에 따라 묶고 그룹 안에서 결과를 비교해 줘.

#### 함께 살필 상황
- 피코 (PICO) | 비교할 대상·중재·비교·결과를 구체화한다
- 포함 기준 (Eligibility Criteria) | 어떤 연구가 어느 비교에 들어가는지 정한다
- 근거 확실성 (Certainty of Evidence) | 묶음 안에서 결과가 얼마나 일관되는지 판단에 반영한다

#### 실무 기준
비교할 묶음은 리뷰 계획 단계에서 정한다. 차이가 보이면 가능한 이유와 그 이유를 확인할 근거를 구분한다. [Cochrane Handbook Chapter 3: Defining the criteria for including studies](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-03)

### 종합 (Synthesis)

#### 정의
여러 자료의 공통점과 차이, 차이를 설명할 수 있는 조건을 한 질문에 맞춰 정리하는 일.

#### 중요도
핵심

#### 상황 문장
- 문헌 고찰이 논문별 요약으로만 이어져
- 논문을 하나씩 요약만 했더니 정리가 안 됐다고 해
- 여러 논문의 공통점이랑 차이점을 묶어서 정리하고 싶어
- 읽은 자료를 요약만 늘어놓지 말고 하나로 엮으래
- 논문별로 요약한 걸 어떻게 하나의 결론으로 정리해

#### 지시 비교
- 나쁜 지시 (구성 예문): 논문별로 발견을 한 문장씩 나열해 줘.
  - 결과: 독자는 개별 결과만 보고 어떤 조건이 다른지 직접 찾아야 한다.
- 좋은 지시 (구성 예문): 디지털 도구 연구를 참여 증가와 산만함 증가로 묶고, 결과를 비교한 뒤 학습 습관이 차이를 설명할 수 있는지 검토해 줘.

#### 함께 살필 상황
- 연구 묶어 비교 (Grouping) | 조건별로 묶으면 공통점과 차이가 드러난다
- 근거 확실성 (Certainty of Evidence) | 서술이 단정적인 정도를 근거에 맞춘다
- 판단유보 | 비교한 뒤에도 설명하기 어려운 차이를 표시한다

#### 실무 기준
지지하는 결과와 반대되는 결과를 같은 기준으로 비교한다. 결과 차이를 설명하는 요인은 확인 수준을 함께 적는다. [ThesisAI, 좋은 문헌 고찰 작성 방법](https://www.thesisai.io/ko/blog/how-to-write-a-literature-review/)

### 근거 확실성 (Certainty of Evidence)

#### 정의
추정한 효과가 특정 범위나 판단 기준 안에 있다고 얼마나 확신할 수 있는지를 나타내는 판단.

#### 중요도
핵심

#### 상황 문장
- 효과 추정치를 결론에 얼마나 강하게 써야 할지 모르겠어
- 효과가 있다고 결론을 세게 써도 될지 약하게 써야 할지 모르겠어
- 연구 결과를 얼마나 믿고 결론을 내도 되는 거야
- 근거가 약한데 효과가 확실하다고 써 버렸어
- 결론에 확실하다와 그럴 수 있다 중에 뭐라고 써야 해

#### 지시 비교
- 나쁜 지시 (구성 예문): 무작위 실험이니까 결과를 확실하다고 써 줘.
  - 결과: 연구 설계 이름만으로 결과 간 차이나 추정의 불확실성을 놓친다.
- 좋은 지시 (구성 예문): 결과별 효과 추정이 얼마나 믿을 만한지 근거와 함께 쓰고, 어떤 범위나 판단 기준에 대한 평가인지 밝혀 줘.

#### 헷갈리는 말
- 프리즈마 (PRISMA) | 체계적 문헌고찰의 방법과 결과를 보고하는 지침 | 문헌 선별 과정을 보고할 땐 프리즈마 흐름도, 효과 추정을 얼마나 믿을지 설명할 땐 근거 확실성.

#### 함께 살필 상황
- 연구 묶어 비교 (Grouping) | 같은 질문에 답하는 연구를 먼저 가려낸다
- 근거 등급 (Evidence Tiers) | 자료 유형 분류와 효과 추정에 대한 확실성 평가를 구분한다
- 판단유보 | 결론을 뒷받침할 근거가 부족한 경우를 표시한다

#### 실무 기준
이 해설에서 확실성은 참 효과가 일정한 범위 또는 기준 안에 있다는 확신이다. 연구 설계는 평가에 쓰이는 요소 중 하나다. [The GRADE approach, Part 1: how to assess the certainty of the evidence](https://www.medwave.cl/revisiones/metodinvestreport/8109.html?lang=en)

### 근거 등급 (Evidence Tiers)

#### 정의
조사에서 채택한 분류 규칙에 따라 근거의 유형과 역할을 표시하는 방식.

#### 중요도
알면 좋음

#### 상황 문장
- 단정적인 결론인데 경험담 하나만 붙어 있어
- 개인 경험담이랑 실험 결과를 똑같은 근거로 쳐도 돼
- 근거마다 얼마나 센 근거인지 등급을 매기고 싶어
- 후기 하나만 보고 결론을 내린 것 같아
- 전문가 의견이랑 연구 중에 어느 쪽 근거가 더 위야

#### 지시 비교
- 나쁜 지시 (구성 예문): 블로그와 벤치마크를 같은 근거로 취급해 결론을 써 줘.
  - 결과: 관찰에서 나온 가설이 통제된 비교로 확인된 결론처럼 읽힌다.
- 좋은 지시 (구성 예문): 핵심 주장마다 근거가 논문·공식 문서·코드·현장 관찰·가설 중 어디에 해당하는지 표시하고 그 근거가 실제로 뒷받침하는 범위만 써 줘.

#### 함께 살필 상황
- 1차 자료·2차 자료 (Primary / Secondary Source) | 주장과 원자료 사이의 거리를 확인한다
- 출처 기록 (Provenance Logging) | 등급을 준 근거를 원문까지 따라갈 수 있게 한다
- 근거 확실성 (Certainty of Evidence) | 결과의 확실성을 판단하는 별도 기준을 적용한다

#### 실무 기준
인용한 A~E 분류는 개인 연구 노트의 예다. 분류 체계를 쓰면 기준을 밝혀 독자가 등급의 의미를 확인할 수 있게 한다. [Prompt Engineering as Behavior Control](https://lin-guanguo.github.io/llm-memory-research/prompt-engineering.research/)

### 다중 출처 합의 검증 (MECV)

#### 정의
여러 검색원과 여러 검증 모델로 요약 문장의 지지·모순을 비교하는 연구 제안.

#### 중요도
알면 좋음

#### 상황 문장
- AI 요약을 한 검색원으로만 확인해도 되는지 걱정돼
- AI 여러 개한테 같은 요약을 확인시키면 더 믿을 만해
- AI 요약이 맞는지 검색 사이트 여러 곳으로 확인하고 싶어
- AI 하나한테만 검증을 맡겨도 되는지 모르겠어
- 여러 AI가 다 맞다고 하면 믿어도 되는 거야

#### 지시 비교
- 나쁜 지시 (구성 예문): 첫 검색 결과에 맞춰 요약을 통째로 다시 써 줘.
  - 결과: 한 검색원의 누락이나 편향이 교정한 요약에도 그대로 남는다.
- 좋은 지시 (구성 예문): 원문과 서로 다른 검색원에서 문장별 근거를 모아 지지와 모순을 표시하고, 근거가 약한 대목만 수정 후보로 보여 줘.

#### 함께 살필 상황
- 교차 검증 | 서로 다른 근거 경로가 실제로 독립적인지 확인한다
- 가짜 인용 점검 (Fake Citation Check) | 모델 간 합의가 있어도 인용 원문과 대조한다
- 출처 기록 (Provenance Logging) | 수정된 문장이 어느 근거에서 왔는지 연결한다

#### 실무 기준
논문은 검색원을 나눠 근거를 모은 뒤 검증 모델 간 합의와 모순을 보고 근거가 약한 부분을 반복적으로 고치는 방법을 제안한다. [Xie & Ni, Cross-platform epistemic verification for improving factual reliability in AI-generated news summarization](https://arxiv.org/abs/2608.05302)

## 8. 기록·인용

독자가 주장과 값의 출처를 찾아가고 검색 과정을 다시 확인할 수 있게 기록하는 단계입니다.

### 재인용 표기 (As Cited In)

#### 정의
원문을 직접 구하지 못해 다른 문헌에서 본 인용을 쓸 때, 어느 문헌에서 읽었는지 밝히는 표기.

#### 중요도
알면 좋음

#### 상황 문장
- 원문을 구하지 못했고 다른 논문에 실린 인용만 봤어
- 원문은 못 봤고 다른 책에서 본 인용인데 출처를 어떻게 적어
- 원문이 절판돼서 다른 논문에 실린 걸 보고 인용했어
- 참고문헌에 원래 논문을 적어 아니면 내가 읽은 논문을 적어
- 남의 논문에서 읽은 인용이라고 어떻게 표시해

#### 지시 비교
- 나쁜 지시 (구성 예문): 다른 논문에서 본 인용이지만 참고문헌에는 원문만 넣어 줘.
  - 결과: 직접 확인하지 않은 내용을 확인한 것처럼 남겨 독자가 인용 경로를 따라가기 어렵다.
- 좋은 지시 (사례): 직접 확인한 문헌만 참고문헌에 기재한다.

#### 함께 살필 상황
- 재인용 (Secondary Citation) | 남의 글에서 본 인용을 쓰기 전 원문을 찾아본다
- 본문 인용·참고문헌 (In-text Citation / References) | 본문의 재인용 경로와 참고문헌 항목을 대조한다
- 출처 기록 (Provenance Logging) | 실제로 읽은 자료의 페이지를 남긴다

#### 실무 기준
본문에서 원 저자와 자신이 읽은 문헌을 함께 드러낸다. 구두점과 참고문헌 형식은 제출할 곳의 규정을 확인한다. [논문 작성에서의 재인용과 참고문헌 표기법 이해](https://m.blog.naver.com/kairoskyk/223278216667)

### 본문 인용·참고문헌 (In-text Citation / References)

#### 정의
본문 주장 옆의 짧은 인용 표시와 글 끝에 둔 상세 서지 정보 목록.

#### 중요도
핵심

#### 상황 문장
- 초안을 고치고 나니 본문에 있는 출처가 참고문헌에서 안 보여
- 논문에 DOI가 있는데 참고문헌에 어떤 주소를 적어야 할지 모르겠어
- 남의 글에서 가져온 문장 옆에 출처를 어떻게 적어야 해
- 리포트 맨 뒤에 읽은 자료 목록을 어떤 순서로 써
- 교수님이 글 중간에도 누가 한 말인지 표시하래

#### 별칭
- 디오아이
- DOI
- 서지 정보

#### 지시 비교
- 나쁜 지시 (구성 예문): 글 끝에 찾은 출처 목록을 붙여 줘.
  - 결과: 출처 목록을 읽어도 어느 문장의 근거인지 파악하기 어렵다.
- 좋은 지시 (구성 예문): 본문 인용과 참고문헌을 양방향 대조하고, 논문 식별에 DOI가 있는 경우 참고문헌에 DOI 링크를 기록해 줘.

#### 함께 살필 상황
- 가짜 인용 점검 (Fake Citation Check) | 목록에 있는 자료가 실제 주장도 뒷받침하는지 확인한다
- 재인용 표기 (As Cited In) | 간접으로 읽은 자료의 인용 경로를 표시한다
- 링크 부식 (Link Rot) | 참고문헌의 주소가 끊기면 식별자나 보관본으로 찾는다

#### 실무 기준
저자·날짜·제목·출처를 원 출판물에서 대조한다. DOI는 자료를 가리키는 식별자이며 주소 형태는 https://doi.org/에 식별자를 붙여 쓴다. [University of Portland, APA Style (7th Edition) Citation Guide](https://libguides.up.edu/apa/introduction)

### 식 ([sic])

#### 정의
오류처럼 보이는 표기를 원문 그대로 옮겼음을 직접 인용 안에 표시하는 방법.

#### 중요도
알면 좋음

#### 상황 문장
- 직접 인용하려는 문장에 맞춤법 오류가 있어
- 인용할 원문에 오타가 있는데 고쳐서 옮겨도 돼
- 원문에 있던 맞춤법 오류인데 내가 틀린 것처럼 보여
- 틀린 글자를 원문 그대로 인용했다고 표시하고 싶어
- 인용문 안에 sic라고 써 있는데 무슨 뜻이야

#### 지시 비교
- 나쁜 지시 (구성 예문): 인용문에서 오타만 고쳐서 그대로 인용한 것으로 처리해 줘.
  - 결과: 편집된 문장이 원문의 표현으로 남는다.
- 좋은 지시 (구성 예문): 직접 인용의 표기를 원문과 대조하고, 오류가 그대로임을 밝혀야 하는 위치에 [sic]를 붙여 줘.

#### 함께 살필 상황
- 본문 인용·참고문헌 (In-text Citation / References) | 인용문과 원문의 서지 정보를 함께 남긴다
- 재인용 표기 (As Cited In) | 직접 구하지 못한 원문의 오류를 확인한 것처럼 적지 않는다
- 출처 기록 (Provenance Logging) | 원문 위치를 남겨 표기를 다시 확인할 수 있게 한다

#### 실무 기준
원문과 대조해 전사 실수인지 먼저 확인한다. 표시가 필요한 경우 제출할 곳의 인용 규칙을 따른다. [[인용방법과 출처 쓰는법] 과제와 논문에서 각주 작성](https://m.blog.naver.com/zaza_u/222760685585)

### 접근 날짜 (Access Date)

#### 정의
웹페이지를 확인한 날짜. 내용이 바뀔 수 있는 출처에는 당시 보관본 주소도 남길 수 있다.

#### 중요도
알면 좋음

#### 상황 문장
- 웹페이지 인용문이 어떤 시점의 내용인지 나중에 확인하고 싶어
- 인용한 웹페이지가 바뀌어도 지금 본 판본을 다시 열고 싶어
- 인터넷 자료는 언제 봤는지 날짜도 적어야 해
- 웹페이지 내용이 바뀔까 봐 지금 모습을 저장해 두고 싶어
- 참고문헌에 웹페이지를 본 날짜를 어떻게 적어

#### 별칭
- 확인 날짜
- Perma.cc
- Wayback Machine
- 보관 링크

#### 지시 비교
- 나쁜 지시 (구성 예문): 접속한 웹페이지는 주소만 참고문헌에 넣어 줘.
  - 결과: 같은 주소가 다른 내용을 보여 주면 당시 인용을 확인하기 어렵다.
- 좋은 지시 (구성 예문): 원 주소와 확인 날짜를 적고, 바뀔 수 있는 페이지는 Perma.cc나 Wayback Machine으로 확인한 판본의 보관 주소도 남겨 줘.

#### 함께 살필 상황
- 콘텐츠 드리프트 (Content Drift) | 현재 페이지와 인용 당시 보관본을 대조한다
- 링크 부식 (Link Rot) | 원 주소가 끊겨도 보관 주소로 판본을 찾는다
- 최신성 (Currency) | 확인 날짜와 자료가 다루는 기간을 각각 기록한다

#### 실무 기준
접근 날짜는 확인 시점이며 발행일과 다르다. 보관 서비스가 저장한 시점과 내용이 실제 인용한 판본과 일치하는지도 확인한다. [CASRAI, Link Rot in Citations and How to Prevent It](https://web.archive.org/web/20261206020536/https://casrai.org/guides/link-rot-in-citations-and-how-to-prevent-it)(2026년 12월 6일 보관본, 원래 글은 내려감)은 자료를 처음 쓸 때 바로 보관하고, 접근 날짜를 적고, 원래 주소와 보관본 주소를 함께 남기라고 한다.

### 검색 기록 (Search Log)

#### 정의
어느 출처에서 언제 어떤 쿼리와 필터를 써서 몇 건을 얻었는지 적는 기록.

#### 중요도
핵심

#### 상황 문장
- 다른 사람이 같은 검색을 해 보려는데 내가 쓴 검색어가 없어
- 어디서 어떤 검색어로 찾았는지 기록을 안 남겨서 다시 못 찾겠어
- 검색한 날짜랑 검색어랑 몇 건 나왔는지 적어 두고 싶어
- 지난번에 뭐라고 검색했는지 기억이 안 나
- 논문을 어떻게 검색했는지 기록을 내라고 해

#### 별칭
- 재현 가능한 검색

#### 지시 비교
- 나쁜 지시 (구성 예문): 검색한 사이트 이름과 최종으로 남긴 논문 수만 적어 줘.
  - 결과: 검색 조건을 복원할 수 없고 결과가 왜 줄었는지도 설명하기 어렵다.
- 좋은 지시 (구성 예문): 검색원별 날짜·검색식·필터·결과 수를 적고, 선별 전에 제거한 중복 건수도 남겨 줘.

#### 함께 살필 상황
- 검색식 (Search String) | 데이터베이스별로 사용한 식 전체를 남긴다
- 중복 제거 (Deduplication) | 원래 건수와 중복을 뺀 건수를 따로 적는다
- 프리즈마 (PRISMA) | 검색과 선별에 쓰인 건수를 흐름도에 반영한다

#### 실무 기준
검색을 재현하려면 검색원과 검색식을 함께 남긴다. 흐름도에서 검색원별 초기 건수와 선별 과정의 감소를 따라갈 수 있어야 한다. [PRISMA Flow Diagram Explained With an Example](https://ijcrt.org/blog_ijcrt/prisma-flow-diagram-explained-with-an-example.html)

### 출처 기록 (Provenance Logging)

#### 정의
주장·값·결정이 어느 원자료에서 왔고 어떤 변환이나 추론을 거쳤는지 남기는 기록.

#### 중요도
핵심

#### 상황 문장
- AI 결론과 자료에 실제로 나온 내용이 한 문단에 섞여 있어
- 이 문장이 자료에서 나온 건지 AI가 생각한 건지 모르겠어
- 보고서 숫자가 어느 자료에서 왔는지 되짚어 보고 싶어
- 이 결론이 어떤 자료에서 나왔는지 남겨 두고 싶어
- AI가 쓴 내용마다 원래 자료를 연결해서 기록하게 하고 싶어

#### 지시 비교
- 나쁜 지시 (구성 예문): 보고서 끝에 링크 몇 개만 달아 줘.
  - 결과: 독자가 어떤 근거가 어떤 주장을 뒷받침하는지 찾기 어렵다.
- 좋은 지시 (구성 예문): 주장별로 문서와 쪽 또는 문단을 연결하고, 모델 추론은 추론이라고 표시해 줘.

#### 헷갈리는 말
- 제작 이력 (Content Credentials / C2PA) | 그림·영상 파일에 붙어 있는, 만들고 고친 기록 | 내 글의 근거를 남길 땐 출처 기록, 받은 그림이 어떻게 만들어졌는지 볼 땐 제작 이력을 쓴다.
- 저장한 까닭 남기기 (Save Context) | 자료를 왜 담았는지나 어디에 쓸지 함께 남기는 것 | 어디서 왔는지 남길 땐 출처 기록, 왜 담아 두었는지 남길 땐 저장한 까닭 남기기다.

#### 함께 살필 상황
- 값 출처 표시 (Derived Value Flag) | 보고값·계산값·대체값의 출처를 이어 붙인다
- 본문 인용·참고문헌 (In-text Citation / References) | 외부에 내는 글에서 주장과 서지 항목을 연결한다
- 정정 (Correction) | 틀린 주장에서 출처와 정정 대상까지 따라갈 수 있다

#### 실무 기준
자료 위치와 검토자의 해석을 서로 다른 칸에 두면 근거를 다시 확인할 수 있다. [AI Agent Hallucination Prevention](https://ddaekeu3-cyber.github.io/synapse-ai/guide/hallucination-prevention)

### 저장한 까닭 남기기 (Save Context)

#### 정의
나중에 다시 보려고 자료를 저장할 때, 왜 담았는지나 어디에 쓸지를 함께 남기는 것.

#### 중요도
알면 좋음

#### 상황 문장
- 저장해 둔 스크린샷을 왜 저장했는지 기억이 안 나
- 참고 이미지를 모았는데 어디에 쓰려고 했는지 까먹었어
- 북마크를 잔뜩 모았는데 왜 담았는지 몰라서 못 지우겠어
- 예전에 급하게 적은 메모를 봐도 무슨 뜻인지 모르겠어
- 자료를 저장할 때 이유도 한 줄 같이 적어 두고 싶어

#### 별칭
- 저장 이유
- 저장 메모
- 북마크 메모

#### 지시 비교
- 나쁜 지시 (구성 예문): 이 링크들 정리해 줘.
  - 결과: 주제별로 묶여도, 제목과 내용만으로는 왜 담았는지 알기 어려울 수 있다.
- 좋은 지시 (구성 예문): 저장한 링크 20개를 표로 만들어 줘. 칸은 제목, 주소, 담은 까닭, 쓸 곳으로 나눠 줘. 까닭은 짐작해서 채우지 말고, 내가 적어 둔 메모가 없으면 비워 두고 나에게 물어봐 줘.

#### 헷갈리는 말
- 출처 기록 (Provenance Logging) | 주장이나 값이 어느 자료에서 왔는지 남기는 기록 | 어디서 왔는지 남길 땐 출처 기록, 왜 담아 두었는지 남길 땐 저장한 까닭 남기기다.
- ADR (Architecture Decision Record) | 기술을 고른 이유와 대가를 남기는 기록 | 이미 내린 기술 결정의 이유는 ADR, 아직 쓰지 않은 자료를 담은 까닭은 저장한 까닭 남기기다.

#### 함께 살필 상황
- 접근 날짜 (Access Date) | 웹페이지를 저장할 때 본 날짜도 함께 적는다
- 검색 기록 (Search Log) | 어떤 검색을 하다가 찾은 자료인지 남긴다
- 출처 기록 (Provenance Logging) | 담아 둔 자료를 글에 쓸 때 어디서 왔는지 잇는다

#### 실무 기준
**저장한 까닭은 잊기도 한다.** [CiteSee 연구](https://arxiv.org/abs/2302.07302)(Chang 외 2023, 2027년 1월 1일 확인)의 사전 면담 5명에게서, 저장한 논문을 다시 열고도 왜 저장했는지 기억하지 못했다는 말이 나왔다. 연구진이 만든 논문 읽기 도구에는 본문에 인용된 논문을 저장하면 그때 읽던 논문과 인용한 문장을 자동으로 남기는 기능도 있었고, 6명이 이 도구를 1~2주 써 보았다. 한 참가자는 제목과 초록만으로는 왜 저장했는지 알기에 대개 부족한데, 함께 남은 문장을 보니 더 잘 알겠다고 했다. 논문을 찾아 읽는 사람들의 이야기라, 스크린샷이나 사진에서도 같은지는 알 수 없다.

**저장하는 방법에 따라 까닭을 남길 수 있는 정도가 다르다고 본 연구도 있다.** [웹 자료를 모으는 방법 연구](https://informationr.net/ir/10-1/paper207.html)(Bruce 외 2004, 2027년 1월 1일 확인)의 저자들은 이 점에서 북마크를 낮게, 나에게 보내는 이메일을 높게 매겼다. 재어 본 값이 아니라 저자들의 평가이고, 2004년 도구의 이야기다.

이 사전의 권장: 다시 쓸 것 같은 자료부터 까닭이나 쓸 곳을 한 줄 적는다. 급하면 보던 쪽의 주소와 눈에 띈 문장만이라도 남긴다. 까닭을 적은 사람과 적지 않은 사람을 견준 실험은 찾지 못했다. 영어 이름은 널리 굳은 말을 찾지 못해 이 사전이 붙였다.

## 9. 낡은 근거 다시 보기

예전에 쓴 근거가 지금도 열리는지, 같은 내용을 가리키는지, 새 근거가 결론을 바꾸는지 확인하는 단계입니다.

### 링크 부식 (Link Rot)

#### 정의
인용한 링크가 가리키던 자료를 그 주소에서 더 이상 열 수 없는 현상.

#### 중요도
알면 좋음

#### 상황 문장
- 예전 보고서의 참고 링크가 오류 페이지로 열려
- 참고문헌에 있는 링크를 눌렀더니 없는 페이지라고 나와
- 몇 년 전에 적어 둔 링크가 이제 안 열려
- 사이트가 없어져서 인용한 링크가 다 깨졌어
- 링크가 나중에 안 열릴까 봐 미리 저장해 두고 싶어

#### 지시 비교
- 나쁜 지시 (구성 예문): 깨진 링크만 지워서 보고서를 정리해 줘.
  - 결과: 현재 주소가 끊겼다는 이유로 당시 검토한 근거까지 사라진다.
- 좋은 지시 (구성 예문): 열리지 않는 링크를 목록으로 만들고, 원 주소와 제목을 남긴 채 영구 식별자나 보관본이 있는지 찾아줘.

#### 함께 살필 상황
- 콘텐츠 드리프트 (Content Drift) | 접속은 되지만 인용한 내용이 사라진 경우를 구분한다
- 접근 날짜 (Access Date) | 그날 본 판본과 보관본을 찾는 데 도움이 된다
- 본문 인용·참고문헌 (In-text Citation / References) | 제목·저자·DOI로 자료를 다시 찾는다

#### 실무 기준
웹 인용의 소실은 링크가 끊어지는 경우와 주소는 열리지만 내용이 달라지는 경우를 포함한다. 각각 다른 방식으로 확인한다. [Klein et al. 2014, Scholarly Context Not Found: One in Five Articles Suffers from Reference Rot](https://journals.plos.org/plosone/article/file?id=10.1371%2Fjournal.pone.0115253&type=printable)

### 콘텐츠 드리프트 (Content Drift)

#### 정의
같은 URL은 열리지만 내용이 인용 당시와 달라지는 현상.

#### 중요도
알면 좋음

#### 상황 문장
- 링크는 열렸는데 인용한 문구가 지금 페이지에 안 보여
- 링크는 그대로인데 페이지 내용이 예전이랑 달라졌어
- 인용한 문장이 페이지에서 사라져서 거짓말한 것처럼 됐어
- 같은 주소인데 내가 봤던 문구가 바뀌어 있어
- 페이지가 고쳐지기 전 내용을 다시 보고 싶어

#### 보이는 모습
원 URL은 정상적으로 열립니다. 인용 당시 보관본과 비교하면 해당 문구나 표가 달라져 있습니다.

#### 지시 비교
- 나쁜 지시 (구성 예문): 주소가 열리니까 인용이 확인된 것으로 표시해 줘.
  - 결과: 페이지 접속 결과만으로는 인용한 내용이 그대로 있는지 알 수 없다.
- 좋은 지시 (구성 예문): 현재 페이지와 인용 시점의 보관본을 비교해서 달라진 문구나 표를 표시해 줘.

#### 함께 살필 상황
- 링크 부식 (Link Rot) | 원 주소가 아예 열리지 않는 문제도 확인한다
- 접근 날짜 (Access Date) | 어느 시점의 보관본을 비교할지 찾는다
- 출처 기록 (Provenance Logging) | 당시 인용한 문단과 현재 원문을 구별한다

#### 실무 기준
웹 참조의 손상에는 접속 불가와 내용 변경이 모두 포함된다. 당시 판본과 현재 판본을 따로 남긴다. [Klein et al. 2014, Scholarly Context Not Found: One in Five Articles Suffers from Reference Rot](https://journals.plos.org/plosone/article/file?id=10.1371%2Fjournal.pone.0115253&type=printable)

### 갱신 (Update)

#### 정의
기존 조사 질문과 결론에 새 근거나 방법의 변화가 영향을 주는지 검토하고 그 결과를 문서에 반영하는 작업.

#### 중요도
핵심

#### 상황 문장
- 작년에 만든 보고서를 다시 쓰기 전에 어디부터 다시 봐야 할지 모르겠어
- 제품은 새 버전인데 작업 문서는 이전 버전의 요구사항을 설명하고 있어
- 예전 보고서에 새로 나온 자료를 반영해야 해
- 작년 보고서를 올해 걸로 고치려는데 전부 다시 조사해야 해
- 새 연구가 나왔는데 우리 보고서 결론도 바꿔야 해

#### 별칭
- 문서 버전 이력

#### 지시 비교
- 나쁜 지시 (구성 예문): 기존 보고서 날짜만 올해로 바꿔 줘.
  - 결과: 자료가 낡았는데도 최신 검토를 마친 것처럼 보인다.
- 좋은 지시 (구성 예문): 질문이 아직 중요한지와 결론에 영향을 줄 새 자료나 방법이 나왔는지 확인하고, 바뀐 판단과 그 이유를 날짜와 함께 적어 줘.

#### 함께 살필 상황
- 검색 기록 (Search Log) | 원래 검색의 종료일과 조건을 알아야 이어서 찾을 수 있다
- 리빙 리뷰 (Living Systematic Review) | 새 근거를 수시로 반영해야 할 질문인지 확인한다
- 정정 (Correction) | 새 근거를 반영하는 작업과 기존 오류를 바로잡는 작업을 각각 기록한다

#### 실무 기준
갱신하면서 범위·기준·방법을 바꿨다면 독자가 알 수 있게 적는다. 제품 문서는 제품 버전과 문서 수정 이력을 연결해 어떤 요구사항이 달라졌는지 확인한다. [Cochrane Handbook Chapter IV: Updating a review](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-iv)

### 리빙 리뷰 (Living Systematic Review)

#### 정의
최신 근거를 정해 둔 주기로 찾고, 기준을 충족한 근거를 지속적으로 통합하는 체계적 문헌고찰.

#### 중요도
알면 좋음

#### 상황 문장
- 새 연구가 계속 나와 결론을 자주 다시 봐야 해
- 새 연구가 나올 때마다 정리한 글을 계속 고쳐야 해
- 몇 달마다 새 논문을 찾아서 결론에 더하고 싶어
- 한 번 쓰고 끝내지 말고 연구를 계속 이어서 정리하고 싶어
- 연구가 너무 빨리 나와서 정리한 글이 금방 낡아

#### 지시 비교
- 나쁜 지시 (구성 예문): 논문이 나올 때마다 보고서에 한 줄씩 적어 줘.
  - 결과: 검색을 언제 했고 어떤 새 연구를 반영했는지 알기 어렵다.
- 좋은 지시 (구성 예문): 검색 주기, 새 근거를 포함할 기준, 새 판을 공개할 조건을 프로토콜에 정해 줘.

#### 함께 살필 상황
- 갱신 (Update) | 자료를 반영하고 바뀐 결론과 방법을 공개한다
- 검색 기록 (Search Log) | 회차별로 검색 조건과 범위를 확인한다
- 근거 확실성 (Certainty of Evidence) | 새 연구를 더한 뒤 결론에 대한 확신이 어떻게 바뀌는지 평가한다

#### 실무 기준
결정에 중요한 질문이고 근거의 불확실성이 크며, 결론을 바꿀 새 근거가 나올 가능성이 있는 경우를 우선 검토한다. [Elliott et al. 2017, Living systematic review series 소개](https://researchmgt.monash.edu/ws/files/239724873/106996193_oa.pdf)

### 최신성 (Currency)

#### 정의
자료를 확인하려는 질문의 기준 시점에 비추어, 자료가 언제 만들어졌고 어느 기간을 다루는지 따지는 기준.

#### 중요도
핵심

#### 상황 문장
- 올해 나온 보고서인데 숫자는 언제 수집했는지 모르겠어
- 몇 년 전 자료인데 지금 써도 되는지 모르겠어
- 기사는 최근 건데 안에 있는 통계는 옛날 거야
- 이 자료가 너무 오래된 건지 어떻게 판단해
- 글이 언제 쓰인 건지 날짜가 안 보여

#### 지시 비교
- 나쁜 지시 (구성 예문): 발행일이 가장 최근인 보고서의 숫자를 사용해 줘.
  - 결과: 최근에 발행한 글에 실린 낡은 수치를 최신 관측치로 오해한다.
- 좋은 지시 (구성 예문): 발행일, 실제 관측 기간, 마지막 갱신일을 따로 적고, 질문에서 원하는 기간을 충족하는 자료인지 보여 줘.

#### 함께 살필 상황
- 최신 정보 기간 지정 | 어떤 기간의 근거가 필요한지 검색 전에 정한다
- 메타데이터 (Metadata) | 관측 기간과 갱신일은 데이터 설명에서 확인한다
- 접근 날짜 (Access Date) | 페이지를 본 시점과 자료 자체의 시점을 구분한다

#### 실무 기준
자료가 얼마나 자주 바뀌는지와 이 질문에서 필요한 시점을 함께 본다. 날짜를 찾지 못하면 확인 불가로 기록한다. [ResearchProspect, The CRAAP Test](https://www.researchprospect.com/how-to-apply-the-craap-test/)

### 정정 (Correction)

#### 정의
이미 공개한 글의 오류를 고치고 무엇을 언제 왜 바꿨는지 독자에게 밝히는 조치.

#### 중요도
핵심

#### 상황 문장
- 공개한 보고서에 잘못 옮긴 숫자가 있다는 제보가 왔어
- 이미 올린 글에 틀린 숫자가 있어서 고쳐야 해
- 글을 몰래 고쳐도 되는지 고쳤다고 알려야 하는지 모르겠어
- 보고서를 보낸 뒤에 잘못 쓴 내용을 발견했어
- 공개한 글에서 틀린 걸 고쳤다고 어떻게 알려

#### 지시 비교
- 나쁜 지시 (구성 예문): 숫자만 조용히 바꿔 줘.
  - 결과: 앞서 읽은 독자가 어느 부분을 다시 봐야 하는지 알 수 없다.
- 좋은 지시 (구성 예문): 오류가 나온 위치와 기존 값·수정 값, 수정 날짜와 근거를 적고 결론이 달라지는지도 알려 줘.

#### 함께 살필 상황
- 출처 기록 (Provenance Logging) | 오류가 생긴 원자료와 인용 위치를 확인한다
- 갱신 (Update) | 새 정보에 따른 변경인지 기존 오류에 대한 정정인지 확인한다
- 접근 날짜 (Access Date) | 변경 전후에 확인한 웹 자료를 구분한다

#### 실무 기준
판정과 결론에 영향을 준 오류라면 영향 범위도 함께 밝힌다. 정정 내역과 독자가 오류를 알릴 경로를 찾기 쉽게 둔다. [What is the IFCN Code of Principles for fact-checkers?](https://theclaimregistry.com/ifcn-code-of-principles-explained/)
