import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archRing, panelledDoor, roundHead } from '../regional/jesusLaneHouses'
import { frameOf } from '../regional/solidSpans'
import {
  archedWindow,
  both,
  churchBrick,
  churchSlate,
  courses,
  downpipe,
  lead,
  white,
  whiteShade,
  type Course,
} from '../regional/unitarianParts'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Hall of the Unitarian Church, 1923. It is older than the church in front of
// it, and lower. The gable faces the church over a flat-roofed entrance range.
// Gable and entrance, 23 December 2008: https://www.geograph.org.uk/photo/1131364
// Victoria Street side, 3 October 2020: https://www.geograph.org.uk/photo/6922958
// Date: https://www.cambridgeunitarian.org/history-philosophy/ (the council gives 1922)
//
// The photographs show the left half of the entrance and two of the arched
// windows. The other half, the spacing, the south side and the back are estimates.
const eaves = 5.62,
  ridge = 7.55,
  /** Depth of the entrance range, from the survey. */
  porch = 3.5,
  flat = 3.35
/** The entrance range has browner bricks than the hall. */
const range = 'stock:#b9a894',
  stone = 'stone:#a9977b',
  oak = '#4b3325'
const trim: Course[] = [
  [eaves - 0.2, eaves - 0.1, 0.1, white],
  [eaves - 0.1, eaves + 0.03, 0.26, white],
]

function side(k: Kit, w: number, base: number, street: boolean) {
  // Four bays between brick piers, with the piers carried up to the eaves.
  const n = 4,
    bay = w / n
  const holes = Array.from({ length: n }, (_, i) => opening((i - 1.5) * bay, 0.98, 1.3, 4.45, 0.13))
  masonry(k, w, base, eaves, churchBrick, holes, churchBrick)
  k.box(0, (base + 0.62) / 2, 0.01, w, 0.62 - base, 0.12, churchBrick)
  k.box(0, 0.65, 0.02, w, 0.07, 0.14, 'stock:#957b75')
  for (const o of holes) archedWindow(k, o, [2.9], { ring: 0.24, inner: 0.44 })
  for (let i = 0; i <= n; i++) {
    const x = Math.max(-w / 2 + 0.22, Math.min(w / 2 - 0.22, (i - 2) * bay))
    k.box(x, (base + eaves) / 2, 0.02, 0.44, eaves - base, 0.22, churchBrick)
    k.box(x, eaves - 0.16, 0.05, 0.56, 0.16, 0.3, white)
  }
  courses(k, w, [0, 0], trim)
  if (street) for (const x of [-bay * 0.72, bay * 1.28]) downpipe(k, x, base, 5, 0.1)
}

function entrance(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const x = -2.2,
    step = grade(x) + 0.08
  const door = opening(x, 1.04, step, 2.72, 0.62)
  const lights = [-3.72, -0.72, 1.1, 2.9].map((u) => opening(u, 0.5, 0.95, 2.25, 0.1))
  masonry(k, w, base, flat, range, [door, ...lights], range)
  for (const o of lights) {
    const y = (o.sill + o.head) / 2
    panel(k, o.x, y, -o.depth, o.w, o.head - o.sill, 'glass:#3a434a', 1, 0.8)
    for (const s of both) {
      k.box(o.x + s * 0.22, y, -0.06, 0.06, 1.3, 0.08, white)
      k.box(o.x, y + s * 0.62, -0.06, 0.5, 0.06, 0.08, white)
    }
    k.box(o.x, y, -0.06, 0.42, 0.045, 0.06, white)
    k.box(o.x, o.sill - 0.05, 0.02, 0.66, 0.1, 0.18, stone)
  }
  // The porch bay stands forward a little, between stone strips.
  const spring = door.head - 0.52
  roundHead(k, x, spring, 0.52, 0.52, door.depth, range, range)
  archRing(k, x, spring, 0.52, 0.52, 0.22, 0.012, stone)
  for (const s of both) k.box(x + s * 0.72, (base + flat + 0.3) / 2, 0.03, 0.2, flat + 0.3 - base, 0.16, stone)
  k.box(x, flat + 0.1, -0.05, 1.64, 0.42, 0.24, range)
  k.box(x, flat + 0.34, -0.04, 1.8, 0.08, 0.36, stone)
  // Brick sides of the deep porch.
  for (const s of both)
    k.box(x + s * 0.5, (step + spring) / 2, -door.depth / 2, 0.05, spring - step, door.depth, range)
  // Name board, not legible in the photograph.
  k.box(x, flat + 0.06, 0.09, 1.1, 0.24, 0.05, '#5b3324')
  panelledDoor(k, x, step, 1.04, spring - step, -0.58, oak, [
    [0.06, 0.42],
    [0.5, 0.94],
  ])
  panel(k, x, spring + 0.26, -0.6, 1.04, 0.52, 'glass:#22282b')
  k.box(x, step / 2 - 0.06, -0.05, 1.2, step + 0.12, 0.5, stone)
  for (const [l, r] of [
    [-w / 2, x - 0.82],
    [x + 0.82, w / 2],
  ])
    k.box((l + r) / 2, flat + 0.04, -0.06, r - l, 0.09, 0.32, stone)
  downpipe(k, -w / 2 + 0.2, base, 2.75, 0.1)
}

