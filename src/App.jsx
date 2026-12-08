import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'

// 임시 화면: 제목 한 줄만. 진짜 화면은 src/pages/에 하나씩 옮겨 온다.
function Placeholder({ title }) {
  return (
    <main
      style={{
        padding: 'var(--space-24) var(--gutter) calc(64px + var(--space-32))',
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: 'var(--screen-title-size)',
          lineHeight: 'var(--screen-title-line)',
          fontWeight: 'var(--screen-title-weight)',
        }}
      >
        {title}
      </h1>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Placeholder title="자화상" />} />
        <Route path="/values" element={<Placeholder title="가치관" />} />
        <Route path="/traits" element={<Placeholder title="적성·성격" />} />
        <Route path="/today" element={<Placeholder title="오늘" />} />
        <Route path="/tools" element={<Placeholder title="도구" />} />
      </Routes>
      <TabBar />
    </BrowserRouter>
  )
}
