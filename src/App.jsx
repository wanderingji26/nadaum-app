import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import Home from './pages/Home.jsx'
import Today from './pages/Today.jsx'
import Values from './pages/Values.jsx'
import Traits from './pages/Traits.jsx'
import Tools from './pages/Tools.jsx'
import Proust from './pages/Proust.jsx'
import Glossary from './pages/Glossary.jsx'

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
        <Route path="/tools/glossary" element={<Glossary />} />
      </Routes>
      <TabBar />
    </BrowserRouter>
  )
}
