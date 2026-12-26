import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import { door, lights, onEdge, onFront, sill, type Bands, type Site } from '../regional/gwydirParts'
import { deck } from '../regional/hillsVillas'
import { coat, dim } from '../regional/homeFinish'
import { at, P, saddle, slates, vergeLine } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import { nursery as plan, nurseryId } from '../regional/youngCampusPlan'
import type { BuildingDetail } from './types'

// Brunswick Nursery on Young Street, a former school of one tall storey beside the Ragged School:
// a hall with its gable to the street, a flat extension to the yard and a low arm at the back.
// The shape and all heights are measured in the height survey of the Environment Agency of 2019.
// No dated picture shows its walls, so brick, windows and doors are estimates after its
// neighbour of the same use: https://www.geograph.org.uk/photo/5995654 shows only the gault
// garden wall on Young Street (Hugh Venables, 12 May 2018).
const brick = coat('gault:#c0ae83'),
  slate = coat('slate:#565a63')
const bands: Bands = [[99, brick]]
const white = '#ecebe4',
  gutter = '#26282a',
  stone = '#cfc5a9'
const window = (mid: number, w: number, low: number, top: number, parts = 3, arch?: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.13,
  arch,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts, transom: top - low > 1.6 ? low + (top - low) * 0.66 : undefined })
    sill(k, { ...o, low: low + 0.012 }, stone)
  },
})
const entry = (mid: number, w: number, top: number, tint: string): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep: 0.14,
  paint: (k, o) => {
    door(k, { ...o, low: o.low + 0.012 }, { paint: tint, frame: white, kind: 'glazed', over: 0.3 })
    k.box(o.x, top + 0.1, 0.012, w + 0.3, 0.2, 0.04, stone)
  },
})
const west = 4.1,
  peak = 6.15,
  bend = 3.4,
  east = 2.85,
  flatTop = 3.3,
  armLow = 2.7,
  armTop = 4,
  annexe = 2.35

function walls(k: Kit, s: Site) {
  const { hall, flat, arm } = plan,
    [l, r] = hall.u,
    v = hall.v[1]
  const gable: Vec2[] = [
    [0, west],
    [hall.ridge - l, peak],
    [hall.flat - l, bend],
    [r - l, east],
  ]
  side(
    k,
    s,
    P([l, 0]),
    P([r, 0]),
    { tops: gable, bands, items: [window(3.05, 2.4, 1.1, 3.9, 4, 0.2), window(6.4, 1.3, 1.1, 2.6)] },
    () => {
      vergeLine(k, gable, white)
      k.box(3.05, 4.95, 0.012, 0.5, 0.5, 0.03, stone)
      k.box(3.05, 4.95, 0.03, 0.34, 0.34, 0.02, dim(stone, 0.8))
    }
  )
  side(k, s, P([l, arm.v[1]]), P([l, v]), {
    tops: [
      [0, annexe],
      [arm.v[1] - v, 2.95],
    ],
    bands,
  })
  side(
    k,
    s,
    P([l, v]),
    P([l, 0]),
    { tops: west, bands, items: [2.2, 5.8, 9.4, 13, 16.6, 20.2].map((x) => window(x, 1.5, 1.25, 3.3)) },
    (w) => {
      for (const x of [0.2, w / 2, w - 0.2]) downpipe(k, x, s.grade(l - 0.1, x - v), west - 0.15)
      for (const x of [4, 7.6, 14.8, 18.4]) k.box(x, 1.2, 0.1, 0.36, 2.4, 0.2, '#b6a47b')
    }
  )
  const back = gable.map(([x, y]): Vec2 => [r - l - x, y]).reverse()
  onEdge(k, P([r, v]), P([l, v]), () => {
    const line = back
    k.tri([0, 2.4, 0], [line[3][0], 2.4, 0], [line[2][0], line[2][1], 0], 'gault:#b7a57b')
    k.tri([0, 2.4, 0], [line[2][0], line[2][1], 0], [line[1][0], line[1][1], 0], 'gault:#b7a57b')
    k.tri([0, 2.4, 0], [line[1][0], line[1][1], 0], [line[0][0], line[0][1], 0], 'gault:#b7a57b')
    k.tri([line[3][0], 2.4, 0], [line[3][0], line[3][1], 0], [line[2][0], line[2][1], 0], 'gault:#b7a57b')
    vergeLine(k, back, white)
  })
  side(k, s, P([r, 0]), P([r, flat.v[0]]), {
    tops: east,
    bands,
    items: [entry(1.6, 1, 2.45, '#2f6b63'), window(4.4, 1.8, 1, 2.35)],
  })
  side(k, s, P([r, flat.v[0]]), P([flat.u, flat.v[0]]), {
    tops: flatTop,
    bands,
    items: [entry(1.6, 1.1, 2.45, '#2f6b63')],
  })
  side(k, s, P([flat.u, flat.v[0]]), P([flat.u, flat.v[1]]), {
    tops: flatTop,
    bands,
    items: [
      window(1.8, 2, 0.75, 2.5, 3),
      entry(4, 1, 2.45, '#2f6b63'),
      window(6.4, 2.2, 0.75, 2.5, 3),
      window(9.6, 2.2, 0.75, 2.5, 3),
    ],
  })
  side(k, s, P([flat.u, arm.v[0]]), P([arm.to, arm.v[0]]), {
    tops: armLow,
    bands,
    items: [window(1.6, 1.5, 0.9, 2.3), entry(3.5, 0.95, 2.4, '#2f6b63'), window(5.3, 1.3, 0.9, 2.3)],
  })
  const end: Vec2[] = [
    [0, armLow],
    [arm.ridge - arm.v[0], armTop],
    [arm.v[1] - arm.v[0], armLow],
  ]
  side(
    k,
    s,
    P([arm.to, arm.v[0]]),
    P([arm.to, arm.v[1]]),
    { tops: end, bands, items: [window(2.35, 1.4, 0.95, 2.3)] },
    () => vergeLine(k, end, white)
  )
  side(k, s, P([arm.to, arm.v[1]]), P([r, arm.v[1]]), {
    tops: armLow,
    bands,
    items: [2, 5, 8].map((x) => window(x, 1.2, 1.2, 2.2, 2)),
  })
  side(k, s, P([r, arm.v[1]]), P([l, arm.v[1]]), {
    tops: annexe,
    bands,
    items: [2.2, 5.6].map((x) => window(x, 1.1, 1.1, 2)),
  })
}

