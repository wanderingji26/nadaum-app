import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import Home from './pages/Home.jsx'
import Today from './pages/Today.jsx'
import Values from './pages/Values.jsx'
import Traits from './pages/Traits.jsx'
import Tools from './pages/Tools.jsx'
import Proust from './pages/Proust.jsx'
import Glossary from './pages/Glossary.jsx'
import Login from './pages/Login.jsx'
import FirstSync from './pages/FirstSync.jsx'
import { supabase, hasStoredLogin } from './lib/supabase.js'
import { rememberAccount } from './lib/account.js'
import { flush, pull, isFirstSync, markSynced, localRecordCount, queueAllLocal, setAsideLocal } from './lib/sync.js'

// 로그인 상태: undefined = 확인 중, null = 로그인 안 함, 객체 = 로그인함
function useSession() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    if (!supabase) {
      setSession(null)
      return
    }
    // 지인 계정 ↔ 내 계정이 바뀌었으면 처음 데이터를 새로 읽도록 한 번 새로 연다 (lib/account.js)
    const take = (next) => {
      if (rememberAccount(next)) window.location.reload()
      else setSession(next ?? null)
    }
    supabase.auth.getSession().then(({ data }) => take(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => take(next))
    return () => data.subscription.unsubscribe()
  }, [])

  return session
}

// 기다리다 너무 오래 걸리면(느린 인터넷) 기기 사본으로 먼저 연다
const within = (promise, ms) => Promise.race([promise, new Promise((r) => setTimeout(() => r(false), ms))])

// 서버와 기록 맞추기: 앱을 열 때·다시 돌아왔을 때·인터넷이 돌아왔을 때
// userId: undefined = 로그인 확인 중, null = 서버 확인 못 함(비행기 모드), 글자 = 로그인한 나
function useSync(userId) {
  const [phase, setPhase] = useState('syncing') // 'syncing' | 'ask' | 'ready'
  const [version, setVersion] = useState(0) // 바뀌면 화면을 새로 그린다
  const [answered, setAnswered] = useState(0) // 처음 한 번 묻는 창에 답한 횟수
  const ready = useRef(false)

  useEffect(() => {
    if (userId === undefined) return
    if (!userId) {
      ready.current = true
      setPhase('ready') // 비행기 모드로 연 경우: 기기 사본 그대로
      return
    }
    if (isFirstSync(userId) && localRecordCount() > 0) {
      setPhase('ask')
      return
    }
    markSynced(userId)

    async function syncNow() {
      await within(flush(), 4000)
      const changed = await within(pull(), 4000)
      if (changed && ready.current) setVersion((v) => v + 1)
    }
    syncNow().finally(() => {
      ready.current = true
      setPhase('ready')
    })

    const onBack = () => document.visibilityState === 'visible' && syncNow()
    document.addEventListener('visibilitychange', onBack)
    window.addEventListener('online', syncNow)
    return () => {
      document.removeEventListener('visibilitychange', onBack)
      window.removeEventListener('online', syncNow)
    }
  }, [userId, answered])

  // 처음 한 번 물은 것에 대한 답 → 그다음은 위 효과가 다시 돌며 맞춘다
  function answer(upload) {
    if (upload) queueAllLocal()
    else setAsideLocal()
    markSynced(userId)
    setPhase('syncing')
    setAnswered((n) => n + 1)
  }

  return { phase, version, answer }
}

export default function App() {
  const session = useSession()
  const sync = useSync(session === undefined ? undefined : (session?.user?.id ?? null))

  if (session === undefined) return null // 아주 잠깐 — 빈 바탕
  // 자동 로그인: 이 기기에 로그인 기록이 남아 있으면 연다.
  // 인터넷이 없거나 느려서 로그인을 새로 확인하지 못해도 열리고, 연결되면 뒤에서 알아서 갱신된다.
  // 로그인 기록은 '로그아웃'을 누르거나 서버가 로그인을 무효로 할 때만 지워진다.
  const signedIn = Boolean(session) || hasStoredLogin()
  if (!signedIn) return <Login />
  if (sync.phase === 'ask') return <FirstSync count={localRecordCount()} onAnswer={sync.answer} />
  if (sync.phase === 'syncing') return null // 서버에서 받아 오는 동안 (최대 몇 초)

  return (
    <BrowserRouter>
      <Routes key={sync.version}>
        <Route path="/" element={<Home />} />
        <Route path="/values" element={<Values />} />
        <Route path="/traits" element={<Traits />} />
        <Route path="/today" element={<Today />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/proust" element={<Proust />} />
        <Route path="/tools/glossary" element={<Glossary />} />
      </Routes>
      <TabBar />
    </BrowserRouter>
  )
}
