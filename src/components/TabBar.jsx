import { NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import './TabBar.css'

const TABS = [
  { to: '/', label: '자화상', icon: 'leaf' },
  { to: '/values', label: '가치관', icon: 'heart' },
  { to: '/traits', label: '적성·성격', icon: 'user' },
  { to: '/today', label: '오늘', icon: 'cal' },
  { to: '/tools', label: '도구', icon: 'book' },
]

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="주요 메뉴">
      <div className="tabbar-inner">
        {TABS.map((tab) => (
          // NavLink는 지금 주소와 같은 탭에 aria-current="page"를 자동으로 붙여 준다
          <NavLink key={tab.to} to={tab.to} end={tab.to === '/'} className="tabbar-link">
            <Icon name={tab.icon} />
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
