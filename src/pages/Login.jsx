import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { supabase } from '../lib/supabase.js'
import './Login.css'

// 로그인: 이메일 + 비밀번호 (계정은 Supabase 화면에서 나 하나만 만들어 둔다. 앱에는 가입 기능이 없다)
// 아이폰 '암호' 자동 완성이 되도록 autocomplete를 username / current-password로 둔다.
export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const ready = /^\S+@\S+\.\S+$/.test(email.trim()) && password.length > 0

  async function signIn(e) {
    e.preventDefault()
    if (!ready || busy) return
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    // 성공하면 App이 로그인 상태를 알아채고 앱을 연다
    if (!error) return
    if (error.status === 400 || error.code === 'invalid_credentials') {
      setMessage('이메일이나 비밀번호가 맞지 않아요. 한 번 더 확인해 줄래?')
    } else if (error.status === 429) {
      setMessage('조금 자주 시도했어. 잠시 쉬었다가 다시 해 줄래?')
    } else {
      setMessage('지금은 열 수 없었어. 인터넷 연결을 확인하고 다시 해 줄래?')
    }
  }

  if (!supabase) {
    return (
      <main className="page login">
        <h1>잠깐, 설정이 빠졌어요</h1>
        <p className="sub">Supabase 주소와 공개용 키(VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY)가 없어서 로그인할 수 없어요.</p>
      </main>
    )
  }

  return (
    <main className="page login">
      <div className="login-mark" aria-hidden="true">
        <Icon name="leaf" />
      </div>
      <p className="login-brand">Nadaum</p>

      <form onSubmit={signIn} className="login-form">
        <h1>다시 만나서 반가워</h1>
        <p className="sub">나답게 살기를 열려면 이메일과 비밀번호를 적어 줘.</p>

        <label className="login-label" htmlFor="login-email">이메일</label>
        <input
          id="login-email"
          type="email"
          inputMode="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck="false"
          placeholder="me@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="login-label" htmlFor="login-password">비밀번호</label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="btn" disabled={!ready || busy}>
          {busy ? '여는 중…' : '열기'}
        </button>
      </form>

      {message && (
        <p className="login-msg" role="status">
          {message}
        </p>
      )}
    </main>
  )
}
