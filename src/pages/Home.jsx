import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import CompassChart from '../components/CompassChart.jsx'
import { VALUES } from '../data/values.js'
import { PORTRAIT } from '../data/portrait.js'
import './Home.css'

// 날짜 → 'YYYY-MM-DD' (오늘 기록의 키)
const pad = (n) => String(n).padStart(2, '0')
const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

// 지난 7일 점: 있었어(yes)=채움, 조금(some)=반 채움, 아직이야(not)=옅은 테두리, 오늘 빈칸=점선
function WeekDots({ daily, field }) {
  const dots = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const answer = daily[dayKey(d)]?.[field]
    const kind =
      answer === 'yes' ? 'yes' : answer === 'some' ? 'some' : answer === 'not' ? 'not' : i === 0 ? 'today' : ''
    dots.push(<span key={i} className={`dot ${kind}`} />)
  }
  return dots
}

// 책·새싹·햇살 일러스트 (작게, 장식용)
function HeroArt() {
  return (
    <svg className="home-art" viewBox="0 0 160 170" aria-hidden="true">
      {/* 그림 전용 색(#E8C26A, #EADCC4, #D9C7A6)은 토큰에 없어서 그대로 둔다 */}
      <g stroke="#E8C26A" strokeWidth="2" strokeLinecap="round">
        <path d="M112 8v10M138 18l-6 8M150 42h-10M86 18l6 8M80 42h10" />
      </g>
      <circle cx="115" cy="42" r="16" style={{ fill: 'var(--sun)' }} />
      <path d="M60 140C70 110 82 80 100 52" strokeWidth="2.5" fill="none" style={{ stroke: 'var(--sage-deep)' }} />
      <g style={{ fill: 'var(--sage)' }}>
        <ellipse cx="80" cy="100" rx="13" ry="6" transform="rotate(-35 80 100)" />
        <ellipse cx="98" cy="86" rx="13" ry="6" transform="rotate(25 98 86)" />
        <ellipse cx="88" cy="72" rx="12" ry="5.5" transform="rotate(-45 88 72)" />
        <ellipse cx="104" cy="62" rx="11" ry="5" transform="rotate(30 104 62)" />
        <ellipse cx="70" cy="118" rx="12" ry="5.5" transform="rotate(20 70 118)" />
      </g>
      <path d="M20 140l52-8 52 8v16l-52-8-52 8z" fill="#EADCC4" />
      <path d="M20 136c18-8 36-8 52 0v14c-16-8-34-8-52 0z" stroke="#D9C7A6" style={{ fill: 'var(--card)' }} />
      <path d="M72 136c16-8 34-8 52 0v14c-18-8-36-8-52 0z" stroke="#D9C7A6" style={{ fill: 'var(--card)' }} />
      <path d="M98 146v20l5-4 5 4v-18" style={{ fill: 'var(--terracotta)' }} />
    </svg>
  )
}

export default function Home() {
  // 점수 높은 순 4개 (같은 점수면 원래 순서 유지)
  const topValues = [...VALUES].sort((a, b) => b.score - a.score).slice(0, 4)
  // 아직 '오늘' 기록 저장이 없어서 빈 기록. localStorage 저장을 만들면 여기로 들어온다.
  const daily = {}

  return (
    <main className="page">
      <div className="home-tagline">
        <i>A Little Closer to Myself</i>
        <span />
      </div>

      <section className="home-hero">
        <span className="tag">{PORTRAIT.tag}</span>
        <h1>{PORTRAIT.sentence}</h1>
        <p className="sub">{PORTRAIT.sub}</p>
        <Link to="/values" className="home-more">
          자화상 자세히 보기 →
        </Link>
        <HeroArt />
      </section>

      <div className="sec">
        <Icon name="leaf" />
        <h2>나의 중심 가치</h2>
        <small>자기평가 · 갈망 기준</small>
      </div>
      <div className="home-vgrid">
        {topValues.map((v) => (
          <Link key={v.id} to="/values" className="home-vcard">
            <Icon name={v.icon} />
            <span>
              <b>
                {v.name}
                <em>{v.score}</em>
              </b>
              <span>{v.short}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="sec">
        <Icon name="leaf" />
        <h2>커리어 특성 나침반</h2>
      </div>
      <Link to="/traits" className="card home-compass">
        <CompassChart />
        <div className="home-tags">
          {PORTRAIT.compassTags.map((t) => (
            <span key={t.strong} className={`tag tag-${t.tone}`}>
              <b>{t.strong}</b> · {t.text}
            </span>
          ))}
        </div>
      </Link>

      <Link to="/values" className="card home-quote">
        <span className="home-quote-mark" aria-hidden="true">
          “
        </span>
        <q>{PORTRAIT.tension}</q>
        <Icon name="right" />
      </Link>

      <div className="sec">
        <Icon name="cal" />
        <h2>지난 7일, 나다웠던 날들</h2>
      </div>
      <div className="home-dots">
        <span>에이전시</span>
        <WeekDots daily={daily} field="agency" />
        <span>유데모니아</span>
        <WeekDots daily={daily} field="eudemonia" />
      </div>

      <Link to="/today" className="btn home-cta">
        <Icon name="book" />
        오늘의 나 돌아보기
      </Link>
    </main>
  )
}