function roofs(k: Kit, s: Site) {
  const { hall, flat, arm } = plan,
    [l, r] = hall.u,
    [f, b] = [hall.v[0] - 0.08, hall.v[1] + 0.08]
  const down = (peak - west) / (hall.ridge - l)
  slates(
    k,
    s,
    slate,
    west,
    at([l - 0.22, f], west - 0.22 * down),
    at([l - 0.22, b], west - 0.22 * down),
    at([hall.ridge, b], peak),
    at([hall.ridge, f], peak)
  )
  slates(
    k,
    s,
    slate,
    bend,
    at([hall.flat, f], bend),
    at([hall.flat, b], bend),
    at([hall.ridge, b], peak),
    at([hall.ridge, f], peak)
  )
  const fall = (bend - east) / (r - hall.flat)
  plane(
    k,
    s,
    coat('zinc:#8d9296'),
    east,
    at([r + 0.12, f], east - 0.12 * fall),
    at([r + 0.12, b], east - 0.12 * fall),
    at([hall.flat, b], bend),
    at([hall.flat, f], bend)
  )
  k.rod(l - 0.27, west - 0.22 * down - 0.03, -f, l - 0.27, west - 0.22 * down - 0.03, -b, 0.06, gutter, 6)
  k.box(r + 0.1, east - 0.08, -(f + flat.v[0]) / 2, 0.12, 0.14, flat.v[0] - f, gutter)
  crestTiles(k, at([hall.ridge, f], peak), at([hall.ridge, b], peak))
  // Rooflights on the long slope, and a turret for air on the ridge.
  const lean = (peak - bend) / (hall.flat - hall.ridge)
  for (const v of [4.5, 9, 13.5, 18])
    k.box(
      5.3,
      peak - (5.3 - hall.ridge) * lean + 0.06,
      -v,
      1.2,
      0.08,
      0.9,
      'glass:#7d8c99',
      0,
      0,
      -Math.atan(lean)
    )
  // The flat part with its white edge.
  const [w0, w1] = flat.v
  deck(
    k,
    [
      [r - 0.05, -w0 + 0.12],
      [flat.u + 0.12, -w0 + 0.12],
      [flat.u + 0.12, -w1],
      [r - 0.05, -w1],
    ],
    flatTop + 0.1,
    '#74777a'
  )
  k.box((r + flat.u) / 2 + 0.04, flatTop, -w0 + 0.07, flat.u - r + 0.16, 0.22, 0.12, white)
  k.box(flat.u + 0.07, flatTop, -(w0 + w1) / 2, 0.12, 0.22, w1 - w0, white)
  k.box(r - 0.03, (east + flatTop) / 2, -(w0 + w1) / 2, 0.05, flatTop - east + 0.3, w1 - w0, '#8d9296')
  k.box(flat.u - 1.7, flatTop + 0.22, -(w0 + 4), 1.2, 0.25, 1.2, 'glass:#93a5b0')
  k.box(flat.u - 1.7, flatTop + 0.22, -(w0 + 8), 1.2, 0.25, 1.2, 'glass:#93a5b0')
  saddle(k, s, {
    u: [r - 0.3, arm.to],
    v: arm.v,
    eaves: armLow,
    ridge: armTop,
    mid: arm.ridge,
    paint: slate,
    trim: white,
    gutter,
    crest: true,
    ends: [0, 0.1],
    out: 0.18,
  })
  // End of the arm above the lean-to.
  onEdge(k, P([r - 0.29, arm.v[1]]), P([r - 0.29, hall.v[1]]), (w) => {
    const y = armTop - ((hall.v[1] - arm.ridge) * (armTop - armLow)) / (arm.v[1] - arm.ridge)
    k.tri([0, annexe - 0.1, 0], [w, 2.85, 0], [w, y, 0], 'gault:#b7a57b')
    k.tri([0, annexe - 0.1, 0], [w, y, 0], [0, armLow, 0], 'gault:#b7a57b')
  })
  // Lean-to behind the hall.
  slates(
    k,
    s,
    slate,
    annexe,
    at([l - 0.08, arm.v[1] + 0.15], annexe - 0.06),
    at([r - 0.3, arm.v[1] + 0.15], annexe - 0.06),
    at([r - 0.3, hall.v[1]], 2.95),
    at([l - 0.08, hall.v[1]], 2.95)
  )
}

export default {
  id: nurseryId,
  name: 'Brunswick Nursery, Young Street',
  view: [1436.4, -306.4, 1432, -312.4, 3.5],
  mass: (k, b) => {
    onFront(k, b, 0, (s) => {
      walls(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail
