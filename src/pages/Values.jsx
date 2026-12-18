import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import SevenCells from '../components/SevenCells.jsx'
import InfoButton from '../components/InfoButton.jsx'
import GlossarySheet from '../components/GlossarySheet.jsx'
import { getValues, saveValue } from '../lib/storage.js'
import { shortDate } from '../lib/date.js'
import './Values.css'

// 펼친 카드: 갈망·실현 7칸, 이유, 반대 성향, 마음이 지나온 길, 근거, 버튼
function OpenCard({ value, scroll, onClose, onSaved, onInfo }) {
  const [draft, setDraft] = useState({
    score: value.score,
    practice: value.practice,
    reason: value.reason,
    counter: value.counter,
  })
  const ref = useRef(null)
  const set = (field, v) => setDraft((d) => ({ ...d, [field]: v }))

  // 누르거나 홈에서 골라 펼쳤을 때만 카드 위쪽으로 이동 (처음 들어왔을 땐 제목부터 보이게)
  useEffect(() => {
    if (scroll) ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [scroll])

  const history = value.history
  const first = history[0]
  const last = history[history.length - 1]
  const evidence = value.evidence || []

  function keep() {
    const changed = draft.score !== value.score || draft.practice !== value.practice
    const nextHistory = changed
      ? [...history, { score: draft.score, practice: draft.practice, note: '직접 고침', date: shortDate() }]
      : history
    const ok = saveValue(value.id, { ...draft, history: nextHistory })
    onSaved(ok ? '이대로 간직했어요' : '저장이 잘 안 됐어요. 한 번 더 눌러 주세요.')
  }

  return (
    <div className="card vrow open" ref={ref}>
      <button type="button" className="vhead" aria-expanded="true" onClick={onClose}>
        <Icon name={value.icon} className="vhead-icon-lg" />
        <span className="vhead-col">
          <span className="vhead-title">
            <span className="vname-lg">{value.name}</span>
            <span className="tag tag-self">나의 자기평가</span>
          </span>
          <span className="vdesc">{value.desc}</span>
        </span>
        <Icon name="up" />
      </button>

      <div className="vbody">
        <InfoButton variant="link" onClick={onInfo}>
          {value.name}, 어떤 뜻일까요?
        </InfoButton>
        <div className="meter">
          <span>얼마나 바라나요 · 갈망</span>
          <em>
            {draft.score ?? '?'} <small>/ 7</small>
          </em>
        </div>
        <SevenCells label="갈망 점수" tone="desire" value={draft.score} onChange={(n) => set('score', n)} />

        <div className="meter meter-gap">
          <span>요즘 얼마나 살아내나요 · 실현</span>
          <em>
            {draft.practice ?? '?'} <small>/ 7</small>
          </em>
        </div>
        <SevenCells label="실현 점수" tone="practice" value={draft.practice} onChange={(n) => set('practice', n)} />
        {draft.practice == null && (
          <p className="sub">아직 실현 점수가 없어요. 칸을 누르거나 AI와 들여다보며 정해 보세요.</p>
        )}

        <label className="vlbl" htmlFor={`reason-${value.id}`}>
          <Icon name="leaf" />왜 이만큼 바라게 되었을까요?
        </label>
        <textarea
          id={`reason-${value.id}`}
          rows="3"
          value={draft.reason}
          onChange={(e) => set('reason', e.target.value)}
        />

        <label className="vlbl" htmlFor={`counter-${value.id}`}>
          <Icon name="chat" />그럼에도 망설여지는 마음 · 반대 성향
        </label>
        <textarea
          id={`counter-${value.id}`}
          rows="2"
          value={draft.counter}
          onChange={(e) => set('counter', e.target.value)}
        />

        <div className="vpath">
          <Icon name="redo" />
          <b>마음이 지나온 길</b>
          <b>
            {first.score} → {last.score}
          </b>
          <span className="vpath-date">
            {first.date} → {last.date}
          </span>
        </div>

        {evidence.length > 0 && (
          <>
            <div className="vev-title">도구에서 담은 근거 {evidence.length}개</div>
            <ul className="vev">
              {evidence.slice(-3).map((e, i) => (
                <li key={i}>
                  {e.from} · "{e.quote}"
                </li>
              ))}
            </ul>
          </>
        )}

        {/* 지금은 '간직하기'가 주요 버튼. AI 코치는 3주차에 열리면 주요 버튼으로 바꾼다 */}
        <button type="button" className="btn" onClick={keep}>
          <Icon name="mark" />
          이대로 간직하기
        </button>
        <button type="button" className="btn btn-line vai" disabled>
          <Icon name="spark" />
          AI와 함께 들여다보기
          <span className="soon">3주차에 열려요</span>
        </button>
      </div>
    </div>
  )
}

export default function Values() {
  const [params] = useSearchParams()
  const [values, setValues] = useState(() => getValues())
  const [sort, setSort] = useState('score')
  // 홈에서 카드를 누르고 오면 ?open=가치관id, 아니면 에이전시가 펼쳐진 채로 시작
  const [openId, setOpenId] = useState(params.get('open') || 'agency')
  const [scroll, setScroll] = useState(Boolean(params.get('open')))
  const [toast, setToast] = useState('')
  const [glossId, setGlossId] = useState(null) // ⓘ로 뜻을 보고 있는 가치관

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const list = [...values].sort(
    sort === 'score' ? (a, b) => (b.score ?? 0) - (a.score ?? 0) : (a, b) => a.name.localeCompare(b.name, 'ko'),
  )

  function openCard(id) {
    setOpenId(id)
    setScroll(true)
  }

  function handleSaved(message) {
    setValues(getValues())
    setToast(message)
  }

  return (
    <main className="page">
      <div className="values-head">
        <h1>나의 가치관</h1>
        <div className="seg" role="group" aria-label="정렬">
          <button type="button" aria-pressed={sort === 'score'} onClick={() => setSort('score')}>
            점수순
          </button>
          <button type="button" aria-pressed={sort === 'name'} onClick={() => setSort('name')}>
            이름순
          </button>
        </div>
      </div>
      <p className="sub">중요함과 실천은 다를 수 있어요. 둘 다 괜찮아요.</p>
      <div className="info-tip">
        <span className="info-i" aria-hidden="true">
          i
        </span>
        낯선 용어는 ⓘ를 눌러 뜻부터 살펴보세요.
      </div>

      <div className="vlist">
        {list.map((v) =>
          v.id === openId ? (
            <OpenCard
              key={v.id}
              value={v}
              scroll={scroll}
              onClose={() => setOpenId(null)}
              onSaved={handleSaved}
              onInfo={() => setGlossId(v.id)}
            />
          ) : (
            // 한 줄 = [아이콘·이름] [ⓘ] [짧은 설명·점수·화살표]. ⓘ만 뜻 보기, 나머지는 펼치기
            <div key={v.id} className="card vrow vrow-line">
              <button type="button" className="vhead vhead-l" aria-expanded="false" onClick={() => openCard(v.id)}>
                <Icon name={v.icon} />
                <span className="vname">{v.name}</span>
              </button>
              <InfoButton label={`${v.name} 뜻 보기`} onClick={() => setGlossId(v.id)} />
              <button
                type="button"
                className="vhead vhead-r"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => openCard(v.id)}
              >
                <span className="vshort">{v.short}</span>
                <span className="vscore">{v.score ?? '?'}</span>
                <Icon name="down" />
              </button>
            </div>
          ),
        )}
      </div>

      {glossId && (
        <GlossarySheet
          item={values.find((v) => v.id === glossId)}
          values={values}
          onClose={() => setGlossId(null)}
          onOpenCard={() => {
            openCard(glossId)
            setGlossId(null)
          }}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  )
}
