import { useEffect, useState } from 'react'
import Icon from '../components/Icon.jsx'
import WeekDots from '../components/WeekDots.jsx'
import { dayKey, koreanDate } from '../lib/date.js'
import { getDaily, getDailyAll, saveDaily } from '../lib/storage.js'
import { questionForToday } from '../data/dailyQuestions.js'
import './Today.css'

const EMPTY = { agency: null, agencyNote: '', eudemonia: null, eudNote: '', daily: '' }

// 있었어 / 조금 / 아직이야 — 모양(채움·반·빈 원)과 글자로 구분
const CHOICES = [
  { value: 'yes', label: '있었어요' },
  { value: 'some', label: '조금' },
  { value: 'not', label: '아직이에요' },
]

function ChoiceMark({ value }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      {value === 'yes' && <circle cx="12" cy="12" r="8" style={{ fill: 'var(--sage-deep)' }} />}
      {value === 'some' && (
        <>
          <circle cx="12" cy="12" r="8" fill="none" strokeWidth="2" style={{ stroke: 'var(--sage-deep)' }} />
          <path d="M12 4a8 8 0 0 1 0 16z" style={{ fill: 'var(--sage-deep)' }} />
        </>
      )}
      {value === 'not' && (
        <circle cx="12" cy="12" r="8" fill="none" strokeWidth="2" style={{ stroke: 'var(--terracotta)' }} />
      )}
    </svg>
  )
}

function Choices({ name, value, onChange }) {
  return (
    <div className="today-choices" role="group" aria-label={`${name} 답`}>
      {CHOICES.map((c) => (
        <button
          key={c.value}
          type="button"
          aria-pressed={value === c.value}
          onClick={() => onChange(c.value)}
        >
          <ChoiceMark value={c.value} />
          {c.label}
        </button>
      ))}
    </div>
  )
}

export default function Today() {
  const key = dayKey()
  const question = questionForToday()
  const [record, setRecord] = useState(() => ({ ...EMPTY, ...(getDaily(key) || {}) }))
  const [daily, setDaily] = useState(() => getDailyAll())
  const [toast, setToast] = useState('')

  const set = (field, value) => setRecord((r) => ({ ...r, [field]: value }))
  const done = (record.agency ? 1 : 0) + (record.eudemonia ? 1 : 0) + (record.daily.trim() ? 1 : 0)

  function keep() {
    const ok = saveDaily(key, { ...record, question })
    setDaily(getDailyAll())
    setToast(ok ? '오늘의 나를 간직했어요' : '저장이 잘 안 됐어요. 한 번 더 눌러 주세요.')
  }

  // 알림은 1.8초 뒤 사라짐
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <main className="page">
      <div className="today-head">
        <h1>오늘의 나</h1>
        <p className="sub">{koreanDate()} · 1분이면 충분해요</p>
        <svg className="today-art" width="74" height="64" viewBox="0 0 74 64" aria-hidden="true">
          <circle cx="52" cy="22" r="12" style={{ fill: 'var(--sun)' }} />
          <path d="M14 60C20 44 30 30 44 20" strokeWidth="2" fill="none" style={{ stroke: 'var(--sage-deep)' }} />
          <g style={{ fill: 'var(--sage)' }}>
            <ellipse cx="24" cy="44" rx="9" ry="4" transform="rotate(-35 24 44)" />
            <ellipse cx="34" cy="34" rx="9" ry="4" transform="rotate(25 34 34)" />
          </g>
        </svg>
      </div>

      <div className="today-progress" aria-label={`3개 중 ${done}개 답함`}>
        <div>
          <i style={{ width: `${(done / 3) * 100}%` }} />
        </div>
        {done} / 3
      </div>

      {/* 지금 답할 차례인 카드는 굵은 테두리 */}
      <div className={`card today-q${!record.agency ? ' on' : ''}`}>
        <span className="today-k">
          <Icon name="compass" />
          에이전시 · 중심 가치
        </span>
        <div className="today-t">오늘, 누군가의 기대가 아니라 내 마음이 고른 순간이 있었나요?</div>
        <Choices name="에이전시" value={record.agency} onChange={(v) => set('agency', v)} />
        <label className="today-lbl" htmlFor="agency-note">
          그 순간을 한 줄로 남겨 볼까요?
        </label>
        <input
          id="agency-note"
          type="text"
          value={record.agencyNote}
          onChange={(e) => set('agencyNote', e.target.value)}
          placeholder="예: 회의에서 내 의견을 먼저 말했다"
        />
      </div>

      <div className={`card today-q${record.agency && !record.eudemonia ? ' on' : ''}`}>
        <span className="today-k">
          <Icon name="heart" />
          유데모니아 · 중심 가치
        </span>
        <div className="today-t">오늘 나를 위해 잘 먹고, 쉬고, 즐긴 시간이 있었나요?</div>
        <Choices name="유데모니아" value={record.eudemonia} onChange={(v) => set('eudemonia', v)} />
        <label className="today-lbl" htmlFor="eud-note">
          나를 돌본 작은 장면
        </label>
        <input
          id="eud-note"
          type="text"
          value={record.eudNote}
          onChange={(e) => set('eudNote', e.target.value)}
          placeholder="예: 햇살 아래 걷기, 좋아하는 카페에서 한 잔"
        />
      </div>

      <div className="card today-q today-daily">
        <span className="today-k today-k-daily">
          <Icon name="spark" />
          오늘의 질문 · 매일 바뀌어요
        </span>
        <div className="today-t">{question}</div>
        <textarea
          rows="3"
          value={record.daily}
          onChange={(e) => set('daily', e.target.value)}
          placeholder="떠오르는 대로 적어 보세요"
          aria-label="오늘의 질문에 대한 답"
        />
      </div>

      <div className="sec">
        <Icon name="cal" />
        <h2>지난 7일, 내가 걸어온 리듬</h2>
      </div>
      <WeekDots daily={daily} />
      <p className="sub today-legend">● 있었어요 · 반원 조금 · ○ 아직이에요 · 점선 오늘</p>

      <button type="button" className="btn today-save" onClick={keep}>
        <Icon name="mark" />
        오늘의 나 간직하기
      </button>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  )
}
