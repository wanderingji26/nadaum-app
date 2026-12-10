import { useEffect, useState } from 'react'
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
import { supabase, hasStoredLogin } from './lib/supabase.js'

// 로그인 상태: undefined = 확인 중, null = 로그인 안 함, 객체 = 로그인함
function useSession() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    if (!supabase) {
      setSession(null)
      return
    }
    supabase.auth.getSession().then(({ data }) => setSession(data.session ?? null))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  return session
}

export default function App() {
  const session = useSession()

  if (session === undefined) return null // 아주 잠깐 — 빈 바탕
  // 비행기 모드 등으로 로그인을 새로 확인하지 못해도, 이 기기에서 로그인한 적이 있으면 연다
  const signedIn = Boolean(session) || (!navigator.onLine && hasStoredLogin())
  if (!signedIn) return <Login />

  return (
    <BrowserRouter>
      <Routes>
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
