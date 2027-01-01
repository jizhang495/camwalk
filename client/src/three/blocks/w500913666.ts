import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { axes, eastId, mainId, ways } from '../regional/quaysidePlan'
import {
  downpipe,
  glassFront,
  hippedDormer,
  lead,
  leadDark,
  leaf,
  paveWay,
  pierced,
  red,
  tile,
  troughWindow,
  type Hole,
} from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { ryuki, tripots } from '../regional/quayRestaurants'
import type { BuildingDetail } from './types'

// East side of the Quayside plaza: seven bays over an open way to Richmond
// Terrace, with the date and the arms of Magdalene College in the middle.
// https://www.geograph.org.uk/photo/5621146 (30 June 2017)
// https://www.geograph.org.uk/photo/4344641 (10 January 2015)
// https://www.geograph.org.uk/photo/3109070 (26 August 2012)
// Eaves and ridge follow the 2022 lidar surface. The side towards Thompson's
// Lane has not been photographed: its windows are estimates.
const eaves = 11,
  rise = 0.765,
  back = 15.9
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
const stone = 'portland:#efe3c9',
  sandy = 'portland:#d8c8a6'
const { l, r, clear } = ways[eastId],
  mid = (l + r) / 2
const sides = [-1, 1]

/** Two white lions hold a quartered shield over a green mount. */
function arms(k: Kit, x: number, y: number) {
  k.at(x, y, 0.05, 0, () => {
    k.box(0, 0.02, 0.02, 0.34, 0.4, 0.05, '#c8382f')
    k.box(-0.085, 0.12, 0.03, 0.17, 0.2, 0.05, '#274a8c')
    k.box(0.085, -0.08, 0.03, 0.17, 0.2, 0.05, '#274a8c')
    k.box(0, 0.02, 0.036, 0.03, 0.4, 0.05, '#d9b45a')
    k.box(0, -0.22, 0.02, 0.2, 0.1, 0.05, '#c8382f', 0, 0, Math.PI / 4)
    k.ball(0, 0.35, 0.03, 0.11, 0.1, 0.05, '#c9ccd0')
    k.ball(0, 0.47, 0.03, 0.08, 0.05, 0.04, '#d9b45a')
    for (const s of sides) {
      // Mantling, then the supporters in outline.
      for (const [u, v, a] of [
        [0.2, 0.36, 0.5],
        [0.32, 0.27, 1.1],
        [0.38, 0.38, -0.4],
      ])
        k.box(s * u, v, 0.02, 0.17, 0.05, 0.035, '#b8322c', 0, 0, s * a)
      k.ball(s * 0.43, -0.02, 0.03, 0.12, 0.2, 0.05, '#f1efe8')
      k.ball(s * 0.38, 0.2, 0.04, 0.085, 0.085, 0.05, '#f1efe8')
      k.box(s * 0.28, 0.08, 0.04, 0.2, 0.05, 0.04, '#f1efe8', 0, 0, s * 0.4)
      k.box(s * 0.27, -0.09, 0.04, 0.2, 0.05, 0.04, '#f1efe8', 0, 0, s * -0.3)
      k.box(s * 0.47, -0.22, 0.03, 0.09, 0.24, 0.05, '#f1efe8')
      k.rod(s * 0.54, -0.18, 0.03, s * 0.63, 0.16, 0.03, 0.02, '#f1efe8', 6)
      k.ball(s * 0.63, 0.19, 0.03, 0.04, 0.05, 0.03, '#f1efe8')
    }
    k.box(0, -0.37, 0.03, 1.15, 0.07, 0.06, '#3f6b3a')
    k.box(0, -0.45, 0.035, 0.95, 0.08, 0.04, '#e8dcb4')
  })
}

