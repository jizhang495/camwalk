import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidBox, type Solid } from './solidSpans'

// The buttresses of the School of Pythagoras. They stand outside its mapped outline, so
// walkers and blocks/w136442241.ts read the same figures. Nothing here draws.

/** Length along the lawn and depth of the hall. */
export const W = 22.14,
  D = 10.22
/** One stage: width along the wall, depth before it, height of its front and rise of its slope. */
type Stage = { w: number; d: number; top: number; cap: number }
// Upper stage, middle stage with its offset at the string course, then the
// deep foot over a moulded plinth.
const tall = (w: number, d: number): Stage[] => [
  { w: w + 0.24, d: d + 0.13, top: 0.28, cap: 0.14 },
  { w: w + 0.06, d, top: 2, cap: 0.45 },
  { w: w + 0.04, d: d * 0.76, top: 3.82, cap: 0.36 },
  { w, d: d * 0.52, top: 5.75, cap: 0.68 },
]
const pilaster = (d = 0.35): Stage[] => [{ w: 0.55, d, top: 3.12, cap: 0.48 }]
const angle: Stage[] = [
  { w: 0.68, d: 0.3, top: 3.8, cap: 0.3 },
  { w: 0.6, d: 0.17, top: 6.15, cap: 0.24 },
]
type Row = [x: number, stages: Stage[]][]
/** The middle of each along its wall, from the left as seen from outside. */
export const lawnSide = { deep: [4.3, tall(0.62, 0.82)] as Row[0], flat: [7.55, 10.8, 14, 17.2].map((x) => [x, pilaster()]) as Row, angle: [W - 0.34, angle] as Row[0] } // prettier-ignore
export const westSide: Row = [
  [0.45, tall(0.72, 1.02)],
  [3.72, tall(0.74, 1.06)],
]
export const eastSide: Row = [
  [0.34, angle],
  [D - 0.34, angle],
]
export const yardSide = { flat: [4.75, 7.85, 10.92].map((x) => [x, pilaster(0.32)]) as Row, angle: [0.34, angle] as Row[0] } // prettier-ignore
/** The buttress at the south corner stands diagonally, half on each wall and a little back from it. */
export const diagonal = { turn: -Math.PI / 4, back: 0.12, stages: tall(0.7, 0.92) }

const ring = region.buildings.find((b) => b.id === 'w136442241')?.points
function solids([, , a, b]: Vec2[]): Solid[] {
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    local = frameAt(a, yaw)
  const foot = (id: string, at: ReturnType<typeof frameAt>, x: number, stages: Stage[], back = 0) => {
    // The plinth is low. The stage above it stands at the height of a walker.
    const { w, d } = stages.find((s) => s.top > 1)!
    return solidBox('pythagoras-' + id, at, x, d / 2 - back, w, d, 3)
  }
  const walls: [string, Vec2, number, Row][] = [
    ['lawn', [0, 0], 0, [lawnSide.deep, ...lawnSide.flat, lawnSide.angle]],
    ['west', [0, -D], -Math.PI / 2, westSide],
    ['east', [W, 0], Math.PI / 2, eastSide],
    ['yard', [W, -D], Math.PI, [...yardSide.flat, yardSide.angle]],
  ]
  return [
    ...walls.flatMap(([name, start, turn, row]) =>
      row.map(([x, stages], i) => foot(name + i, frameAt(local(...start), yaw + turn), x, stages))
    ),
    foot('corner', frameAt(a, yaw + diagonal.turn), 0, diagonal.stages, diagonal.back),
  ]
}
export const pythagorasSolids = ring ? solids(ring) : []
