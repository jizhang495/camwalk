import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'

// Brookside, Nos 5, 6 and 8–19. The map includes much of the forecourt.
// Use the same 2019 Environment Agency wall lines for the painter and for
// walking. Bay widths and the flights up from the pavement are estimates.
// https://www.greatercambridgeplanning.org/media/oi2fbcnx/new-town-and-glisson-road-conservation-area-appraisal.pdf#page=18
function frame(a: Vec2, b: Vec2, setback = 0, span?: number) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u = (b[0] - a[0]) / d,
    v = (b[1] - a[1]) / d,
    w = span ?? d
  const at = (along: number, out = 0): Vec2 => [
    a[0] + u * along - v * (out - setback),
    a[1] + v * along + u * (out - setback),
  ]
  return { at, w, line: [at(0), at(w)] as [Vec2, Vec2] }
}
export const fifthLine: [Vec2, Vec2] = [
  [369.2, 924.1],
  [370.2, 935],
]
export const fronts = {
  five: frame(...fifthLine, 1.5),
  six: frame([366.6, 908.2], [367.9, 920.9], 1.9),
  // The last party line is just short of the mapped bend by No. 7.
  terrace: frame([360.8, 808.7], [368.9, 887.5], 0, 79.05),
  corner: frame([358.8, 795.2], [360.7, 808.8]),
}

// Along the wall, then the outer and inner half widths and projection.
function bay(x: number, ...size: [number, number, number]) {
  return { x, size }
}
function house(x: number, wide: number, reach: number, floor: number, ...bays: ReturnType<typeof bay>[]) {
  return { door: { x, wide, reach }, floor, bays }
}
export const five = house(1.8, 1.25, 1.3, 0.8)
export const six = house(2, 1.3, 1.7, 1.5, bay(10.2, 1.95, 1.15, 0.9))
export const corner = house(6.85, 1.4, 1.7, 0.95, bay(2.9, 1.9, 1.15, 0.85), bay(10.8, 1.9, 1.15, 0.85))
export const seventeen = house(6.15, 1.5, 1.1, 0.6)
export const paired = [12.3, 22.3].map((from, i) => ({
  from,
  ...house(from + (i ? 1.35 : 8.65), 1.1, 1.8, 1.1, bay(from + (i ? 7.2 : 2.8), 1.85, 1.1, 0.8)),
}))
export const lower = [32.3, 38.55].map((from) => ({
  from,
  ...house(from + 1.15, 1.1, 2, 1.2, bay(from + 4.25, 1.6, 0.95, 0.8)),
}))
export const higher = Array.from({ length: 5 }, (_, i) => {
  const from = 44.8 + i * 6.85
  return { from, ...house(from + 1.2, 1.1, 2.1, 1.25, bay(from + 4.6, 1.7, 1, 0.85)) }
})
const blocks: [string, keyof typeof fronts, Vec2, Vec2, ReturnType<typeof house>[]][] = [
  ['w159706919', 'five', fifthLine[0], fifthLine[1], [five]],
  ['w159706922', 'six', [366.6, 908.2], [367.9, 920.9], [six]],
  ['w159706921', 'terrace', [358, 809.2], [368.8, 887.5], [seventeen, ...paired, ...lower, ...higher]],
  ['w532902196', 'corner', [356.1, 795.6], [358, 809.2], [corner]],
]

// The imported rings all run from the south end round the back to the
// north end. Retain those backs. Do not splice into a resurveyed front.
export function brooksideRings(points: (id: string) => Vec2[]) {
  const rings = new Map<string, Vec2[]>()
  const same = (p: Vec2, q: Vec2) => p[0] === q[0] && p[1] === q[1]
  for (const [id, name, north, south, row] of blocks) {
    const p = points(id)
    if (!p.length || !same(p[0], south) || !same(p[p.length - 1], north)) continue
    const {
      at,
      line: [a, b],
    } = fronts[name]
    const face = row.flatMap((h) =>
      h.bays.flatMap(({ x, size: [half, inner, out] }) => [
        at(x - half),
        at(x - inner, out),
        at(x + inner, out),
        at(x + half),
      ])
    )
    // No. 8 returns square to its own front for 2.96 m before it
    // meets No. 7. The mapped party line starts behind that corner.
    const side = name === 'terrace' ? [at(fronts.terrace.w, -2.96)] : []
    rings.set(id, [b, ...side, ...p.slice(1, -1), a, ...face])
  }
  return rings
}

// Flights have no walking surface. Guard only their treads, leaving the
// space between a flight and the neighbouring bay open to the ground.
type Solid = NonNullable<PlacePlan['solids']>[number]
export const steps: Solid[] = blocks.flatMap(([, name, , , row]) => {
  const { at } = fronts[name]
  return row.map(({ door: { x, wide, reach }, floor }, i): Solid => {
    const half = (wide + 0.5) / 2
    return [
      'steps-' + name + '-' + i,
      [at(x - half), at(x - half, reach), at(x + half, reach), at(x + half)],
      floor,
    ]
  })
})
// A step facing Pemberton Terrace and the low link south of No. 6.
const side = fronts.corner.at
steps.push(['side-step', [side(0, -5.7), side(-0.65, -5.7), side(-0.65, -4.1), side(0, -4.1)], 0.4])
const { at, w } = fronts.six
export const link: Solid = ['link', [at(w, -0.9), at(w + 3.4, -0.9), at(w + 3.4, -9.9), at(w, -9.9)], 5.4]
