// One line drawing per project, drawn stroke by stroke when it scrolls into view.
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

export const DRAWINGS: Record<string, string[]> = {
  // a resume under a magnifier
  cvcraft: [
    'M90 50H250L300 100V340H90Z',
    'M250 50V100H300',
    'M125 130H215M125 165H265M125 200H265M125 235H200',
    circle(250, 275, 55),
    'M290 315L345 370',
    'M225 275L243 293L278 258',
  ],
  // a phone and a savings jar with a falling coin
  nidhi: [
    'M70 60Q70 40 90 40H180Q200 40 200 60V330Q200 350 180 350H90Q70 350 70 330Z',
    'M112 60H158',
    'M95 260L120 225L145 240L178 180',
    'M235 200H345M248 200V185H332V200',
    'M248 200Q225 220 228 260V325Q230 350 255 350H325Q350 350 352 325V260Q355 220 332 200',
    circle(290, 115, 28),
    'M290 100V130M255 305H325M255 325H325M262 285H318',
  ],
  // a topic tree
  // a macrocycle
  'macro-equi-diff': [
    'M200 60L265 75L320 120L345 190L325 265L270 320L200 340L130 320L75 265L55 190L80 120L135 75Z',
    circle(200, 60, 16) + circle(345, 190, 16) + circle(200, 340, 16) + circle(55, 190, 16),
    'M320 120L365 85M75 265L35 300M270 320L290 370',
    circle(375, 77, 12) + circle(27, 308, 12) + circle(295, 382, 12),
    'M150 150C200 120 260 170 215 205S150 270 245 260',
  ],
  // a ring with a stone
  'sketch-to-jewelry': [
    circle(200, 250, 115),
    circle(200, 250, 92),
    'M160 100L180 70H220L240 100L200 145Z',
    'M160 100H240M180 70L190 100L200 145L210 100L220 70',
    'M200 35V15M250 55L268 38M150 55L132 38',
    'M40 370C90 330 130 390 185 370',
  ],
  // a scanner ring
  'medical-annotation': [
    circle(200, 170, 140),
    circle(200, 170, 85),
    'M60 335H340',
    'M120 335V375M280 335V375',
    'M165 170Q165 120 200 120T235 170Q235 225 200 225T165 170',
    'M222 140H265V183H222Z',
    'M265 140L330 95H370',
  ],
}

export default function Drawing({ name }: { name: string }) {
  return (
    <svg className="drawing" viewBox="0 0 400 400" aria-hidden="true">
      {DRAWINGS[name]?.map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ transitionDelay: `${i * 0.45}s` }} />
      ))}
    </svg>
  )
}
