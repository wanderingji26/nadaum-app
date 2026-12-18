import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { supabase } from '../lib/supabase.js'
import './Login.css'

// 로그인: 이메일 + 비밀번호
// 가입: 이메일 + 비밀번호 → 서버 함수(supabase/functions/signup)가 메일 확인 없이 계정을 만들고, 곧바로 로그인한다.
// 초대 코드 칸은 평소엔 숨겨 두고, Supabase에 INVITE_CODE를 적어 두면 서버가 '코드 필요'라고 답할 때 나타난다.
// 아이폰 '암호' 자동 완성이 되도록 autocomplete를 username / current-password(가입은 new-password)로 둔다.
const EMAIL_OK = (v) => /^\S+@\S+\.\S+$/.test(v.trim())

const SIGNUP_MESSAGES = {
  bad_code: '초대 코드가 맞지 않아요. 알려 준 사람에게 한 번 더 확인해 주세요.',
  exists: '이미 가입한 이메일이에요. 아래 로그인으로 들어와 주세요.',
  weak_password: '비밀번호는 6자 이상으로 정해 주세요.',
  bad_email: '이메일 주소를 한 번 더 확인해 주세요.',
  code_required: '초대 코드가 필요해요. 알려 준 사람에게 받은 코드를 적어 주세요.',
}

export default function Login() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [code, setCode] = useState('')
  const [needCode, setNeedCode] = useState(false) // 서버가 초대 코드를 요구하면 칸을 보여 준다
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const signup = mode === 'signup'
  const ready = signup
    ? (!needCode || code.trim().length > 0) && EMAIL_OK(email) && password.length >= 6
    : EMAIL_OK(email) && password.length > 0

  function switchMode(next) {
    setMode(next)
    setMessage('')
  }

  function loginMessage(error) {
    if (error.status === 400 || error.code === 'invalid_credentials') return '이메일이나 비밀번호가 맞지 않아요. 한 번 더 확인해 주세요.'
    if (error.status === 429) return '너무 자주 시도했어요. 잠시 뒤에 다시 해 주세요.'
    return '지금은 열 수 없었어요. 인터넷 연결을 확인하고 다시 해 주세요.'
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    // 성공하면 App이 로그인 상태를 알아채고 앱을 연다
    if (error) setMessage(loginMessage(error))
  }

  async function signUp() {
    const { error } = await supabase.functions.invoke('signup', {
      body: { code: code.trim(), email: email.trim(), password },
    })
    if (error) {
      let reason = ''
      try {
        reason = (await error.context.json()).error
      } catch {
        reason = ''
      }
      if (reason === 'code_required' || reason === 'bad_code') setNeedCode(true)
      setMessage(SIGNUP_MESSAGES[reason] || '지금은 가입할 수 없었어요. 인터넷 연결을 확인하고 다시 해 주세요.')
      return
    }
    // 가입이 끝났으니 같은 이메일·비밀번호로 바로 들어간다
    await signIn()
  }

  async function submit(e) {
    e.preventDefault()
    if (!ready || busy) return
    setBusy(true)
    setMessage('')
    await (signup ? signUp() : signIn())
    setBusy(false)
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

      <form onSubmit={submit} className="login-form">
        <h1>{signup ? '처음 만나서 반가워요' : '다시 만나서 반가워요'}</h1>
        <p className="sub">
          {signup ? '앞으로 쓸 이메일과 비밀번호를 정해 주세요.' : '나답게 살기를 열려면 이메일과 비밀번호를 적어 주세요.'}
        </p>

        {signup && (
          <p className="login-guide">
            이메일과 비밀번호는 직접 정해요.
            <br />
            비밀번호를 잊으면 찾기 어려우니 실제로 쓰는 메일로 적어 주세요.
          </p>
        )}

        {signup && needCode && (
          <>
            <label className="login-label" htmlFor="login-code">초대 코드</label>
            <input
              id="login-code"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck="false"
              placeholder="받은 코드를 적어 주세요"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <p className="login-hint">나답게 살기를 알려 준 사람에게 받은 코드예요.</p>
          </>
        )}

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
          autoComplete={signup ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {signup && <p className="login-hint">6자 이상으로 정해 주세요.</p>}

        <button type="submit" className="btn" disabled={!ready || busy}>
          {busy ? (signup ? '만드는 중…' : '여는 중…') : signup ? '가입하고 바로 시작하기' : '열기'}
        </button>
      </form>

      {message && (
        <p className="login-msg" role="status">
          {message}
        </p>
      )}

      <p className="login-switch">
        {signup ? '이미 계정이 있나요?' : '처음이신가요?'}
        <button type="button" onClick={() => switchMode(signup ? 'login' : 'signup')}>
          {signup ? '로그인' : '가입하기'}
        </button>
      </p>
      {!signup && <p className="login-note">가입할 때 정한 이메일과 비밀번호로 들어오면 돼요.</p>}
    </main>
  )
}
