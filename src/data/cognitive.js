// 인지 영역 8개 — docs/prototype.html·self-definition-data.json에서 옮김.
// selected = 지금 고른 유형 (없으면 null = 보류), cert = 확실성(높음/낮음/미정)
// discovery = AI와 들여다볼 때 쓰는 질문 (3주차)
import { isFreshStart } from '../lib/account.js'
const MINE = [
  {
    "id": "time",
    "name": "시간 감각",
    "icon": "clock",
    "question": "시야가 얼마나 멀리 가나요?",
    "types": [
      {
        "name": "미래집중형",
        "icon": "clock"
      },
      {
        "name": "현재집중형",
        "icon": "steps"
      },
      {
        "name": "균형집중형",
        "icon": "bridge"
      }
    ],
    "selected": null,
    "cert": "미정",
    "evidence": "큰 그림을 보지만 몇 주·몇 달 안에 진전이 보여야 힘이 나요.",
    "discovery": "1년 뒤에야 성과가 보이는 큰 목표와, 매주 성과가 보이는 작은 목표 중 어느 쪽에서 더 오래 버티나요?",
    "history": []
  },
  {
    "id": "approach",
    "name": "업무 접근 방식",
    "icon": "bridge",
    "question": "한 파트를 깊게, 아니면 여러 파트를 연결하나요?",
    "types": [
      {
        "name": "제너럴리스트",
        "icon": "grid"
      },
      {
        "name": "스페셜리스트",
        "icon": "lens"
      },
      {
        "name": "가교형",
        "icon": "bridge"
      }
    ],
    "selected": "가교형",
    "cert": "낮음",
    "evidence": "목적과 여러 파트의 흐름을 연결하는 쪽으로 손이 가요.",
    "discovery": "처음 보는 분야 5개를 얕게 아는 것과, 한 분야를 깊게 아는 것 중 어느 쪽이 더 즐거운가요?",
    "history": []
  },
  {
    "id": "visual",
    "name": "시각 비교 속도",
    "icon": "eye",
    "question": "디테일을 얼마나 빠르고 정밀하게 보나요?",
    "types": [
      {
        "name": "매의 눈",
        "icon": "eye"
      },
      {
        "name": "흐린 눈 (재확인 필수형)",
        "icon": "redo"
      },
      {
        "name": "리스트 확인형",
        "icon": "steps"
      }
    ],
    "selected": "흐린 눈 (재확인 필수형)",
    "cert": "높음",
    "evidence": "여유가 있어도 숫자·문자 차이를 놓치는 경험이 반복됐어요.",
    "discovery": "시간이 충분할 때도 차이를 놓치나요, 아니면 급할 때만 놓치나요?",
    "history": []
  },
  {
    "id": "inductive",
    "name": "귀납적 추론",
    "icon": "lens",
    "question": "답이 먼저 떠오르고, 이유는 나중에 따라오나요?",
    "types": [
      {
        "name": "진단형 문제 해결사",
        "icon": "bulb"
      },
      {
        "name": "팩트 체커",
        "icon": "flask"
      },
      {
        "name": "분석형",
        "icon": "chart"
      }
    ],
    "selected": "진단형 문제 해결사",
    "cert": "높음",
    "evidence": "드라마를 보다 범인을 먼저 맞히곤 해요. 이유는 나중에 정리돼요.",
    "discovery": "그 직관은 나중에 맞은 적이 많았나요, 틀린 적이 많았나요?",
    "history": []
  },
  {
    "id": "sequential",
    "name": "순차적 추론",
    "icon": "steps",
    "question": "실행 순서를 어떻게 짜나요?",
    "types": [
      {
        "name": "설계자",
        "icon": "cube"
      },
      {
        "name": "과정지향형",
        "icon": "steps"
      },
      {
        "name": "협업형 기획자",
        "icon": "people"
      }
    ],
    "selected": "협업형 기획자",
    "cert": "낮음",
    "evidence": "기존 틀로 단계·역할을 조정하고 마감까지 연결했어요.",
    "discovery": "정해진 절차가 있을 때 편안한가요, 아니면 답답한가요? 어떤 상황에서 달라지나요?",
    "history": []
  },
  {
    "id": "spatial",
    "name": "공간시각화",
    "icon": "cube",
    "question": "머릿속 종이접기가 자연스러운가요?",
    "types": [
      {
        "name": "공간시각화형",
        "icon": "cube"
      },
      {
        "name": "추상적 사고형",
        "icon": "bulb"
      },
      {
        "name": "공간 계획형",
        "icon": "grid"
      }
    ],
    "selected": "추상적 사고형",
    "cert": "낮음",
    "evidence": "공간 구조보다 개념·목적·아이디어가 자연스러워요.",
    "discovery": "공간 구조를 다루는 일과 개념을 다루는 일 중 시간이 더 빨리 가는 쪽은 어느 쪽인가요?",
    "history": []
  },
  {
    "id": "ideation",
    "name": "아이디어 생성",
    "icon": "bulb",
    "question": "많이 쏟아내나요, 하나를 다듬나요?",
    "types": [
      {
        "name": "창의력 집단 사고형",
        "icon": "spark"
      },
      {
        "name": "집중적 사고형",
        "icon": "lens"
      },
      {
        "name": "아이디어 기여형",
        "icon": "people"
      }
    ],
    "selected": "집중적 사고형",
    "cert": "높음",
    "evidence": "한두 개를 붙잡고 고객에게 유용하게 발전시켜요.",
    "discovery": "아이디어 10개를 빨리 내는 것과 남의 아이디어 1개를 쓸모 있게 다듬는 것 중 어느 쪽이 재밌나요?",
    "history": []
  },
  {
    "id": "numerical",
    "name": "수리적 추론",
    "icon": "chart",
    "question": "숫자를 어떻게 다루는 게 자연스럽나요?",
    "types": [
      {
        "name": "수리탐정",
        "icon": "lens"
      },
      {
        "name": "수리 점검자",
        "icon": "steps"
      },
      {
        "name": "수리 예측자",
        "icon": "chart"
      }
    ],
    "selected": null,
    "cert": "미정",
    "evidence": "계산·패턴 해석 모두 강점으로 체감하지 않아요.",
    "discovery": "숫자 뒤의 이유를 찾기, 공식으로 정확히 계산하기, 추세로 앞날 예상하기 중 가장 자연스러운 건 무엇인가요?",
    "history": []
  }
]

// 새로 가입한 지인 계정은 고른 유형·근거 없이 보류로 시작한다 (lib/account.js)
export const COGNITIVE = isFreshStart()
  ? MINE.map((c) => ({ ...c, selected: null, cert: '미정', evidence: '', history: [] }))
  : MINE
