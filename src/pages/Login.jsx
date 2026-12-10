import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { supabase } from '../lib/supabase.js'
import './Login.css'

// 로그인: ① 이메일 → 메일로 6자리 코드 ② 코드 입력 → 열림
// 메일 속 링크를 눌러도 로그인된다 (사파리에서 열 때). 홈 화면 앱에서는 코드가 편하다.
export default function Login() {
  const [step, setStep] = useState('email') // 'email' | 'code'
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const emailOk = /^\S+@\S+\.\S+$/.test(email.trim())
  const codeOk = /^\d{6,10}$/.test(code)

  async function sendCode(e) {
    e?.preventDefault()
    if (!emailOk || busy) return
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: window.location.origin },
    })
    setBusy(false)
    if (error) {
      setMessage(
        error.status === 429
          ? '메일을 조금 자주 보냈어. 잠시 쉬었다가 다시 해 줄래?'
          : '메일을 보내지 못했어. 인터넷 연결을 확인하고 다시 해 줄래?',
      )
      return
    }
    setCode('')
    setStep('code')
    setMessage('메일을 보냈어. 받은편지함을 열어 봐.')
  }

  async function verify(e) {
    e.preventDefault()
    if (!codeOk || busy) return
    setBusy(true)
    setMessage('')
    const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: code, type: 'email' })
    setBusy(false)
    // 성공하면 App이 로그인 상태를 알아채고 앱을 연다
    if (error) setMessage('코드가 맞지 않거나 시간이 지났어. 다시 확인하거나 새로 받아 볼래?')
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

      {step === 'email' ? (
        <form onSubmit={sendCode} className="login-form">
          <h1>이메일을 알려 줘</h1>
          <p className="sub">나답게 살기를 열 수 있게 메일로 6자리 숫자를 보내 줄게. 비밀번호는 필요 없어.</p>
          <label className="login-label" htmlFor="login-email">이메일</label>
          <input
            id="login-email"
            type="text"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck="false"
            placeholder="me@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="btn" disabled={!emailOk || busy}>
            {busy ? '보내는 중…' : '코드 받기'}
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="login-form">
          <h1>메일로 보낸 6자리 숫자를 적어 줘</h1>
          <p className="sub">{email.trim()}(으)로 보냈어. 메일 속 링크를 눌러도 열려.</p>
          <label className="login-label" htmlFor="login-code">6자리 코드</label>
          <input
            id="login-code"
            className="login-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={10}
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          />
          <button type="submit" className="btn" disabled={!codeOk || busy}>
            {busy ? '확인하는 중…' : '열기'}
          </button>
          <div className="login-links">
            <button type="button" className="login-text-btn" onClick={sendCode} disabled={busy}>
              코드 다시 보내기
            </button>
            <button
              type="button"
              className="login-text-btn"
              onClick={() => {
                setStep('email')
                setMessage('')
              }}
            >
              이메일 바꾸기
            </button>
          </div>
        </form>
      )}

      {message && (
        <p className="login-msg" role="status">
          {message}
        </p>
      )}
    </main>
  )
}
