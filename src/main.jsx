import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'pretendard/dist/web/static/pretendard.css'
import './styles/tokens.css'
import './styles/common.css'
import App from './App.jsx'
import { registerSW } from 'virtual:pwa-register'

// 홈 화면 앱: 새 버전이 배포돼 있으면 받아서 한 번 새로고침 → 바로 새 버전으로 열린다.
// 앱을 오래 켜 두거나 재워 두었다가 다시 볼 때도 새 버전이 있는지 확인한다.
const updateSW = registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return
    const check = () => navigator.onLine && registration.update()
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check())
    setInterval(check, 60 * 60 * 1000)
  },
})
void updateSW

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
