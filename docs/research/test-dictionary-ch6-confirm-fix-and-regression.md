# 테스트 사전 6장 · 고친 뒤 다시 확인

결함을 고친 뒤 원래 실패했던 조건에서 수정 효과를 다시 확인하는 일(수정 확인)과, 수정의 영향이 닿는 기존 동작이 그대로인지 확인하는 일(회귀 확인)을 구별한다. 대표 사례는 1장의 중복 저장이다. 확인한 범위와 아직 확인하지 않은 범위를 나눠 적는 기준도 정한다. 1장 기준은 [1장 조사 노트](test-dictionary-criteria.md)를 따른다. [ADR-0004](../adr/0004-situation-card-encyclopedia.md)

## 1차 출처에 문서화된 사례

### 수정 확인과 회귀 시험의 구분 · ISTQB CTFL v4.0.1 §2.2.3

- **적용 조건**　결함을 없애려고 컴포넌트나 시스템을 바꿨다. [ISTQB CTFL v4.0.1 §2.2.3, p.30](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30)
- **기대 결과**　시험에 수정 확인과 회귀 시험이 함께 들어간다. 수정 확인은 원래 결함이 제대로 고쳐졌는지 확인한다. 위험에 따라 그 결함 때문에 실패했던 시험을 모두 다시 실행하거나, 수정에 필요했던 변경을 다루는 새 시험을 추가한다. 시간이나 비용이 부족하면 결함으로 생긴 실패를 재현하는 시험 단계만 실행하고 그 실패가 나타나지 않는지 보는 데로 줄일 수 있다. 회귀 시험은 이미 수정 확인을 마친 수정까지 포함해 변경이 나쁜 영향을 일으키지 않았는지 확인한다. 그 영향은 같은 컴포넌트, 같은 시스템의 다른 컴포넌트, 연결된 다른 시스템, 환경에까지 미칠 수 있다. [ISTQB CTFL v4.0.1 §2.2.3, pp.30–31](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30)
- **판단 근거**　실러버스는 회귀 시험의 범위를 정하기 전에 먼저 영향 분석을 하도록 권한다. 영향 분석은 소프트웨어의 어느 부분이 영향을 받을 수 있는지 보여 준다. 회귀 시험 묶음은 반복 실행되고 릴리스마다 늘어나므로 자동화 후보로 든다. 같은 문서 §2.3은 운영 중인 시스템의 변경을 시험할 때 변경의 구현이 성공했는지와 바뀌지 않은 부분의 회귀를 함께 확인하고, 범위는 변경의 위험도, 기존 시스템의 크기, 변경의 크기에 따른다고 적는다. [ISTQB CTFL v4.0.1 §2.2.3·§2.3, p.31](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=31)

### 영향에 따라 다시 실행할 시험 고르기 · Azure Pipelines Test Impact Analysis

- **적용 조건**　Azure Pipelines의 Visual Studio Test 작업 v2에서 Test Impact Analysis(TIA)를 켜고, 관리 코드(.NET Framework 앱·서비스)와 시험이 같은 컴퓨터에서 실행된다. [Microsoft Learn · Test Impact Analysis](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)
- **기대 결과**　커밋마다 그 커밋을 검증하는 데 필요한 시험만 골라 실행한다. 선택 대상은 영향을 받는 기존 시험, 이전에 실패한 시험, 새로 추가한 시험이다. TIA가 이해할 수 없는 커밋, 예를 들어 HTML이나 CSS 파일 변경에서는 전체 시험을 실행한다. [Microsoft Learn · Test Impact Analysis](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)
- **판단 근거**　문서는 정해 둔 주기마다 전체 시험을 실행하도록 설정하기를 권하고, 빌드 변수 `DisableTestImpactAnalysis`로 특정 빌드에서 전체 시험을 강제할 수 있게 한다. 영향 분석이 닿지 않는 변경에서는 선택 범위를 좁히지 않는다는 사례로 읽는다. 다중 컴퓨터 구성, 데이터 기반 시험, .NET Core는 지원 범위 밖이다. [Microsoft Learn · Test Impact Analysis](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)

## 사전용 구성 예문

아래 예문의 기록 저장 화면과 수정 내용은 가상이다. 실제 판정은 해당 제품이 합의한 요구사항과 수정 범위를 근거로 삼는다.

### 수정 확인 · 중복 저장

> 중복 저장을 고쳤대. 전에는 실패했던 경우가 이제 되고, 정상 저장도 계속 되는지 확인하고 싶어.

