# 나답게 살기 (nadaum)

수지 웰치의 『어떻게 나를 만들 것인가』 틀(15가지 가치관, 8가지 인지 영역, 커리어 특성 나침반)로
**가치관·적성·성격을 스스로 정의하고, 매일 그 기준으로 하루를 돌아보는 개인용 웹앱(PWA)**이다.

- 사용자는 **나**와 가입한 **지인**. 아이폰·아이패드·Mac 랩탑에서 같은 기록을 본다.
- 지금은 MVP 전 단계의 '나 맞춤' 시제품이다. 결제, 공유 기능은 만들지 않는다. 각자의 기록은 RLS로 본인만 본다.
- 처음 데이터(`src/data/`)는 내 자기평가다. 지인 계정(가입 때 `fresh_start` 표시)은 빈 기록으로 시작한다 (`src/lib/account.js`).

## 나와 일하는 방식 (가장 중요)

- 나는 **코딩 입문자**다. 무엇을 왜 하는지 짧게 설명하며 진행해 줘. 전문 용어는 처음 나올 때 한 줄로 풀어 줘.
- **한 번에 한 가지만** 한다. 화면 하나, 기능 하나를 끝내고 브라우저에서 확인한 뒤 다음으로 간다.
- 파일을 여러 개 바꾸거나 패키지를 설치하기 전에는 **계획을 먼저 보여 주고** 내 확인을 받는다.
- 터미널 명령을 실행하기 전에 그 명령이 무슨 일을 하는지 한 줄로 말해 준다.
- 에러가 나면 원인을 쉬운 말로 설명하고, 고친 뒤 무엇이 바뀌었는지 알려 준다.
- 커밋 메시지는 한국어로, "무엇을 했는지" 한 줄로 쓴다.
- 이 파일에 없는 결정(새 라이브러리, 구조 변경)은 혼자 정하지 말고 먼저 물어본다.

## 기술 스택 (결정됨)

| 영역 | 선택 |
|---|---|
| 앱 형태 | PWA (`vite-plugin-pwa`) — 사파리에서 '홈 화면에 추가' |
| 프레임워크 | React + Vite, **JavaScript** (TypeScript 쓰지 않음) |
| 화면 이동 | `react-router-dom` |
| 스타일 | 일반 CSS + CSS 변수(`src/styles/tokens.css`). **Tailwind·UI 라이브러리 쓰지 않음** |
| 글꼴 | `pretendard` npm 패키지 |
| 데이터 | 1주차 localStorage → 2주차부터 **Supabase** (Postgres + RLS) |
| 로그인 | Supabase 이메일 + 비밀번호. 가입은 서버 함수 `supabase/functions/signup`이 메일 확인 없이 계정을 만든다. Supabase 비밀값 `INVITE_CODE`를 적으면 초대 코드가 있어야 가입된다 (지금은 비워 둠) |
| AI | Claude API를 **Vercel 서버 함수** `api/coach.js`에서만 호출 |
| 배포 | GitHub → Vercel 자동 배포 |

## 폴더 구조

```
nadaum-app/
├─ CLAUDE.md
├─ docs/                      # 참고 자료 (수정하지 말고 읽기만)
│  ├─ prototype.html          # 지금 동작하는 웹 프로토타입. 화면·문구·동작의 기준
│  ├─ self-definition-data.json  # 가치관 15·인지 영역 8·나침반 4·자화상 초기 데이터
│  ├─ glossary.json           # 용어 27개의 뜻 (가치관: 높으면/낮으면/헷갈리는 가치, 인지 영역: 유형 3개, 나침반: 세부 요소)
│  ├─ 용어설명_시안.png        # 용어 설명 기능 시안
│  ├─ assessment-design.json  # AI 측정 흐름, 점수 기준, 항목별 질문
│  ├─ ai-coach-prompt.md      # AI 코치 시스템 프롬프트 (가치관 모드 + 도구 모드)
│  └─ design-tokens.json      # 디자인 시스템 토큰
├─ api/
│  └─ coach.js                # Vercel 서버 함수 (3주차)
├─ public/                    # 앱 아이콘 등
└─ src/
   ├─ main.jsx, App.jsx       # 라우터와 하단 탭
   ├─ styles/tokens.css       # design-tokens.json → CSS 변수
   ├─ data/                   # 초기 데이터 (docs/의 JSON에서 옮김)
   ├─ lib/storage.js          # 저장 (localStorage → Supabase 교체 지점은 여기 하나)
   ├─ lib/coach.js            # /api/coach 호출
   ├─ components/             # Icon, ValueCard, SevenCells, Tag, Button, TabBar 등
   └─ pages/                  # Home, Values, Traits, Today, Tools, Proust
```