/** White wooden ventilator with louvres and a lead cap. */
function ventilator(k: Kit, y: number) {
  k.box(0, y + 0.02, 0, 0.8, 0.5, 0.8, lead)
  k.box(0, y + 0.32, 0, 0.86, 0.1, 0.86, white)
  k.box(0, y + 0.72, 0, 0.6, 0.74, 0.6, '#6c6f6e')
  for (const s of both) for (const t of both) k.box(s * 0.29, y + 0.72, t * 0.29, 0.13, 0.74, 0.13, white)
  for (let i = 0; i < 5; i++) k.box(0, y + 0.46 + i * 0.13, 0, 0.64, 0.03, 0.64, whiteShade)
  k.box(0, y + 1.12, 0, 0.84, 0.09, 0.84, white)
  k.cyl(0, y + 1.3, 0, 0.12, 0.6, 0.28, lead, 4, 0, Math.PI / 4)
  k.cyl(0, y + 1.52, 0, 0.05, 0.12, 0.18, lead, 8)
  k.ball(0, y + 1.65, 0, 0.06, 0.06, 0.06, lead)
}

const model: BuildingDetail = {
  id: 'w145168160',
  name: 'Unitarian Hall, Victoria Street',
  partOf: 'w145168172',
  view: [603, -126.4, 606, -120.5, 3],
  wall: churchBrick,
  roof: churchSlate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points,
      at = frameOf(p[2], p[3])
    const w = Math.hypot(p[3][0] - p[2][0], p[3][1] - p[2][1]),
      half = w / 2,
      deep = Math.hypot(p[1][0] - p[2][0], p[1][1] - p[2][1])
    const wall = (a: Vec2, b: Vec2, paint: Parameters<typeof elevation>[4]) => elevation(k, site, a, b, paint)
    const [l, r] = [at(-half, -porch), at(half, -porch)]
    wall(p[1], l, (wide, base) => side(k, wide, base, true))
    wall(r, p[0], (wide, base) => side(k, wide, base, false))
    wall(p[2], p[3], (wide, base, grade) => entrance(k, wide, base, grade))
    for (const [a, b] of [
      [l, p[2]],
      [p[3], r],
    ])
      wall(a, b, (wide, base) => {
        masonry(k, wide, base, flat, range)
        k.box(0, flat + 0.04, -0.06, wide, 0.09, 0.32, stone)
      })
    const up = (u: number, d: number, y: number): Point => {
      const [x, z] = at(u, -d)
      return [x, y, z]
    }
    const roofFlat = [
      up(-half, 0.05, flat - 0.12),
      up(half, 0.05, flat - 0.12),
      up(half, porch, flat - 0.06),
      up(-half, porch, flat - 0.06),
    ]
    slope(k, '#666a6a', roofFlat[0], roofFlat[1], roofFlat[2], roofFlat[3])
    // West gable with a row of four segment-headed lights over the flat roof.
    const rise = ridge - eaves,
      angle = Math.atan2(rise, half)
    const gable = (wide: number, front: boolean) => {
      k.tri([-half, eaves, 0], [half, eaves, 0], [0, ridge, 0], churchBrick)
      courses(k, wide, [0, 0], trim)
      const reach = Math.hypot(half, rise) + 0.3
      for (const s of both) {
        const put = (down: number, thick: number, out: number, tint: string) => {
          const u = reach / 2,
            d = down + thick / 2
          k.box(
            s * (u * Math.cos(angle) - d * Math.sin(angle)),
            ridge + 0.03 - u * Math.sin(angle) - d * Math.cos(angle),
            (out - 0.04) / 2,
            reach,
            thick,
            out + 0.04,
            tint,
            0,
            0,
            -s * angle
          )
        }
        put(0, 0.12, 0.26, white)
        put(0.12, 0.1, 0.1, white)
      }
      if (!front) return
      const o = { low: 4, high: 5.2, half: 1.62 }
      k.box(0, (o.low + o.high) / 2, 0.01, 2 * o.half + 0.16, o.high - o.low + 0.12, 0.1, white)
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.81
        panel(k, x, (o.low + o.high) / 2 - 0.02, 0.066, 0.7, o.high - o.low - 0.14, 'glass:#3a434a', 1, 0.85)
        k.box(x, o.low + 0.72, 0.07, 0.7, 0.05, 0.03, white)
      }
      k.box(0, o.low - 0.1, 0.04, 2 * o.half + 0.3, 0.09, 0.18, stone)
    }
    wall(l, r, (wide) => {
      masonry(k, wide, flat - 0.3, eaves, churchBrick)
      gable(wide, true)
    })
    wall(p[0], p[1], (wide, base) => {
      masonry(k, wide, base, eaves, churchBrick)
      gable(wide, false)
    })
    const over = 0.3,
      low = eaves + 0.04 - (over * rise) / half
    for (const s of both)
      slope(
        k,
        churchSlate,
        up(s * (half + over), porch - 0.24, low + 0.03),
        up(s * (half + over), deep + 0.2, low + 0.03),
        up(0, deep + 0.2, ridge + 0.05),
        up(0, porch - 0.24, ridge + 0.05)
      )
    const [a, b] = [up(0, porch - 0.2, ridge + 0.06), up(0, deep + 0.2, ridge + 0.06)]
    k.rod(...a, ...b, 0.07, 'slate:#9a9b9c', 8)
    const [x, , z] = up(0, 8.6, 0)
    k.at(x, 0, z, Math.atan2(p[2][1] - p[3][1], p[3][0] - p[2][0]), () => ventilator(k, ridge))
    return true
  },
}
export default model
