import { createClient } from '@supabase/supabase-js'

// Supabase 연결 — 주소와 '공개용' 키는 .env.local(이 Mac) / Vercel 환경 변수에서 읽는다.
// 공개용 키는 브라우저에 들어가도 되는 키다. 내 기록은 Supabase의 잠금 규칙(RLS)이 지킨다.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 로그인 상태를 기기 안에 저장하는 이름 (비행기 모드에서 '로그인했었나' 확인할 때도 씀)
export const AUTH_STORAGE_KEY = 'nadaum-auth'

// 설정이 빠졌으면 null — 앱이 멈추지 않고 안내를 보여 주게
export const supabase =
  url && key
    ? createClient(url, key, {
        auth: { storageKey: AUTH_STORAGE_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null

// 인터넷이 끊겨서 로그인을 새로 확인하지 못해도, 이 기기에서 로그인한 적이 있으면 앱을 열어 준다
export function hasStoredLogin() {
  try {
    return Boolean(localStorage.getItem(AUTH_STORAGE_KEY))
  } catch {
    return false
  }
}
