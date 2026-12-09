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
          갈망 <b className="g-num">{value.score}</b> · 실현 <b className="g-num-plain">{value.practice ?? '?'}</b>
        </span>
      </div>
      <button type="button" className="btn btn-line g-open" onClick={onOpenCard}>
        이 가치관 카드 열기
      </button>
    </>
  )
}

// kind: 'value' (인지 영역 'cog'·나침반 'compass'는 적성·성격 화면 때 추가)
export default function GlossarySheet({ item, values, onClose, onOpenCard }) {
  return (
    <BottomSheet title={`${item.name} 뜻`} onClose={onClose}>
      <div className="g-body">
        <ValueMeaning value={item} values={values} onOpenCard={onOpenCard} />
        <p className="g-src">수지 웰치 『어떻게 나를 만들 것인가』의 개념을 쉬운 말로 풀었어요.</p>
      </div>
    </BottomSheet>
  )
}