- **적용 조건**　수정 전에 실패를 재현한 시작 상태와 조작을 그대로 쓴다. 같은 초안에서 하나의 저장 작업이 진행되는 동안 저장 버튼을 연달아 두 번 누른다.
- **기대 결과**　저장 성공이 확인되면 그 작업의 확정 기록이 한 건이다. 결함 때문에 실패했던 시험을 모두 다시 실행하고, 수정에 맞춰 필요한 시험이 생기면 추가한다.
- **판단 근거**　1장 `불변 조건` 카드의 기준과 결함 보고의 재현 절차를 사용한다. 수정 확인의 정의와 범위는 ISTQB CTFL §2.2.3을 따른다. [1장 조사 노트](test-dictionary-criteria.md) · [ISTQB CTFL v4.0.1 §2.2.3](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30)

### 회귀 확인 · 수정이 바꾼 저장 경로의 기존 동작

> 중복 저장을 막으려고 저장 요청 처리를 바꿨대. 원래 되던 저장은 다 그대로야?

- **적용 조건**　이번 수정이 바꾼 코드나 요청 경로를 함께 쓰는 기존 동작을 먼저 고른다. 예를 들어 한 번 눌러 저장, 응답을 못 받은 뒤 같은 저장 재전송, 다른 초안의 별개 저장이다.
- **기대 결과**　각 동작이 수정 전에 합의한 기준을 그대로 지킨다. 한 번 눌러 저장하면 기록이 한 건 생기고, 같은 저장 재전송은 기록을 늘리지 않으며, 다른 초안의 저장은 별개 기록으로 남는다.
- **판단 근거**　각 동작의 기존 요구사항과 1장 기준을 사용한다. 고르는 범위는 영향 분석에 따르고, 영향을 판단하지 못한 동작은 통과로 적지 않는다. [ISTQB CTFL v4.0.1 §2.2.3, p.31](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=31) · [Microsoft Learn · Test Impact Analysis](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)

### 보고 · 실행한 범위와 남은 범위

> 다시 확인했다고만 쓰면 어디까지 본 건지 몰라. 뭘 적어야 해?

- **적용 조건**　수정 확인과 회귀 확인을 마치고 결과를 보고한다.
- **기대 결과**　실행한 범위에는 어떤 조건을 어느 환경에서 몇 번 실행해 무엇을 관찰했는지 적는다. 남은 범위에는 영향 여부를 판단하지 못했거나 아직 실행하지 못한 동작을 적는다.
- **판단 근거**　Azure Pipelines TIA가 분석할 수 없는 변경에서 전체 시험으로 돌아가는 것처럼, 영향을 모르는 동작은 조용히 빼지 말고 남은 범위로 표시한다. 기록 형식은 개발 사전 `검증 내역` 카드를 따른다. [Microsoft Learn · Test Impact Analysis](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)

## 함께 살필 상황과 용어의 경계

| 용어 | 이럴 때 쓴다 | 적용 범위 |
| --- | --- | --- |
| **수정 확인 테스트 (Confirmation Testing)** | 고친 결함이 원래 실패했던 조건에서 더는 실패하지 않는지 지금 확인할 때. | 결함 때문에 실패했던 시험의 재실행과 수정에 맞춘 새 시험. [ISTQB CTFL v4.0.1 §2.2.3](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30) |
| **회귀 테스트 (Regression Test)** (개발 사전) | 수정의 영향이 닿는 기존 동작이 깨지지 않았는지 확인하거나, 같은 실패를 다음 변경에서도 잡도록 시험을 남길 때. | 영향 분석으로 고른 기존 동작. 개발 사전 카드의 정의는 고친 문제의 재발 확인까지 포함하므로 두 카드가 `헷갈리는 말`로 서로를 가리킨다. |
| **리그레션 (Regression)** (개발 사전) | 회귀 확인에서 전에 되던 동작이 이번 수정 뒤 깨진 것을 발견해 보고할 때. | 시험이 아니라 현상을 가리킨다. |
| **재현 절차 (Steps to Reproduce)** (개발 사전) | 수정 확인에 쓸 시작 상태와 조작 순서를 가져올 때. | 수정 전 결함 보고에 적힌 절차. |
| **검증 내역 (Validation) / 테스트 방법** (개발 사전) | 실행한 범위와 남은 범위를 기록할 때. | 실제로 입력한 조건과 관찰 결과의 기록. |
