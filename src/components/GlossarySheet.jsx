import Icon from './Icon.jsx'
import BottomSheet from './BottomSheet.jsx'
import { GLOSSARY } from '../data/glossary.js'
import './GlossarySheet.css'

// 이름 받침에 맞춰 '와/과' (보이스와, 에이전시와, 비홀더리즘과)
function withWa(word) {
  const code = word.charCodeAt(word.length - 1) - 0xac00
  return code >= 0 && code < 11172 && code % 28 ? '과' : '와'
}

// 가치관 하나의 뜻. values = 내 점수가 반영된 15개 목록
function ValueMeaning({ value, values, onOpenCard }) {
  const g = GLOSSARY.values[value.id]
  const other = values.find((v) => v.id === g.confusedWith)
  return (
    <>
      <span className="g-kicker">가치관 · 15개 중 하나</span>
      <div className="g-term">
        <Icon name={value.icon} />
        <div>
          <h2>{value.name}</h2>
          <em>
            {g.en} · {g.tag}
          </em>
        </div>
      </div>
      <p className="g-mean">{g.meaning}</p>
      <div className="g-two">
        <div className="g-box hi">
          <b>갈망이 높으면</b>
          {g.high}
        </div>
        <div className="g-box lo">
          <b>갈망이 낮으면</b>
          {g.low}
        </div>
      </div>
      {other && (
        <div className="g-conf">
          <Icon name="chat" />
          <span>
            <b>
              {other.name}
              {withWa(other.name)} 헷갈린다면
            </b>
            {g.difference}
          </span>
        </div>
      )}
      <div className="g-mine">
        <span>나의 자기평가</span>
        <span>
          갈망 <b className="g-num">{value.score ?? '?'}</b> · 실현 <b className="g-num-plain">{value.practice ?? '?'}</b>
        </span>
      </div>
      <button type="button" className="btn btn-line g-open" onClick={onOpenCard}>
        이 가치관 카드 열기
      </button>
    </>
  )
}

// 인지 영역 하나의 뜻 + 유형 3개 비교
function CognitiveMeaning({ area, onOpenCard }) {
  const g = GLOSSARY.cognitive[area.id]
  return (
    <>
      <span className="g-kicker">인지 영역 · 8개 중 하나</span>
      <div className="g-term">
        <Icon name={area.icon} />
        <div>
          <h2>{area.name}</h2>
          <em>{g.en}</em>
        </div>
      </div>
      <p className="g-mean">{g.meaning}</p>
      {area.types.map((t) => {
        const mine = area.selected === t.name
        return (
          <div key={t.name} className={`g-type${mine ? ' on' : ''}`}>
            <Icon name={t.icon} />
            <span>
              <b>
                {t.name}
                {mine && <span className="g-chip">✓ 지금 나</span>}
              </b>
              {g.types[t.name]}
            </span>
          </div>
        )
      })}
      <div className="g-mine">
        <span>확실성</span>
        <span className="g-strong">{area.cert}</span>
      </div>
      <button type="button" className="btn btn-line g-open" onClick={onOpenCard}>
        이 영역 카드 열기
      </button>
    </>
  )
}

// 나침반 한 방향의 뜻 + 세부 요소
function CompassMeaning({ dir }) {
  const g = GLOSSARY.compass[dir.dir]
  return (
    <>
      <span className="g-kicker">커리어 특성 나침반 · 4방향 중 하나</span>
      <div className="g-term">
        <Icon name="compass" />
        <div>
          <h2>{dir.label}</h2>
          <em>{g.en}</em>
        </div>
      </div>
      <p className="g-mean">{g.meaning}</p>
      {g.elements.map((e) => (
        <div key={e.name} className="g-type">
          <span>
            <b>{e.name}</b>
            {e.desc}
          </span>
        </div>
      ))}
      <div className="g-mine">
        <span>지금 나</span>
        <span className="g-strong">{dir.status}</span>
      </div>
      <p className="sub">{dir.seen}</p>
    </>
  )
}

// kind: 'value' | 'cog' | 'compass'
// item: 가치관·인지 영역 항목 또는 나침반 방향, values: 내 점수가 반영된 가치관 목록 (가치관일 때만)
export default function GlossarySheet({ kind = 'value', item, values, onClose, onOpenCard }) {
  const title = `${kind === 'compass' ? item.label : item.name} 뜻`
  return (
    <BottomSheet title={title} onClose={onClose}>
      <div className="g-body">
        {kind === 'value' && <ValueMeaning value={item} values={values} onOpenCard={onOpenCard} />}
        {kind === 'cog' && <CognitiveMeaning area={item} onOpenCard={onOpenCard} />}
        {kind === 'compass' && <CompassMeaning dir={item} />}
        <p className="g-src">수지 웰치 『어떻게 나를 만들 것인가』의 개념을 쉬운 말로 풀었어요.</p>
      </div>
    </BottomSheet>
  )
}
