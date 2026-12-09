import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { PROUST } from '../data/proust.js'
import { getProustAnswer, saveProustAnswer } from '../lib/storage.js'
import { shortDate } from '../lib/date.js'
import './Proust.css'

const TOTAL = PROUST.length

// 들어오면 아직 답하지 않은 첫 질문부터 (다 답했으면 1번)
function firstUnanswered() {
  const i = PROUST.findIndex((_, n) => !getProustAnswer(n).answer.trim())
  return i < 0 ? 0 : i
}

// 지금 질문 바로 앞에서 답이 있는 질문 번호 (없으면 null)
function previousAnswered(idx) {
  for (let n = idx - 1; n >= 0; n--) if (getProustAnswer(n).answer.trim()) return n
  return null
}

// 질문 하나 (idx가 바뀌면 key로 새로 그려서 입력칸이 그 질문의 답으로 바뀐다)
function Question({ idx, onMove }) {
  const [answer, setAnswer] = useState(() => getProustAnswer(idx).answer)
  const prevIdx = previousAnswered(idx)
  const prev = prevIdx != null ? getProustAnswer(prevIdx).answer : ''

  // 답을 저장하고 이동. 처음부터 비어 있던 답은 저장하지 않는다
  function saveAndMove(to) {
    const before = getProustAnswer(idx).answer
    if (answer.trim() || before.trim()) saveProustAnswer(idx, { answer, date: shortDate() })
    onMove(to)
  }

  return (
    <>
      {prevIdx != null && (
        <details className="card proust-prev">
          <summary>
            <b>지난 답 · {PROUST[prevIdx]}</b>
            <span className="sub">
              {prev.slice(0, 40)}
              {prev.length > 40 && '…'}
            </span>
          </summary>
          <p>{prev}</p>
        </details>
      )}

      <div className="card proust-q">
        <span className="proust-num">질문 {idx + 1}</span>
        <h2 className="proust-text">{PROUST[idx]}</h2>
        <p className="sub">정답은 없어요. 장면 하나부터 떠올려 보세요.</p>
        <label className="proust-lbl" htmlFor="proust-answer">
          나의 답
        </label>
        <textarea id="proust-answer" rows="5" value={answer} onChange={(e) => setAnswer(e.target.value)} />
        <button type="button" className="btn btn-line proust-ai" disabled>
          <Icon name="spark" />
          AI와 들여다보기
          <span className="soon">3주차에 열려요</span>
        </button>
        <p className="sub proust-calm">천천히 적어도 괜찮아요</p>
      </div>

      <div className="proust-actions">
        <button type="button" className="btn btn-line" onClick={() => onMove((idx + 1) % TOTAL)}>
          나중에 답할래요
        </button>
        <button type="button" className="btn" onClick={() => saveAndMove((idx + 1) % TOTAL)}>
          다음 질문
          <Icon name="right" />
        </button>
      </div>
      {idx > 0 && (
        <button type="button" className="proust-back" onClick={() => saveAndMove(idx - 1)}>
          ← 이전 질문
        </button>
      )}
    </>
  )
}

export default function Proust() {
  const [idx, setIdx] = useState(firstUnanswered)

  function move(to) {
    setIdx(to)
    window.scrollTo(0, 0)
  }

  return (
    <main className="page">
      <div className="proust-top">
        <Link to="/tools" className="proust-home">
          <Icon name="back" />
          도구
        </Link>
        <span>
          {idx + 1} / {TOTAL}
        </span>
      </div>
      <div
        className="proust-bar"
        role="progressbar"
        aria-label="설문 위치"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={idx + 1}
      >
        <i style={{ width: `${((idx + 1) / TOTAL) * 100}%` }} />
      </div>

      <div className="proust-title">
        <Icon name="book" />
        <h1>프루스트 설문</h1>
      </div>

      <Question key={idx} idx={idx} onMove={move} />
    </main>
  )
}
