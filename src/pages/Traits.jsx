import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import InfoButton from '../components/InfoButton.jsx'
import GlossarySheet from '../components/GlossarySheet.jsx'
import CompassChart from '../components/CompassChart.jsx'
import { COMPASS } from '../data/compass.js'
import { getCognitive, saveCognitive } from '../lib/storage.js'
import { shortDate } from '../lib/date.js'
import './Traits.css'

const CERTAINTY = ['높음', '낮음', '미정']

// 펼친 인지 영역 카드: 유형 타일 3개, 확실성, 근거, 버튼
function OpenArea({ area, scroll, onClose, onSaved, onInfo }) {
  const [draft, setDraft] = useState({ selected: area.selected, cert: area.cert, evidence: area.evidence })
  const ref = useRef(null)
  const set = (field, v) => setDraft((d) => ({ ...d, [field]: v }))

  useEffect(() => {
    if (scroll) ref.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [scroll])

  function keep() {
    const history = [
      ...(area.history || []),
      { selected: draft.selected, cert: draft.cert, note: '직접 고침', date: shortDate() },
    ]
    const ok = saveCognitive(area.id, { ...draft, history })
    onSaved(ok ? '이대로 간직했어요' : '저장이 잘 안 됐어요. 한 번 더 눌러 주세요.')
  }

  return (
    <div className="card vrow open" ref={ref}>
      <button type="button" className="vhead" aria-expanded="true" onClick={onClose}>
        <Icon name={area.icon} className="vhead-icon-lg" />
        <span className="vhead-col">
          <span className="vname-lg">{area.name}</span>
          <span className="vdesc">{area.question}</span>
        </span>
        <Icon name="up" />
      </button>

      <div className="vbody">
        <InfoButton variant="link" onClick={onInfo}>
          뜻과 유형 3개 비교해 보기
        </InfoButton>

        <div className="tlbl">가장 나와 닮은 모습은 무엇인가요?</div>
        <div className="tiles" role="group" aria-label="유형">
          {area.types.map((t) => (
            <button
              key={t.name}
              type="button"
              className="tile"
              aria-pressed={draft.selected === t.name}
              onClick={() => set('selected', t.name)}
            >
              <Icon name={t.icon} />
              {t.name}
            </button>
          ))}
        </div>

        <div className="tlbl">얼마나 확신하나요? · 확실성</div>
        <div className="pills" role="group" aria-label="확실성">
          {CERTAINTY.map((p) => (
            <button key={p} type="button" aria-pressed={draft.cert === p} onClick={() => set('cert', p)}>
              {p}
            </button>
          ))}
        </div>

        <label className="vlbl" htmlFor={`ev-${area.id}`}>
          <Icon name="leaf" />
          그렇게 느꼈던 장면
        </label>
        <textarea
          id={`ev-${area.id}`}
          rows="3"
          value={draft.evidence}
          onChange={(e) => set('evidence', e.target.value)}
        />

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

function CognitiveTab({ areas, onSaved, onInfo, openId, setOpenId, initialScroll }) {
  // 다른 화면에서 ?open=으로 들어왔으면 그 카드까지 내려간다
  const [scroll, setScroll] = useState(initialScroll)
  const openCard = (id) => {
    setOpenId(id)
    setScroll(true)
  }
  return (
    <div className="vlist">
      {areas.map((c) =>
        c.id === openId ? (
          <OpenArea
            key={c.id}
            area={c}
            scroll={scroll}
            onClose={() => setOpenId(null)}
            onSaved={onSaved}
            onInfo={() => onInfo(c.id)}
          />
        ) : (
          <div key={c.id} className="card vrow vrow-line">
            <button type="button" className="vhead vhead-l" aria-expanded="false" onClick={() => openCard(c.id)}>
              <Icon name={c.icon} />
              <span className="vname">{c.name}</span>
            </button>
            <InfoButton label={`${c.name} 뜻 보기`} onClick={() => onInfo(c.id)} />
            <button
              type="button"
              className="vhead vhead-r"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => openCard(c.id)}
            >
              <span className="vshort tshort">{c.selected || '보류'}</span>
              <span className={`cert${c.cert === '높음' ? ' high' : ''}`}>{c.cert}</span>
            </button>
          </div>
        ),
      )}
    </div>
  )
}

function CompassTab({ onInfo }) {
  return (
    <>
      <div className="card tcompass">
        <CompassChart />
      </div>
      {COMPASS.map((k) => (
        <div key={k.dir} className="card tdir">
          <div className="tdir-head">
            <h3>
              {k.label}
              <InfoButton label={`${k.label} 뜻 보기`} onClick={() => onInfo(k.dir)} />
            </h3>
            <span className={`cert${k.strength > 0.6 ? ' high' : ''}`}>{k.status}</span>
          </div>
          {/* 강도 막대 */}
          <div className="tbar" aria-label={`강도 ${Math.round(k.strength * 100)}%`}>
            <i style={{ width: `${k.strength * 100}%` }} />
          </div>
          <p className="tseen">{k.seen}</p>
          <p className="sub">{k.unknown}</p>
        </div>
      ))}
      <p className="sub tnote">나침반의 AI 측정은 360도 피드백 같은 도구 기록이 쌓이면 열 계획이에요.</p>
    </>
  )
}

export default function Traits() {
  const [params] = useSearchParams()
  // 홈의 나침반을 누르고 오면 ?tab=compass
  const [tab, setTab] = useState(params.get('tab') === 'compass' ? 'compass' : 'cog')
  const [areas, setAreas] = useState(() => getCognitive())
  // 용어 사전 등에서 /traits?open=영역id로 오면 그 카드를 펼친다
  const [openId, setOpenId] = useState(params.get('open') || 'inductive')
  const [gloss, setGloss] = useState(null) // { kind: 'cog' | 'compass', id }
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  function handleSaved(message) {
    setAreas(getCognitive())
    setToast(message)
  }

  const glossItem =
    gloss &&
    (gloss.kind === 'cog' ? areas.find((c) => c.id === gloss.id) : COMPASS.find((k) => k.dir === gloss.id))

  return (
    <main className="page">
      <h1>나의 적성·성격</h1>
      <p className="sub">타고난 결과 지금의 나를 함께 살펴봐요.</p>
      <div className="seg traits-seg" role="group" aria-label="보기">
        <button type="button" aria-pressed={tab === 'cog'} onClick={() => setTab('cog')}>
          인지 영역 8
        </button>
        <button type="button" aria-pressed={tab === 'compass'} onClick={() => setTab('compass')}>
          나침반 4
        </button>
      </div>

      {tab === 'cog' ? (
        <CognitiveTab
          areas={areas}
          openId={openId}
          initialScroll={!!params.get('open')}
          setOpenId={setOpenId}
          onSaved={handleSaved}
          onInfo={(id) => setGloss({ kind: 'cog', id })}
        />
      ) : (
        <CompassTab onInfo={(id) => setGloss({ kind: 'compass', id })} />
      )}

      {glossItem && (
        <GlossarySheet
          kind={gloss.kind}
          item={glossItem}
          onClose={() => setGloss(null)}
          onOpenCard={() => {
            setTab('cog')
            setOpenId(gloss.id)
            setGloss(null)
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
