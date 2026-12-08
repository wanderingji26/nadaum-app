// 선 아이콘 (24px, 선 굵기 1.6px). 모양은 docs/prototype.html에서 옮김.
const PATHS = {
  leaf: (
    <>
      <path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z" />
      <path d="M5 19l8-8" />
    </>
  ),
  heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  user: (
    <>
      <circle cx="12" cy="7" r="3.5" />
      <path d="M5 21c1-4 3.5-6.5 7-6.5s6 2.5 7 6.5" />
    </>
  ),
  cal: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  book: (
    <>
      <path d="M3 6c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z" />
      <path d="M12 7v13" />
    </>
  ),
}

export default function Icon({ name, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}
