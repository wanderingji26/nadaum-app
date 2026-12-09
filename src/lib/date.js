// 날짜 도구 — 하루 기록은 'YYYY-MM-DD' 글자를 키로 저장한다 (예: '2026-12-09')
const pad = (n) => String(n).padStart(2, '0')

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// 오늘로부터 n일 전 날짜
export const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d
}

// '12월 9일 수요일'
export const koreanDate = (d = new Date()) =>
  `${d.getMonth() + 1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`

// '12/09' — 마음이 지나온 길에 쓰는 짧은 날짜
export const shortDate = (d = new Date()) => `${pad(d.getMonth() + 1)}/${pad(d.getDate())}`
