import { dayKey, daysAgo } from '../lib/date.js'
import './WeekDots.css'

// 지난 7일 점 한 줄 + 아래 줄 (에이전시·유데모니아)
// 있었어=채움, 조금=반 채움, 아직이야=테라코타 테두리, 오늘 빈칸=점선
function Row({ daily, field }) {
  const dots = []
  for (let i = 6; i >= 0; i--) {
    const answer = daily[dayKey(daysAgo(i))]?.[field]
    const kind =
      answer === 'yes' ? 'yes' : answer === 'some' ? 'some' : answer === 'not' ? 'not' : i === 0 ? 'today' : ''
    dots.push(<span key={i} className={`dot ${kind}`} />)
  }
  return dots
}

export default function WeekDots({ daily }) {
  return (
    <div className="week-dots">
      <span>에이전시</span>
      <Row daily={daily} field="agency" />
      <span>유데모니아</span>
      <Row daily={daily} field="eudemonia" />
    </div>
  )
}
