import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import GlossarySheet from '../components/GlossarySheet.jsx'
import { GLOSSARY } from '../data/glossary.js'
import { COMPASS } from '../data/compass.js'
import { getValues, getCognitive } from '../lib/storage.js'
import './Glossary.css'

const TABS = [
  { id: 'value', label: '가치관 15' },
  { id: 'cog', label: '인지 영역 8' },
  { id: 'compass', label: '나침반 4' },
]

export default function Glossary() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('value')
  const [query, setQuery] = useState('')
  const [openKey, setOpenKey] = useState(null) // 시트로 연 용어의 id
  const [values] = useState(() => getValues())
  const [areas] = useState(() => getCognitive())

  // 탭마다 [id, 이름, 영문, 한 문장 뜻, 시트에 넘길 항목]
  const items =
    tab === 'value'
      ? values.map((v) => ({ id: v.id, name: v.name, g: GLOSSARY.values[v.id], item: v }))
      : tab === 'cog'
        ? areas.map((c) => ({ id: c.id, name: c.name, g: GLOSSARY.cognitive[c.id], item: c }))
        : COMPASS.map((k) => ({ id: k.dir, name: k.label, g: GLOSSARY.compass[k.dir], item: k }))

  // 이름·영문·뜻, 그리고 시트 안의 설명(유형·세부 요소·높으면/낮으면)까지 찾기 (대소문자 무시)
  const q = query.trim().toLowerCase()
  const searchText = (i) =>
    [
      i.name,
      i.g.en,
      i.g.meaning,
      i.g.high,
      i.g.low,
      ...Object.entries(i.g.types || {}).flat(),
      ...(i.g.elements || []).flatMap((e) => [e.name, e.desc]),
    ]
      .join(' ')
      .toLowerCase()
  const shown = items.filter((i) => !q || searchText(i).includes(q))
  const opened = items.find((i) => i.id === openKey)

  function openCard() {
    if (tab === 'value') navigate(`/values?open=${openKey}`)
    else navigate(`/traits?open=${openKey}`)
  }

  return (
    <main className="page">
      <Link to="/tools" className="back-link">
        <Icon name="back" />
        도구
      </Link>
      <h1>용어 사전</h1>
      <p className="sub">나를 설명하는 말들을 한곳에 모았어요.</p>

      <div className="seg gloss-seg" role="group" aria-label="용어 묶음">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => {
              setTab(t.id)
              setOpenKey(null)
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        className="gloss-search"
        value={query}
        placeholder="용어 찾기"
        aria-label="용어 찾기"
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="card gloss-list">
        {shown.length ? (
          shown.map((i) => (
            <button key={i.id} type="button" className="gloss-row" onClick={() => setOpenKey(i.id)}>
              <b>{i.name}</b>
              <em>{i.g.en}</em>
              <span>{i.g.meaning}</span>
            </button>
          ))
        ) : (
          <p className="sub gloss-empty">찾는 용어가 없어요.</p>
        )}
      </div>

      {opened && (
        <GlossarySheet
          kind={tab}
          item={opened.item}
          values={values}
          onClose={() => setOpenKey(null)}
          onOpenCard={openCard}
        />
      )}
    </main>
  )
}
