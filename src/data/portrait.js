// 자화상 — docs/prototype.html 홈 화면 문구에서 옮김
import { isFreshStart } from '../lib/account.js'
const MINE = {
  tag: '탐색 중인 나의 자화상',
  sentence: '내 삶을 내가 정하고 나를 돌보는 사람',
  sub: '지금까지의 경험으로 그려본 나',
  // 지켜볼 간격: 강한 가치와 실제 행동 사이의 틈
  tension: '내 뜻과 타인의 기대 사이',
  // 나침반 아래 태그
  compassTags: [
    { strong: '탐구성', text: '단서가 많아요', tone: 'sage' },
    { strong: '유연성', text: '함께 나타나요', tone: 'tint' },
    { strong: '대담성·안정성', text: '탐색 중', tone: 'line' },
  ],
}

// 새로 가입한 지인 계정은 빈 자화상으로 시작한다 (lib/account.js)
export const PORTRAIT = isFreshStart()
  ? {
      tag: '나의 자화상',
      sentence: '아직 그리는 중인 나',
      sub: '가치관과 도구를 채우면 조금씩 선명해져요',
      compassTags: [],
      tension: '나의 가치관을 채우면, 지켜볼 간격이 보여요',
    }
  : MINE
