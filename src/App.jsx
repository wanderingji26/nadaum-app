import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import Home from './pages/Home.jsx'
import Today from './pages/Today.jsx'
import Values from './pages/Values.jsx'
import Traits from './pages/Traits.jsx'
import Tools from './pages/Tools.jsx'
import Proust from './pages/Proust.jsx'

// 임시 화면: 아직 옮기지 않은 화면. 진짜 화면은 src/pages/에 하나씩 옮겨 온다.
function Placeholder({ title }) {
  return (
    <main className="page">
      <Link to="/tools" className="back-link">
        ← 도구
      </Link>
      <h1>{title}</h1>
      <p className="sub">곧 열려요.</p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/values" element={<Values />} />
        <Route path="/traits" element={<Traits />} />
        <Route path="/today" element={<Today />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/proust" element={<Proust />} />
        <Route path="/tools/glossary" element={<Placeholder title="용어 사전" />} />
      </Routes>
      <TabBar />
    </BrowserRouter>
  )
}
