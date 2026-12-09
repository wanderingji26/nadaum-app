// 나를 더 알아가는 도구 10개 — docs/prototype.html에서 옮김.
// mode: 'app' = 앱에서 진행, 'ext' = 외부 검사 결과 기록, 'wait' = 노션 작성 대기
export const TOOL_GROUPS = [
  {
    name: '가치관',
    question: '무엇을 갈망하는가',
    icon: 'heart',
    tools: [
      { id: 'proust', name: '프루스트 설문', source: '부록 3', icon: 'book', mode: 'app' },
      { id: 'six', name: '식스 스퀘어드', source: '부록 1', icon: 'grid', mode: 'wait' },
      { id: 'whose', name: '누구의 삶 차트', source: '부록 2', icon: 'people', mode: 'wait' },
      { id: 'ao', name: '알파오메가 테스트', source: '부록 4', icon: 'star', mode: 'wait' },
      { id: 'bridge', name: '가치관 다리', source: '', icon: 'bridge', mode: 'wait' },
    ],
  },
  {
    name: '성격',
    question: '어떤 일을 해낼 수 있는가',
    icon: 'compass',
    tools: [
      { id: 'pie', name: '360도 피드백 · PIE360', source: '외부 진행', icon: 'fb', mode: 'ext', example: '예: 가장 많이 받은 피드백 3가지' },
      { id: 'rheti', name: '애니어그램 · RHETI', source: '부록 5 · 외부 검사', icon: 'enne', mode: 'ext', example: '예: 7번 유형, 날개 6' },
      { id: 'mbti', name: 'MBTI', source: '외부 검사', icon: 'mbti', mode: 'ext', example: '예: ENFP' },
    ],
  },
  {
    name: '적성',
    question: '무엇을 타고났는가',
    icon: 'leaf',
    tools: [
      { id: 'rel', name: '관계 지도', source: '부록 6', icon: 'net', mode: 'wait' },
      { id: 'job', name: '직업 탐색', source: '부록 7', icon: 'case', mode: 'wait' },
    ],
  },
]

export const ALL_TOOLS = TOOL_GROUPS.flatMap((g) => g.tools)
