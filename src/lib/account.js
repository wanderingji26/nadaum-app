// 이 기기에서 로그인한 계정이 '새로 가입한 지인 계정'인지 기억하는 곳.
// 지인 계정(가입할 때 fresh_start 표시가 붙음)은 처음 데이터(내 점수·자화상 등) 대신 빈 기록으로 시작한다.
// src/data/의 파일들이 앱을 열 때 이 값을 읽으므로, 계정이 바뀌면 화면을 한 번 새로 연다.
const FRESH_KEY = 'nadaum-fresh'

export function isFreshStart() {
  try {
    return localStorage.getItem(FRESH_KEY) === '1'
  } catch {
    return false
  }
}

// 로그인 상태를 받을 때마다 부른다. 표시가 바뀌었으면 true (= 새로 열어야 함)
export function rememberAccount(session) {
  if (!session) return false
  const fresh = Boolean(session.user?.user_metadata?.fresh_start)
  if (fresh === isFreshStart()) return false
  try {
    if (fresh) localStorage.setItem(FRESH_KEY, '1')
    else localStorage.removeItem(FRESH_KEY)
  } catch {
    return false
  }
  return true
}
