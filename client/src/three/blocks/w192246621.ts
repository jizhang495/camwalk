import {
  both,
  course,
  crestOf,
  dark,
  buff,
  mews,
  oriel,
  pane,
  rainpipe,
  range,
  ridges,
  roofs,
  roofTile,
  type Hole,
  type P2,
} from '../regional/honeyMews'
import { levels } from '../regional/honeyMewsPlan'
import type { BuildingDetail } from './types'

// Honey Hill Mews, the low end beside the cobbled lane: two storeys, a boxed bay to Pound
// Hill and one white round-headed window in the gable.
// Agents' photographs, looked at only: rightmove.co.uk/properties/173691092 (added
//   25 March 2026), front; garden of School House (August 2025), gable and south-east side
// Heights follow the Environment Agency 1 m survey, openings were read to about 0.2 m.
//
// The frame runs along the front to Pound Hill, with z towards the street.
const eaves = 5.45,
  low: [number, number] = [eaves, 0.47]
const p: P2[] = [
  [5.74, -7.66],
  [1.09, -7.97],
  [0, 0],
  [4.61, 0],
]
const all = [range([p[2], p[3], p[0], p[1]], [low, 'gable', low, 'open'])]

const model: BuildingDetail = {
  id: 'w192246621',
  name: 'Honey Hill Mews, end by the lane',
  partOf: 'w146351814',
  view: [-354.6, -797.8, -343.4, -794.4, 3.2],
  wall: buff,
  roof: roofTile,
  eaves,
  mass(k, site) {
    mews(k, site, 2, levels.front, (s) => {
      const front: Hole[] = [
        { x: 1.15, y: 4.02, w: 0.84, h: 1.34 },
        { x: 3.28, y: 4.02, w: 1.03, h: 1.34 },
        { x: 1.15, y: 1.28, w: 0.84, h: 1.22 },
      ]
      s.wall({ a: p[2], b: p[3], top: crestOf(all, p[2], p[3]), holes: front }, (w, grade) => {
        front.forEach((o, i) => pane(k, o, { net: i % 3 }))
        const g = grade(3.4)
        oriel(k, 3.4, 1.56, g - 0.12, 2.6, [[g + 0.36, 2.52]], { cap: true, net: 2 })
        course(k, 0.02, 2.6, 2.56)
        course(k, 4.2, w - 0.02, 2.56)
        rainpipe(k, 0.14, eaves - 0.1, grade(0.2) - 0.05)
      })
      // Gable to the lane
      const round = { x: 3.86, y: 3.35, w: 0.72, h: 1.66 },
        small: Hole = { x: 3.86, y: 0.75, w: 0.7, h: 1.1 }
      s.wall({ a: p[3], b: p[0], top: crestOf(all, p[3], p[0]), holes: [small] }, () => {
        pane(k, small, { lights: 1, net: 2 })
        roundLight(k, round)
      })
      const pair: Hole[] = [1.55, 3.4].flatMap((x) => [
        { x, y: 4, w: 0.95, h: 1.3 },
        { x, y: 1.25, w: 0.95, h: 1.1 },
      ])
      s.wall({ a: p[0], b: p[1], top: crestOf(all, p[0], p[1]), holes: pair }, (w, grade) => {
        pair.forEach((o, i) => pane(k, o, { net: i % 3 }))
        rainpipe(k, w - 0.2, eaves - 0.1, grade(w - 0.2) - 0.05)
      })
      roofs(k, all)
      ridges(k, all, [[[0.7, -3.9], [5.2, -3.86]]])
    })
    return true
  },
}

/** White frame with a round head, set against the brick with a dark joint. */
function roundLight(k: Parameters<NonNullable<BuildingDetail['mass']>>[0], { x, y, w, h }: Hole) {
  const r = w / 2,
    spring = y + h - r,
    n = 12
  const ring = (radius: number, z: number, tint: string) => {
    for (let i = 0; i < n; i++) {
      const [a, b] = [(i / n) * Math.PI, ((i + 1) / n) * Math.PI]
      k.tri([x, spring, z], [x + radius * Math.cos(a), spring + radius * Math.sin(a), z], [x + radius * Math.cos(b), spring + radius * Math.sin(b), z], tint)
    }
    k.tri([x - radius, y, z], [x + radius, y, z], [x + radius, spring, z], tint)
    k.tri([x - radius, y, z], [x + radius, spring, z], [x - radius, spring, z], tint)
  }
  ring(r, 0.006, '#4b4037')
  ring(r - 0.03, 0.016, '#f1efe8')
  ring(r - 0.1, 0.026, 'glass:#8b9aa2')
  k.box(x, y - 0.02, 0.05, w + 0.1, 0.05, 0.12, dark)
  for (const t of both) k.box(x + t * (r - 0.09), y + 0.6, 0.03, 0.02, 1.1, 0.02, '#e2e0d8')
}
export default model
