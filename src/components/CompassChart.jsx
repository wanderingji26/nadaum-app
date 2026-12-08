import { COMPASS } from '../data/compass.js'

// 커리어 특성 나침반 그림 — docs/prototype.html의 compassSVG()를 옮김.
// 방향별 strength(0~1)만큼 가운데에서 떨어진 점을 이어 다각형을 그린다.
const CX = 159
const CY = 122
const R = 86
const ANGLE = { N: -90, E: 0, S: 90, W: 180 }

// 색은 tokens.css 변수로. (SVG의 fill="…" 속성엔 변수를 못 써서 style로 넣는다)
const fill = (v) => ({ fill: `var(--${v})` })
const stroke = (v) => ({ stroke: `var(--${v})` })

export default function CompassChart() {
  const points = COMPASS.map((k) => {
    const a = (ANGLE[k.dir] * Math.PI) / 180
    return [CX + R * k.strength * Math.cos(a), CY + R * k.strength * Math.sin(a)]
  })
  // 다각형은 북→동→남→서 순서로 이어야 선이 엇갈리지 않는다
  const ORDER = ['N', 'E', 'S', 'W']
  const polygon = ORDER.map((dir) => points[COMPASS.findIndex((k) => k.dir === dir)])
    .map((p) => p.map((n) => n.toFixed(1)).join(','))
    .join(' ')

  return (
    <svg
      viewBox="0 0 318 236"
      role="img"
      aria-label="커리어 특성 나침반: 서쪽 탐구성이 가장 강하고 동쪽 유연성이 함께 나타나며, 북쪽 대담성과 남쪽 안정성은 탐색 중"
    >
      {/* 양옆 잎 장식 */}
      <g style={fill('sage')}>
        <ellipse cx="44" cy="150" rx="15" ry="6" transform="rotate(-60 44 150)" />
        <ellipse cx="38" cy="176" rx="15" ry="6" transform="rotate(-30 38 176)" />
        <ellipse cx="274" cy="150" rx="15" ry="6" transform="rotate(60 274 150)" />
        <ellipse cx="280" cy="176" rx="15" ry="6" transform="rotate(30 280 176)" />
      </g>
      {/* 나침반 판 */}
      <circle cx={CX} cy={CY} r="94" strokeWidth="2" style={{ ...fill('card'), ...stroke('ink') }} />
      <circle cx={CX} cy={CY} r={R} style={fill('background')} />
      <circle cx={CX} cy={CY} r="57" fill="none" strokeDasharray="3 4" style={stroke('line')} />
      <circle cx={CX} cy={CY} r="29" fill="none" strokeDasharray="3 4" style={stroke('line')} />
      <line x1="73" y1={CY} x2="245" y2={CY} style={stroke('line')} />
      <line x1={CX} y1="36" x2={CX} y2="208" style={stroke('line')} />
      {/* 나의 모양 */}
      <polygon
        points={polygon}
        fillOpacity=".55"
        strokeWidth="2.5"
        strokeLinejoin="round"
        style={{ ...fill('sage'), ...stroke('sage-deep') }}
      />
      {/* 꼭짓점: 뚜렷한 두 방향(서·동)은 크고 테라코타 */}
      {points.map((p, i) => (
        <circle
          key={COMPASS[i].dir}
          cx={p[0].toFixed(1)}
          cy={p[1].toFixed(1)}
          r={i < 2 ? 6 : 4.5}
          strokeWidth="2"
          style={{ ...fill(i < 2 ? 'terracotta' : 'sage-deep'), ...stroke('card') }}
        />
      ))}
      <circle cx={CX} cy="22" r="6" fill="none" strokeWidth="2" style={stroke('ink')} />
      <g fontSize="13" textAnchor="middle" style={{ ...fill('ink'), fontFamily: 'var(--font-sans)' }}>
        <text x={CX} y="52">북 · 대담성</text>
        <text x={CX} y="200">남 · 안정성</text>
        <text x="98" y="146" fontWeight="700">서</text>
        <text x="220" y="146" fontWeight="700">동</text>
      </g>
    </svg>
  )
}
