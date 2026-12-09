import { useEffect, useRef } from 'react'
import './BottomSheet.css'

// 아래에서 올라오는 창. 뒤 화면은 어둡게 덮고, X·바깥 누르기·Esc로 닫는다.
export default function BottomSheet({ title, onClose, children }) {
  const closeRef = useRef(null)
  // 최신 onClose를 기억해 두고, 아래 효과는 처음 열릴 때 한 번만 돈다
  // (입력할 때마다 포커스가 X 버튼으로 튀지 않게)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKey)
    // 열려 있는 동안 뒤 화면이 스크롤되지 않게
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div className="sheet" onClick={onClose}>
      <div
        className="sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="sheet-header">
          <b id="sheet-title">{title}</b>
          <button type="button" ref={closeRef} onClick={onClose} aria-label="닫기">
            ×
          </button>
        </header>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  )
}
