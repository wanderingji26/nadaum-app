// 매일 바뀌는 질문 — docs/prototype.html의 DAILY_Q에서 옮김. 날짜(일)로 돌아가며 고른다.
export const DAILY_QUESTIONS = [
  "오늘 가장 '나'처럼 느껴졌던 순간은 언제였어?",
  '오늘 나를 웃게 한 작은 일은 뭐였어?',
  '오늘 미룬 일이 있다면, 무엇이 나를 망설이게 했을까?',
  '오늘 마음이 가장 편했던 곳은 어디였어?',
  '오늘 누군가에게 하고 싶었던 말이 있었어?',
  '오늘의 나에게 한 문장을 건넨다면?',
  '오늘 새롭게 알게 된 나는?',
]

export const questionForToday = (d = new Date()) => DAILY_QUESTIONS[d.getDate() % DAILY_QUESTIONS.length]
