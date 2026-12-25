import type { Vec2 } from '../../geo'
import { rigid } from '../kit'
import { walkHeight } from '../walkHeight'
import { cycleStore } from '../regional/davyPlan'
import { coat, shaded, sheet } from '../regional/homeFinish'
import { pave } from '../regional/placeParts'
import { facing, frameOn, onPlan, rake, slope, wall, type Bed, type Plane } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// Two one-bedroom flats behind 30 Davy Road. The committee report of 5 October
// 2016 (16/1067/FUL, block 2) gives brick walls, the eaves at 4.8 m, the ridge at
// 7 m, no windows to the west, and a store for bins and bicycles with a planted
// roof. For the pair it also describes small panels of brick with projecting
// headers, timber doors and louvres, and metal round the windows.
// https://democracy.cambridge.gov.uk/documents/s36067/Report%20161067FUL%20-%2030%20Davy%20Road.pdf
// The south gable, the east wall, the roof and the store follow the undated aerial
// that the council published on 16 December 2025.
// https://cambridge.gov.uk/news/2025/12/16/share-your-views-on-the-redevelopment-of-davy-road
// Each opening is a few pixels wide there, so sizes and details are estimates.
// The north wall is not seen and stays blank. The survey of 2019 shows only the
// hedge that stood here before.
const sw: Vec2 = [1781.6, 1139.1],
  se: Vec2 = [1788.1, 1140.6]
const wide = 6.67,
  deep = 9.7,
  mid = wide / 2
const eaves = 4.8,
  ridge = 7,
  pitch = (ridge - eaves) / mid
const west: Plane = [pitch, 0, eaves],
  east: Plane = [-pitch, 0, eaves + pitch * wide]
const brick = coat('brick:#ab7560'),
  header = coat('brick:#9c6551').tint,
  slate = 'slate:#7f8b9a',
  metal = '#5c6166',
  timber = '#8d6a48',
  white = '#e9eae6'
type Light = { x: number; w: number; low: number; top: number; panes: number; frame: string }
const south: Light[] = [
  { x: 2.25, w: 2.3, low: 0.04, top: 2.12, panes: 4, frame: white },
  { x: 1.6, w: 0.75, low: 3.2, top: 4.7, panes: 1, frame: metal },
]
const front: Light[] = [
  { x: 3, w: 1.75, low: 0.04, top: 2.16, panes: 2, frame: white },
  { x: 7.9, w: 1.5, low: 0.85, top: 2.16, panes: 2, frame: white },
  { x: 2.5, w: 1.6, low: 3.95, top: 4.52, panes: 2, frame: metal },
  { x: 7.7, w: 1, low: 3.95, top: 4.52, panes: 2, frame: metal },
]
const porch = { x: 5.7, w: 1.15, low: 0.02, top: 2.14, deep: 0.75 }

function light({ k }: Bed, { x, w, low, top, panes, frame }: Light) {
  const h = top - low,
    y = low + h / 2
  // Metal lining, a little proud of the brick.
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.02), y, -0.03, 0.04, h, 0.13, metal)
    k.box(x + s * (w / 2 - 0.065), y, -0.075, 0.06, h - 0.08, 0.05, frame)
    k.box(x, y + s * (h / 2 - 0.02), -0.03, w, 0.04, 0.13, metal)
    k.box(x, y + s * (h / 2 - 0.065), -0.075, w - 0.08, 0.06, 0.05, frame)
  }
  sheet(k, x - w / 2, x + w / 2, low, top, -0.09, low < 1 ? 'glass:#5a6970' : 'glass:#3c4852')
  for (let i = 1; i < panes; i++) k.box(x + (i / panes - 0.5) * w, y, -0.075, 0.09, h - 0.08, 0.05, frame)
}
/** Flemish bond with every header pulled forward. */
function headers({ k }: Bed, x: number, low: number, w: number, h: number) {
  const step = 0.3375,
    course = 0.075
  for (let row = 0; row * course < h; row++)
    for (let at = (row % 2) * (step / 2); at < w; at += step)
      k.box(x + at, low + (row + 0.5) * course, 0.012, 0.102, 0.062, 0.05, header)
}

