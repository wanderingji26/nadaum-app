import { useState } from 'react'
import BottomSheet from './BottomSheet.jsx'
import Icon from './Icon.jsx'
import { dayKey } from '../lib/date.js'
import './RecordSheet.css'

// 외부 검사(MBTI·애니어그램·360도 피드백) 결과를 남기는 시트
// tool: data/tools.js의 도구 하나, saved: 전에 적어 둔 기록(없으면 undefined)
export default function RecordSheet({ tool, saved, onClose, onSave }) {
  const [rec, setRec] = useState({ result: '', date: dayKey(), yes: '', no: '', ...(saved || {}) })
  const set = (field) => (e) => setRec((r) => ({ ...r, [field]: e.target.value }))

  return (
    <BottomSheet title={`${tool.name} 결과 기록`} onClose={onClose}>
      <form
        className="rec-form"
        onSubmit={(e) => {
          e.preventDefault()
          onSave(rec)
        }}
      >
        <p className="sub">검사는 공식 사이트에서 하고, 결과와 느낀 점만 여기 남겨요.</p>

        <label htmlFor="rec-result">결과 (유형·점수)</label>
        <input id="rec-result" type="text" value={rec.result} placeholder={tool.example} onChange={set('result')} />

        <label htmlFor="rec-date">검사한 날</label>
        <input id="rec-date" type="text" value={rec.date} onChange={set('date')} />

        <label htmlFor="rec-yes">'맞아, 이게 나예요' 싶은 부분과 그걸 보여 주는 최근 장면</label>
        <textarea id="rec-yes" rows="3" value={rec.yes} onChange={set('yes')} />

        <label htmlFor="rec-no">'이건 내가 아닌데' 싶은 부분, 왜 그렇게 느껴지나요?</label>
        <textarea id="rec-no" rows="3" value={rec.no} onChange={set('no')} />

        <button type="submit" className="btn">
          <Icon name="mark" />
          기록 간직하기
        </button>
      </form>
    </BottomSheet>
  )
}