## 명령어

- `npm install` — 패키지 설치
- `npm run dev` — 개발 서버 (브라우저에서 확인)
- `npm run build` — 배포용 빌드
- 배포는 GitHub에 push하면 Vercel이 자동으로 한다.

## 화면 (docs/prototype.html 기준)

하단 탭 5개: **자화상 / 가치관 / 적성·성격 / 오늘 / 도구**

1. **자화상(홈)** `/` — 자화상 한 문장, 중심 가치 카드 4개(점수 높은 순), 커리어 특성 나침반, 지켜볼 간격, 지난 7일 점, '오늘의 나 돌아보기' 버튼
2. **가치관** `/values` — 15개 카드(점수순/이름순). 펼치면 갈망·실현 7칸, 이유, 반대 성향, 마음이 지나온 길, 도구에서 담은 근거, 'AI와 함께 들여다보기'
3. **적성·성격** `/traits` — 탭: 인지 영역 8(유형 타일 3개, 확실성, 근거) / 나침반 4
4. **오늘** `/today` — 에이전시·유데모니아 질문(있었어/조금/아직이야 + 한 줄), 매일 바뀌는 질문, 7일 기록
5. **도구** `/tools` — 10개 도구. 앱 진행(프루스트 설문 등) / 외부 검사 결과 기록(MBTI·애니어그램·360도 피드백) / 노션 작성 대기
6. **프루스트 설문** `/tools/proust` — 한 화면에 질문 하나, AI 한 걸음 더·요약·단서 담기
7. **용어 사전** `/tools/glossary` — 가치관 15 / 인지 영역 8 / 나침반 4 탭과 검색

**용어 설명 (docs/glossary.json, 시안: docs/용어설명_시안.png)**
- 가치관·인지 영역 목록의 이름 옆, 나침반 카드 제목 옆에 ⓘ 버튼 → 아래에서 올라오는 시트로 뜻을 보여 준다
- 가치관 시트: 영문 원어, 한 문장 뜻, 갈망이 높으면/낮으면, 헷갈리기 쉬운 가치와의 차이, 나의 자기평가, '이 카드 열기'
- 인지 영역 시트: 뜻 + 유형 3개 설명(내가 고른 유형에 '✓ 지금 나'), 확실성
- 나침반 시트: 뜻 + 세부 요소(예: 대담성 = 지구력·직언력·결단력), 지금 나의 상태
- 펼친 카드 안에도 '어떤 뜻일까?' 링크를 둔다. ⓘ 버튼도 48px 터치 영역을 지킨다

## 데이터 모델

1주차 localStorage 키: `nadaum` 하나에 `{values, cog, proust, tools, daily}` 객체로 저장 (프로토타입과 같은 모양).

2주차 Supabase 테이블 (모든 테이블에 `user_id`, `created_at`, RLS: 본인 행만 읽기·쓰기):

| 테이블 | 주요 컬럼 |
|---|---|
| `values` | `value_id`, `desire`(1–7), `practice`(1–7, 비어 있을 수 있음), `reason`, `counter` |
| `value_history` | `value_id`, `desire`, `practice`, `note`, `date` |
| `cognitive` | `area_id`, `selected_type`, `certainty`(높음/낮음/미정), `evidence` |
| `daily_checks` | `date`, `agency`, `agency_note`, `eudemonia`, `eud_note`, `question`, `answer` |
| `tool_answers` | `tool_id`, `question_index`, `answer`, `follow_up`, `follow_answer`, `reflection` |
| `evidence` | `value_id`, `source`(예: 프루스트 3), `quote`, `date` |

- 점수는 **자기평가**다. AI는 제안만 하고, 확정은 내가 한다. AI 제안과 내 확정값이 다르면 `note`에 남긴다.
- 갈망 점수 기준: 1 없어도 괜찮아 / 4 놓을 수도 있어 / 7 어떤 대가로도 포기 어려움.

## 디자인 규칙 (나답게 살기 디자인 시스템)

`docs/design-tokens.json`을 `src/styles/tokens.css`의 CSS 변수로 옮겨 쓴다. 색을 코드에 직접 적지 않는다.

