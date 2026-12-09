import './SevenCells.css'

// 1~7 칸 고르기. 고른 점수까지 칸이 채워진다.
// tone: 'desire'(갈망, 딥세이지) | 'practice'(실현, 테라코타)
export default function SevenCells({ label, value, onChange, tone = 'desire' }) {
  return (
    <div className={`seven-cells ${tone}`} role="group" aria-label={label}>
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <button
          key={n}
          type="button"
          className={value != null && n <= value ? 'on' : ''}
          aria-label={`${n}점`}
          aria-pressed={value === n}
          onClick={() => onChange(n)}
        >
          <span />
        </button>
      ))}
    </div>
  )
}