function front(k: Kit, w: number, base: number) {
  const low = 3.7
  const xs = [0.98, 3.2, 5.42, 11.08, 13.3, 15.5]
  const shops: Hole[] = [
    { x: 3.2, sill: 0.02, w: 5.5, h: 3.25 },
    { x: 13.25, sill: -0.12, w: 5.4, h: 3.36 },
  ]

  // The way through is open to the ground, so the wall below it is in two pieces.
  pierced(k, rect(0, base, l, low), [shops[0]], red, 0.34)
  pierced(k, rect(r, base, w, low), [shops[1]], red, 0.34)
  plate(k, rect(l, clear, r, low), [], red)
  glassFront(k, { l: 0.45, r: 5.95, top: 3.27, foot: 0.02, bays: 5, door: 4, clear: true })
  glassFront(k, { l: 10.55, r: 15.95, top: 3.24, foot: -0.12, bays: 5, door: 2, clear: true })
  ryuki(k)
  tripots(k)
  const holes = [...xs, mid].flatMap((x): Hole[] =>
    [4.05, 7.45].map((sill) => ({ x, sill, w: x === mid ? 2.2 : 1.35, h: 2.5 }))
  )
  pierced(k, rect(0, low, w, eaves), holes, red)
  for (const o of holes) troughWindow(k, o, o.w > 2 ? 4 : 2)
  // Pale stone fills the middle bay between its windows.
  for (const [bottom, top] of [
    [clear, 4.62],
    [6.6, 8.02],
  ])
    k.box(mid, (bottom + top) / 2, 0, r - l - 0.1, top - bottom, 0.12, stone)
  const letters = {
    border: false,
    weight: 500,
    tracking: 0.06,
    pixelsPerMetre: 300,
  }
  k.sign(mid, 7.5, 0.066, 2.1, 0.5, 'QUAYSIDE', 'transparent', '#a8433a', 0, { ...letters, height: 0.62 })
  k.sign(mid, 6.98, 0.066, 1.2, 0.42, '1989', 'transparent', '#a8433a', 0, { ...letters, height: 0.66 })
  arms(k, mid, 3.82)
  // Pipes frame the middle bay, with a pair of globe lamps beside each.
  for (const s of sides) {
    const x = mid + s * (mid - l + 0.42)
    downpipe(k, x, base, eaves - 0.1, lead, 0.1)
    k.box(x, 0.2, 0.03, 0.78, 0.95, 0.1, sandy)
    for (const t of [0.24, 0.56]) {
      k.rod(x + s * 0.02, 3.72, 0.1, x + s * t, 3.72, 0.24, 0.02, 'enamel:#4b5358', 6)
      k.ball(x + s * t, 3.62, 0.26, 0.15, 0.13, 0.15, 'enamel:#6b7479')
      k.ball(x + s * t, 3.56, 0.26, 0.13, 0.1, 0.13, '#f3ecd8')
    }
  }
  downpipe(k, 0.12, base, eaves - 0.1, lead, 0.1)
  downpipe(k, w - 0.12, base, eaves - 0.1, lead, 0.1)
  for (const x of [0.22, 6.2, 10.25, w - 0.25]) k.box(x, 0.1, 0.02, 0.45, 0.66, 0.08, sandy)
  k.box(w / 2, eaves - 0.12, 0.16, w, 0.24, 0.36, leadDark)
}

