import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import Home from './pages/Home.jsx'
import Today from './pages/Today.jsx'
import Values from './pages/Values.jsx'
import Traits from './pages/Traits.jsx'

// 임시 화면: 제목 한 줄만. 진짜 화면은 src/pages/에 하나씩 옮겨 온다.
function Placeholder({ title }) {
  return (
    <main className="page">
      <h1>{title}</h1>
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
        <Route path="/tools" element={<Placeholder title="도구" />} />
      </Routes>
      <TabBar />
    </BrowserRouter>
  )
}
