// 가치관 15개 — docs/prototype.html·self-definition-data.json에서 옮김.
// score = 갈망(1–7, 자기평가), practice = 실현(아직 없으면 null)
// opening·tradeoff = AI와 들여다볼 때 쓰는 첫 질문과 맞바꾸기 질문
import { isFreshStart } from '../lib/account.js'
const MINE = [
  {
    "id": "agency",
    "name": "에이전시",
    "desc": "내 뜻대로 산다 · 자기 결정권",
    "short": "나의 선택",
    "icon": "compass",
    "score": 7,
    "practice": null,
    "reason": "명령·지시받기보다 각자 자율적으로 해내는 것을 선호한다. 내 뜻대로 살고 싶은 갈망이 매우 크다.",
    "counter": "남 눈치와 타인의 시선을 많이 신경 쓴다.",
    "history": [
      {
        "score": 4,
        "note": "노션 토글의 초기 자기평가",
        "date": "12/03"
      },
      {
        "score": 7,
        "note": "자화상 정리 시 갱신",
        "date": "12/08"
      }
    ],
    "opening": "최근에 '이건 내가 정했다' 또는 '이건 남이 정해서 답답했다'고 느낀 순간이 있나요?",
    "tradeoff": "연봉을 20% 더 주는 대신, 일하는 방식과 시간을 회사가 전부 정한다면 받아들일 건가요?"
  },
  {
    "id": "eudemonia",
    "name": "유데모니아",
    "desc": "잘 먹고 노는 기술 · 웰빙",
    "short": "돌봄과 즐거움",
    "icon": "heart",
    "score": 7,
    "practice": null,
    "reason": "스스로를 챙기고 기분 좋게 만들며, 내가 선택한 방식으로 풍족함을 채울 때 행복하다.",
    "counter": "",
    "history": [
      {
        "score": 7,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "최근 스스로를 잘 챙겼다고 느낀 날은 어떤 날이었나요?",
    "tradeoff": "중요한 시기라서 몇 주 동안 운동, 취미, 좋은 식사를 모두 끊어야 한다면 어떤 기분일 것 같나요?"
  },
  {
    "id": "scope",
    "name": "스코프",
    "desc": "자극을 향한 열망 · 도전과 배움",
    "short": "새로운 경험",
    "icon": "sunrise",
    "score": 6,
    "practice": null,
    "reason": "예측 가능한 고요함은 나에게 고통이다. 새로운 것을 시도하며 풍족한 삶을 살고 싶다.",
    "counter": "불안도 많아서 뛰어들고 시작하는 것을 두려워한다.",
    "history": [
      {
        "score": 6,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "최근 새로운 걸 시도하면서 살아 있다고 느낀 경험이 있나요?",
    "tradeoff": "앞으로 5년이 지금과 거의 똑같을 거라고 확정된다면, 안도감과 답답함 중 어느 쪽이 더 클까요?"
  },
  {
    "id": "beholderism",
    "name": "비홀더리즘",
    "desc": "보는 즐거움의 미학",
    "short": "아름다움과 미감",
    "icon": "flower",
    "score": 6,
    "practice": null,
    "reason": "아름다운 것에 끌린다. 나의 만족을 위해 차려입고 인테리어를 한다.",
    "counter": "귀차니즘이 심해 오래 지속하지는 못한다.",
    "history": [
      {
        "score": 6,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "공간이나 외모, 물건이 아름다워서 기분이 확 좋아졌던 순간이 있나요?",
    "tradeoff": "기능은 완벽하지만 보기 싫은 공간에서 매일 일해야 한다면 버틸 수 있나요?"
  },
  {
    "id": "voice",
    "name": "보이스",
    "desc": "창의적인 자기 표현",
    "short": "나다운 표현",
    "icon": "speech",
    "score": 6,
    "practice": null,
    "reason": "내 개성을 드러내고 내가 누구인지 알아주길 바라는 욕망이 있다.",
    "counter": "평가에 대한 두려움으로 시작이 어렵다.",
    "history": [
      {
        "score": 6,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "'이게 나다운 표현이다'라고 느낀 결과물이나 순간이 있나요?",
    "tradeoff": "내 이름과 개성이 전혀 드러나지 않는 일만 계속해야 한다면 괜찮을까요?"
  },
  {
    "id": "radius",
    "name": "레이디어스",
    "desc": "세상에 주는 영향력",
    "short": "선한 영향",
    "icon": "ripple",
    "score": 5,
    "practice": null,
    "reason": "사회에 선한 영향력을 주고 싶은 갈망은 있다.",
    "counter": "논란이나 비판을 감수하면서까지 원하지는 않는다.",
    "history": [
      {
        "score": 5,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "누군가에게 좋은 영향을 줬다고 느껴서 뿌듯했던 적이 있나요?",
    "tradeoff": "내가 한 일이 세상에 아무 흔적도 남기지 않는다면 아쉬울까요?"
  },
  {
    "id": "place",
    "name": "플레이스",
    "desc": "내가 사는 곳이 나다",
    "short": "나의 장소",
    "icon": "pin",
    "score": 5,
    "practice": null,
    "reason": "적응력이 높아 어디든 살 수는 있다.",
    "counter": "더럽고 복잡한 도시, 날씨가 안 좋은 곳은 힘들다.",
    "history": [
      {
        "score": 5,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "어떤 장소에 있을 때 가장 나답다고 느끼나요?",
    "tradeoff": "조건은 좋지만 날씨나 환경이 맞지 않는 도시로 이사해야 한다면 갈 건가요?"
  },
  {
    "id": "achievement",
    "name": "어치브먼트",
    "desc": "정상을 향한 갈증",
    "short": "보여지는 성취",
    "icon": "flag",
    "score": 4,
    "practice": null,
    "reason": "성과를 내고 인정받고 싶은 욕구가 어느 정도 있다.",
    "counter": "심한 편은 아니다.",
    "history": [
      {
        "score": 4,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "성과를 인정받았을 때 가장 기뻤던 순간은 언제였나요?",
    "tradeoff": "아무도 모르는 큰 성공과, 모두가 알아주는 평범한 성과 중 하나를 고른다면요?"
  },
  {
    "id": "affluence",
    "name": "어플루언스",
    "desc": "돈",
    "short": "원하는 생활",
    "icon": "coin",
    "score": 4,
    "practice": null,
    "reason": "가난하게 살고 싶지는 않다. 웰빙과 연결되는 집은 중요하다.",
    "counter": "돈이 최우선은 아니고 만족하는 수준이 있다.",
    "history": [
      {
        "score": 4,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "돈 때문에 선택이 달라졌던 경험이 있나요?",
    "tradeoff": "정말 하고 싶은 일인데 수입이 지금의 절반이라면 할 건가요?"
  },
  {
    "id": "belonging",
    "name": "빌롱잉",
    "desc": "함께일 때 빛나는 유대감",
    "short": "깊은 관계",
    "icon": "people",
    "score": 4,
    "practice": null,
    "reason": "오래 혼자 지내면 우울하다. 깊은 관계를 선호한다.",
    "counter": "얕은 관계엔 의미를 못 느끼고 개인주의가 더 크다.",
    "history": [
      {
        "score": 4,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "어떤 사람들과 함께 있을 때 가장 편하고 빛난다고 느끼나요?",
    "tradeoff": "몇 달 동안 혼자 지내며 원하는 일만 할 수 있다면 기쁠까요, 외로울까요?"
  },
  {
    "id": "familycentrism",
    "name": "패밀리센트리즘",
    "desc": "삶의 중력은 가족",
    "short": "가족",
    "icon": "house",
    "score": 3,
    "practice": null,
    "reason": "가족에 대한 고민이 내 결정에 영향을 주는 게 불편하다.",
    "counter": "유대감 높은 가정을 보면 부러움도 있다.",
    "history": [
      {
        "score": 3,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "가족 때문에 중요한 결정을 바꾼 적이 있나요? 그때 기분은 어땠나요?",
    "tradeoff": "가족 행사와 나에게 중요한 계획이 겹치면 어느 쪽을 고를 것 같나요?"
  },
  {
    "id": "workcentrism",
    "name": "워크센트리즘",
    "desc": "일이 곧 삶",
    "short": "일",
    "icon": "case",
    "score": 3,
    "practice": null,
    "reason": "일도 중요하지만 웰빙을 해치는 수준으로 하고 싶지는 않다.",
    "counter": "",
    "history": [
      {
        "score": 3,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "일에 몰입해서 시간 가는 줄 몰랐던 적이 있나요?",
    "tradeoff": "생활이 보장된 채 1년 동안 일을 완전히 쉬어도 된다면 쉴 건가요?"
  },
  {
    "id": "cosmos",
    "name": "코스모스",
    "desc": "믿음의 질서",
    "short": "믿음",
    "icon": "star",
    "score": 3,
    "practice": null,
    "reason": "믿음이 가는 종교가 있어 '소울'도 챙기고 싶다.",
    "counter": "너무 빠져들고 싶지는 않다.",
    "history": [
      {
        "score": 3,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "믿음이나 영적인 시간이 위로가 됐던 순간이 있나요?",
    "tradeoff": "그런 시간이 일상에서 완전히 사라진다면 허전할까요?"
  },
  {
    "id": "nonsibi",
    "name": "논 시비",
    "desc": "타인을 위한 헌신",
    "short": "헌신",
    "icon": "hand",
    "score": 2,
    "practice": null,
    "reason": "돕긴 하지만 최우선은 아니다. 적당한 거리가 편하다.",
    "counter": "추가 탐색이 필요하다.",
    "history": [
      {
        "score": 2,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "누군가를 도왔을 때 보람이 컸던 기억이 있나요?",
    "tradeoff": "매주 내 시간의 상당 부분을 누군가를 돕는 데 써야 한다면 보람과 부담 중 어느 쪽이 클까요?"
  },
  {
    "id": "luminance",
    "name": "루미넌스",
    "desc": "대중적 인정과 유명세",
    "short": "스포트라이트",
    "icon": "spot",
    "score": 2,
    "practice": null,
    "reason": "모두에게 유명해지고 싶은 마음은 별로 없다.",
    "counter": "주변 사람들에게 사랑받고 싶은 욕심은 있다.",
    "history": [
      {
        "score": 2,
        "note": "초기 자기평가",
        "date": "12/03"
      }
    ],
    "opening": "많은 사람의 주목을 받았던 순간, 기분이 어땠나요?",
    "tradeoff": "많은 사람이 나를 알아보는 삶과, 주변 몇 명만 나를 깊이 아는 삶 중 어느 쪽이 끌리나요?"
  }
]

// 새로 가입한 지인 계정은 내 점수·이유·지나온 길 없이 빈 칸으로 시작한다 (lib/account.js)
export const VALUES = isFreshStart()
  ? MINE.map((v) => ({ ...v, score: null, practice: null, reason: '', counter: '', history: [] }))
  : MINE