const model: BuildingDetail = {
  id: eastId,
  name: 'Quayside, East Front',
  aliases: ['Tripots', 'VarsiTea', '3–5 Quayside', 'Ryuki', '6–8 Quayside'],
  partOf: mainId,
  view: [-21, -676.3, -5.9, -672.4, 6.4],
  wall: red,
  roof: tile,
  eaves,
  mass(k, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.5
    if (p.length !== 5) return false
    const F = axes(p[3], p[4]),
      w = F.w,
      [s0, d0] = F.local(p[0]),
      [s1, d1] = F.local(p[1]),
      [s2, d2] = F.local(p[2])
    const slope = (d: number) => back - (d - 7.4) * rise
    along(k, p[3], p[4], () => {
      front(k, w, base)
      const o = -0.34,
        deep = (back - eaves) / rise
      // The roof runs on into the south wing and meets it in a valley.
      pitch(
        k,
        [
          at(0, eaves + o * rise, o),
          at(w + o, eaves + o * rise, o),
          at(w + deep, back, deep),
          at(-0.35, back, deep),
        ],
        tile
      )
      pitch(
        k,
        [
          at(-0.38, back, 7.4),
          at(w + deep, back, 7.4),
          at(w + (slope(d0) - eaves) / rise, slope(d0), d0),
          at(s2, slope(d2 + 0.2), d2 + 0.2),
        ],
        'slate:#a48b78'
      )
      k.box((w + deep) / 2 - 0.2, back + 0.1, -(deep + 7.4) / 2, w + deep, 0.24, 7.6 - deep, lead)
      k.box((w + deep) / 2 - 0.2, back + 0.24, -(deep + 7.4) / 2, w + deep, 0.05, 7.8 - deep, leadDark)
      for (const x of [3.35, mid, 13.1]) hippedDormer(k, x, 11.75, -1.1, 1.55, 1.5, 3.2, { rise: 0.7 })
      // Paving, walls, ceiling and lamps of the way through.
      paveWay(k, l, r, 12.05, 'flags:#c9c3b7', 0.6)
      for (const [x, from, to] of [
        [l, 0, d1],
        [r, 0, d1],
      ])
        along(k, x === l ? [x, -from] : [x, -to], x === l ? [x, -to] : [x, -from], (run) =>
          plate(k, rect(0, base, run, clear), [], 'brick:#d8b8ab')
        )
      k.tri(at(l, clear - 0.01, 0), at(l, clear - 0.01, d1), at(r, clear - 0.01, d1), 'plaster:#d8d3c6')
      k.tri(at(l, clear - 0.01, 0), at(r, clear - 0.01, d1), at(r, clear - 0.01, 0), 'plaster:#d8d3c6')
      for (const d of [2, 5, 8, 11]) {
        k.box(mid, clear - 0.05, -d, r - l, 0.1, 0.12, 'enamel:#7c8488')
        k.cyl(mid, clear - 0.02, -d + 1.2, 0.12, 0.12, 0.04, '!#ffeccb', 10)
      }
    })
    // Towards Thompson's Lane, on both sides of the way out.
    const plainWindow = (x: number, sill: number) => {
      k.box(x, sill + 0.68, 0.01, 1.22, 1.48, 0.06, 'enamel:#3c454c')
      for (const s of sides) leaf(k, x + s * 0.275, sill + 0.68, 0.035, 0.53, 1.36, 1, 2)
      k.box(x, sill - 0.09, 0.05, 1.3, 0.08, 0.14, sandy)
    }
    along(k, p[0], p[1], (run) => {
      const cut = s0 - r
      plate(k, rect(0, base, cut, clear), [], red)
      plate(k, rect(0, clear, run, slope(d0)), [], red)
      for (const x of [2, 5.2]) for (const y of [1.2, 4.4, 7.6]) plainWindow(x, y)
      k.box(run / 2, slope(d0) - 0.05, 0.12, run, 0.16, 0.3, leadDark)
      k.box((cut + run) / 2, clear + 0.09, 0.02, run - cut + 0.2, 0.18, 0.08, sandy)
    })
    along(k, p[1], p[2], (run) => {
      const cut = s1 - l
      plate(k, rect(cut, base, run, clear), [], red)
      plate(
        k,
        [
          [0, clear],
          [run, clear],
          [run, slope(d2)],
          [0, slope(d1)],
        ],
        [],
        red
      )
      for (const x of [3.2, 6.6]) for (const y of [1.2, 4.4, 7.6]) plainWindow(x, y)
      k.box(cut / 2, clear + 0.09, 0.02, cut + 0.2, 0.18, 0.08, sandy)
    })
    // Gable against the stone range on the north side.
    along(k, p[2], p[3], (run) =>
      plate(
        k,
        [
          [0, base],
          [run, base],
          [run, eaves],
          [run - (back - eaves) / rise, back],
          [run - 7.4, back],
          [0, slope(d2)],
        ],
        [],
        red
      )
    )
    return true
  },
}
export default model