- 색: 배경 `#FAF9F6`, 글자·주요 버튼 네이비 `#263D52`, 선택 배경 세이지 `#A8B7A2`, 아이콘·선택 테두리 딥세이지 `#52725E`, 변화·진행 테라코타 `#B96A51`, 카드 `#FFFDFA`, 구분선 `#E9E1D4`
- 테라코타는 18px 굵게 이상의 숫자·도형에만. 작은 글자는 `terracotta-text`
- 글자: 화면 제목 26px Bold, 핵심 문장 24px Bold, 섹션 제목 19px SemiBold, 본문·입력 16px, 보조 13–14px, 줄 높이 1.5–1.6
- 레이아웃: 기준 390px, 좌우 여백 20px, 간격 8·12·16·24·32px, 카드 모서리 20px, 버튼·입력 14px
- 누르는 것은 모두 **48×48px 이상**
- 한 화면에 **주요 CTA(네이비 채움 버튼)는 하나**. 보조는 테두리, 건너뛰기는 글자 버튼
- 선택 상태는 **색 + 체크·테두리**로 표시 (색만으로 구분하지 않음)
- 아이콘은 같은 굵기의 선 아이콘(24px, 1.6px) + 텍스트 라벨. 책·식물·햇살 일러스트는 작게만

## 말투 규칙

- 수지 웰치 용어는 그대로 쓴다: 에이전시, 유데모니아, 스코프, 갈망, 진단형 문제 해결사, 탐구성, 확실성 등
- 앱의 모든 문구는 다정한 **존댓말(해요체)** 로 쓴다 (12/18 사용자 요청: "전부 존댓말로")
- 질문·안내는 나를 들여다보게 하는 다정한 말로. 예: "오늘, 누군가의 기대가 아니라 내 마음이 고른 순간이 있었나요?"
- 실패를 말하지 않는다: '못 지켰어요' 대신 '아직이에요'
- 책 부록의 질문 문구는 개인용이라 괜찮지만, 나중에 공개 MVP로 갈 때는 직접 쓴 문장으로 바꿔야 한다

## AI 코치 (3주차)

- 브라우저 → `POST /api/coach` → Vercel 서버 함수가 Claude API 호출 → 답을 돌려준다
- API 키는 Vercel 환경 변수 `ANTHROPIC_API_KEY`에만 둔다. **코드, `.env` 커밋, 브라우저 어디에도 키를 넣지 않는다**
- 모델은 환경 변수 `CLAUDE_MODEL`로 바꿀 수 있게 하고, 기본값은 `claude-sonnet-5-5`
- 시스템 프롬프트는 `docs/ai-coach-prompt.md`를 따른다 (가치관 모드 / 인지 영역 / 도구 모드)
- AI 답의 마지막 ```json 블록에서 제안값을 읽는다. 읽지 못하면 다시 요청할 수 있게 안내한다
- 한 질문씩, 다정한 존댓말. 힘든 감정이 크게 드러나면 탐구를 멈추고 안부를 먼저 묻는다

## 보안

- `.env`, API 키, Supabase service role 키는 절대 커밋하지 않는다 (`.gitignore` 확인)
- 브라우저에는 Supabase **anon 키**만 쓴다. 보호는 RLS로 한다
- 사용자 입력은 화면에 넣을 때 React 기본 방식으로만 표시한다 (`dangerouslySetInnerHTML` 쓰지 않음)

## 진행 순서

| 주 | 할 일 | 완료 기준 |
|---|---|---|
| 1주 | Vite+React 시작 → tokens.css → TabBar → 6개 화면과 용어 설명을 한 개씩 옮김 → localStorage 저장 → PWA → Vercel 배포 | 아이폰 홈 화면 아이콘으로 열린다 |
| 2주 | Supabase 프로젝트·테이블·RLS → 로그인(매직 링크 + 6자리 코드) → `lib/storage.js`를 Supabase로 교체 | 세 기기에서 같은 기록이 보인다 |
| 3주 | `api/coach.js` → 가치관·인지 영역 AI 측정 → 프루스트 설문 AI(한 걸음 더·요약·단서) | 프로토타입과 같은 기능이 내 앱에서 돈다 |

실제 기록은 개발하는 동안 claude.ai의 웹 프로토타입에 쌓는다. 옮겨 오기는 2주차 이후에 따로 정한다.