function house(bed: Bed) {
  const { k } = bed
  wall(bed, [0, 0], [wide, 0], {
    brick,
    under: [west, east],
    openings: [...south.map((o) => ({ ...o, deep: 0.09 })), porch],
    detail() {
      for (const o of south) light(bed, o)
      headers(bed, 3.4, 2.75, 1.3, 1.65)
      // Boarded door and louvre at the back of the porch.
      const { x, w, top } = porch,
        z = -porch.deep + 0.03
      k.box(x, top / 2, z, w, top, 0.05, timber)
      for (let i = 1; i < 8; i++)
        k.box(x - w / 2 + (i * w) / 8, top / 2, z + 0.027, 0.012, top, 0.006, '#5d4630')
      for (let i = 0; i < 9; i++) k.box(x + 0.37, 0.22 + i * 0.2, z + 0.045, 0.26, 0.03, 0.05, '#a37e58', 0.5)
      k.box(x - 0.42, 1.03, z + 0.06, 0.03, 0.2, 0.04, 'metal:#b2b5b4')
      k.box(x, 0, -porch.deep / 2, w, 0.05, porch.deep, 'stone:#a9a499')
    },
  })
  wall(bed, [wide, 0], [wide, deep], {
    brick,
    under: eaves,
    phase: wide,
    openings: front.map((o) => ({ ...o, deep: 0.09 })),
    detail() {
      for (const o of front) light(bed, o)
      headers(bed, 4.75, 0.95, 1.4, 1.2)
    },
  })
  wall(bed, [wide, deep], [0, deep], { brick: shaded(brick, 0.97), under: [east, west], phase: 3 })
  wall(bed, [0, deep], [0, 0], { brick, under: eaves, phase: 5 })

  const out = 0.16,
    end = 0.05
  slope(
    bed,
    [
      [-out, -end],
      [mid, -end],
      [mid, deep + end],
      [-out, deep + end],
    ],
    west,
    slate,
    0.03
  )
  slope(
    bed,
    [
      [mid, -end],
      [wide + out, -end],
      [wide + out, deep + end],
      [mid, deep + end],
    ],
    east,
    slate,
    0.03
  )
  k.rod(mid, ridge + 0.04, end, mid, ridge + 0.04, -deep - end, 0.07, '#6b7684', 7)
  for (const [p, q] of [
    [
      [wide + out, -end],
      [wide + out, deep + end],
    ],
    [
      [-out, deep + end],
      [-out, -end],
    ],
  ] as [Vec2, Vec2][])
    facing(bed, p, q, (w) => {
      const y = eaves - pitch * out
      k.box(w / 2, y - 0.06, -out / 2, w, 0.12, out + 0.02, '#4c5257')
      k.rod(0, y - 0.03, 0.05, w, y - 0.03, 0.05, 0.055, '#3b4146', 8)
      k.cyl(w - 0.35, (y - 0.1) / 2, -out + 0.06, 0.034, 0.034, y - 0.1, '#3b4146', 7)
    })
  for (const [p, q] of [
    [
      [-out, -end],
      [wide + out, -end],
    ],
    [
      [wide + out, deep + end],
      [-out, deep + end],
    ],
  ] as [Vec2, Vec2][])
    facing(bed, p, q, (w) => {
      const y = eaves - pitch * out + 0.02
      rake(k, [0, y], [w / 2, ridge + 0.02], 0.12, -0.03, 0.02, '#59616a')
      rake(k, [w / 2, ridge + 0.02], [w, y], 0.12, -0.03, 0.02, '#59616a')
    })
  // Roof light low on the slope towards the lane, as in the aerial.
  const u = 5.75,
    tilt = Math.atan(pitch)
  k.at(u, eaves + pitch * (wide - u) + 0.05, -6.05, 0, () => {
    k.box(0, 0, 0, 0.98, 0.09, 0.82, '#4a5056', 0, 0, -tilt)
    k.box(0.03, 0.045, 0, 0.84, 0.02, 0.68, 'glass:#8fa3b4', 0, 0, -tilt)
  })
}

export default {
  id: 'w1125251976',
  name: '30A Davy Road',
  view: [1786.9, 1151.6, 1785.4, 1139.98, 2.6],
  wall: '#ab7560',
  roof: '#7f8b9a',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const frame = frameOn(sw, se)
    onPlan(k, site, frame, eaves, house)
    if (k.scope === 'building') return true
    const at = (u: number, v: number): Vec2 => [
      frame.x + u * frame.dx + v * frame.dz,
      frame.z + u * frame.dz - v * frame.dx,
    ]
    pave(k, [at(0.3, -0.06), at(6.4, -0.06), at(6.4, -1.7), at(0.3, -2.6)], 0.02, 'pavement:#c4b9a9')
    // Boarded store with louvred doors below a flat planted roof.
    const { from: a, to: b, deep: d, high } = cycleStore
    const line = frameOn(a, b),
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    // The store lies to the south of its front line.
    rigid(k, walkHeight(...a), () =>
      k.at(line.x, 0, line.z, Math.atan2(-line.dz, line.dx), () => {
        k.box(w / 2, high / 2 - 0.1, d / 2, w - 0.12, high + 0.05, d - 0.12, '#6f5237')
        for (let i = 0; i <= Math.round(w / 0.14); i++) {
          const x = 0.03 + (i * (w - 0.06)) / Math.round(w / 0.14)
          for (const z of [0.045, d - 0.045])
            k.box(x, high / 2, z, 0.115, high - 0.12, 0.03, i % 3 ? '#a77f58' : '#9a7450')
        }
        for (let i = 0; i <= Math.round(d / 0.14); i++) {
          const z = 0.06 + (i * (d - 0.12)) / Math.round(d / 0.14)
          for (const x of [0.045, w - 0.045])
            k.box(x, high / 2, z, 0.03, high - 0.12, 0.115, i % 3 ? '#a77f58' : '#9a7450')
        }
        k.box(w / 2, high + 0.02, d / 2, w + 0.16, 0.2, d + 0.16, '#454b50')
        k.box(w / 2, high + 0.125, d / 2, w + 0.02, 0.02, d + 0.02, 'matte:#6c7a78')
        for (const x of [w * 0.28, w * 0.72]) {
          k.box(x, 1.05, 0.02, 1.02, 2.05, 0.03, '#5d4630')
          for (let i = 0; i < 15; i++) k.box(x, 0.16 + i * 0.128, 0, 0.94, 0.03, 0.06, '#b58c63', 0.5)
          k.box(x + 0.4, 1.05, -0.035, 0.03, 0.16, 0.03, 'metal:#b2b5b4')
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
