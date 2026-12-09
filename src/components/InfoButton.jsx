import './InfoButton.css'

// ⓘ 버튼 — 동그라미는 26px지만 누르는 영역은 48px
// variant: 'icon'(동그라미만) | 'link'(동그라미 + 글자)
export default function InfoButton({ label, onClick, children, variant = 'icon' }) {
  if (variant === 'link') {
    return (
      <button type="button" className="info-link" onClick={onClick}>
        <span className="info-i" aria-hidden="true">
          i
        </span>
        {children}
      </button>
    )
  }
  return (
    <button type="button" className="info-btn" aria-label={label} onClick={onClick}>
      <span className="info-i" aria-hidden="true">
        i
      </span>
    </button>
  )
}
