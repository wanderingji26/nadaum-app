// 커리어 특성 나침반 4방향 — docs/prototype.html에서 옮김.
// strength = 0~1 (나침반 그림에서 가운데로부터의 거리)
import { isFreshStart } from '../lib/account.js'
const MINE = [
  {
    "dir": "W",
    "label": "서 · 탐구성",
    "strength": 0.9,
    "status": "단서가 많아요",
    "seen": "이유와 핵심을 묻고, 고객 반응으로 가설을 수정하며 탐구를 이어 가요.",
    "unknown": "최신 감각은 아직 확인 전이에요."
  },
  {
    "dir": "E",
    "label": "동 · 유연성",
    "strength": 0.72,
    "status": "함께 나타나요",
    "seen": "모호함에 크게 불편하지 않고 방법을 조정해요.",
    "unknown": "큰 갈등 속 적응은 아직 확인 전이에요."
  },
  {
    "dir": "N",
    "label": "북 · 대담성",
    "strength": 0.35,
    "status": "탐색 중",
    "seen": "관계·판단 걱정으로 필요한 말을 꺼내기 힘들 때가 있어요.",
    "unknown": "지구력·결단력은 아직 몰라요."
  },
  {
    "dir": "S",
    "label": "남 · 안정성",
    "strength": 0.5,
    "status": "탐색 중",
    "seen": "자기 돌봄과 프로젝트 완수 경험이 있어요.",
    "unknown": "회복탄력성 등은 더 살펴봐야 해요."
  }
]

// 새로 가입한 지인 계정은 아직 단서가 없는 나침반으로 시작한다 (lib/account.js)
export const COMPASS = isFreshStart()
  ? MINE.map((k) => ({ ...k, strength: 0, status: '아직 몰라요', seen: '아직 모인 단서가 없어요.', unknown: '도구와 오늘 기록을 채우면 조금씩 보여요.' }))
  : MINE
