// 선 아이콘 (24px, 선 굵기 1.6px). 모양은 docs/prototype.html에서 옮김.
// 쓰는 법: <Icon name="heart" />
const PATHS = {
  compass: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="#B96A51" stroke="#263D52" />
    </>
  ),
  heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  sunrise: (
    <>
      <path d="M7 17a5 5 0 0 1 10 0z" fill="#F2D78F" stroke="#C9A24A" />
      <path d="M2 17h20" stroke="#52725E" />
      <path d="M12 6v3M5.5 9l2 2M18.5 9l-2 2" stroke="#C9A24A" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="7.5" r="3.3" />
      <circle cx="16.5" cy="12" r="3.3" />
      <circle cx="12" cy="16.5" r="3.3" />
      <circle cx="7.5" cy="12" r="3.3" />
    </>
  ),
  speech: (
    <>
      <path d="M4 5h16v11H10l-5 4v-4H4z" />
      <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" strokeWidth="2.4" />
    </>
  ),
  ripple: (
    <>
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  flag: (
    <>
      <path d="M3 20l6-10 4 5 3-4 5 9z" />
      <path d="M14 4v6M14 4h4l-1 1.5 1 1.5h-4" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v11" />
    </>
  ),
  people: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M2 20c1-3.5 3-5 6-5s5 1.5 6 5M10 20c1-3.5 3-5 6-5s5 1.5 6 5" />
    </>
  ),
  house: (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  case: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18" />
    </>
  ),
  star: <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z" />,
  hand: (
    <>
      <path d="M4 14h3l4 2h4a1.5 1.5 0 0 0 0-3h-3" />
      <path d="M7 14v6H4v-6M11 16l6-2.5a1.5 1.5 0 0 1 1.5 2.5L13 20H7" />
      <path d="M14 5.5a2 2 0 0 1 3.5-1.3A2 2 0 0 1 21 5.5c0 2-3.5 4-3.5 4S14 7.5 14 5.5z" />
    </>
  ),
  spot: (
    <>
      <path d="M12 3v3M5 6l2 2M19 6l-2 2" />
      <path d="M8 21l2-9h4l2 9z" />
      <path d="M9 12h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bridge: <path d="M3 17c3-6 6-8 9-8s6 2 9 8M3 17h18M8 17v-4M16 17v-4" />,
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  lens: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
    </>
  ),
  steps: <path d="M4 20h4v-4h4v-4h4V8h4" />,
  cube: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </>
  ),
  bulb: <path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3zM9.5 20h5" />,
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />,
  leaf: (
    <>
      <path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z" />
      <path d="M5 19l8-8" />
    </>
  ),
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
  grid: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
    </>
  ),
  net: (
    <>
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="4" cy="5" r="2" />
      <circle cx="20" cy="5" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="20" cy="19" r="2" />
      <path d="M6 6.5l4 4M18 6.5l-4 4M6 17.5l4-4M18 17.5l-4-4" />
    </>
  ),
  enne: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3L4.5 17h15zM12 21L6 8M12 21l6-13" />
    </>
  ),
  mbti: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </>
  ),
  fb: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="3.5" r="1.8" />
      <circle cx="20" cy="15" r="1.8" />
      <circle cx="4" cy="15" r="1.8" />
      <path d="M12 5.5V9M18.4 14.2L14.6 13M5.6 14.2L9.4 13" />
    </>
  ),
  spark: <path d="M10 3l1.6 4.6L16 9l-4.4 1.4L10 15l-1.6-4.6L4 9l4.4-1.4zM18 13l.8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8z" fill="currentColor" stroke="none" />,
  mark: <path d="M7 4h10v16l-5-4-5 4z" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
  down: <path d="M6 9l6 6 6-6" />,
  up: <path d="M6 15l6-6 6 6" />,
  redo: (
    <>
      <path d="M4 12a8 8 0 1 0 3-6.2" />
      <path d="M4 4v4h4" />
    </>
  ),
  chat: <path d="M5 6h14v9H10l-4 3v-3H5z" />,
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
