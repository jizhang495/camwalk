import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flags } from '../regional/castleEndGround'
import { kerbside } from '../regional/castleEndGround'
import {
  brownTile,
  darkSlates,
  dormer,
  entrance,
  gault,
  gutter,
  oldGault,
  plainHouse,
  red,
  sashes,
  slates,
  white,
} from '../regional/castleStreetHouses'
import { plane, side, type Item } from '../regional/catharineParts'
import { eavesBoard, lights, onFront, stack, type Opening, type Site } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 9 to 13 and 15 to 17 Castle Street, two houses under one mapped outline.
// Seen: nos 9 to 13 at night with the restaurant fascia, June 2016,
// https://www.geograph.org.uk/photo/5219944 , nos 15 to 17 from the front, April
// 2017, https://www.geograph.org.uk/photo/5340054 , and with white joinery and a
// teal door on 28 April 2024, https://www.geograph.org.uk/photo/7797440
// Measured: eaves and ridges in the Environment Agency 1 m survey of 11 December
// 2019. The place of the restaurant door, the south wall and all of the back are
// estimates.
const teal = '#3f6c74'

const shopLight = (at: number, w: number, low: number, top: number, parts: number, frame: string): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.08,
  paint: (k: Kit, o: Opening) => {
    lights(k, o, { frame, parts, transom: low + (top - low) * 0.52 })
    // Moulded frame proud of the brickwork.
    for (const s of [-1, 1])
      k.box(o.x + (s * (w + 0.12)) / 2, (low + top) / 2, 0.02, 0.14, top - low + 0.1, 0.08, frame)
    k.box(o.x, top + 0.1, 0.05, w + 0.36, 0.16, 0.16, frame)
    k.box(o.x, low - 0.07, 0.05, w + 0.32, 0.1, 0.18, frame)
  },
})

function restaurant(k: Kit, s: Site) {
  const y = s.grade(6, 0.5),
    w = s.width,
    cream = '#ddd3b4'
  const upper = [1.6, 3, 7.1, 9.9]
  plainHouse(
    k,
    s,
    [0, w],
    {
      deep: 7.2,
      eaves: y + 7.45,
      ridge: y + 9.25,
      bands: [[99, oldGault]],
      roof: slates,
      front: [
        shopLight(2.3, 2.5, y + 0.85, y + 2.45, 2, cream),
        entrance(4.5, 0.95, y + 2.35, '#3a2a22', { kind: 'glazed' }),
        shopLight(6.7, 2.6, y + 0.85, y + 2.45, 3, cream),
        shopLight(10, 2.1, y + 0.85, y + 2.45, 2, cream),
        ...upper.map((x) => sashes(x, 0.92, y + 3.75, y + 5.25, { head: 'painted' })),
        ...upper.map((x) => sashes(x, 0.86, y + 5.98, y + 6.98, { rows: 1 })),
      ],
      left: [
        sashes(3.6, 0.9, y + 3.75, y + 5.2, { head: 'arch' }),
        sashes(3.6, 0.8, y + 5.98, y + 6.95, { rows: 1 }),
      ],
      behind: [3, 8.5].map((x) => sashes(x, 0.9, y + 3.9, y + 5.2)),
    },
    () => {
      const at = 6,
        wide = 10.3
      k.box(at, y + 3.1, 0.07, wide, 0.66, 0.12, '#c4482c')
      k.box(at, y + 3.46, 0.1, wide + 0.1, 0.07, 0.2, '#8e3220')
      k.sign(at - 2.6, y + 3.1, 0.135, 3.7, 0.52, 'MAHARAJAH', '#c4482c', '#f3dfa6', 0, {
        height: 0.72,
        border: false,
      })
      k.sign(at + 2.35, y + 3.1, 0.135, 4.6, 0.4, 'TANDOORI RESTAURANT', '#c4482c', '#f3dfa6', 0, { height: 0.66, border: false }) // prettier-ignore
      for (const x of [1.5, 3.7, 6, 8.3, 10.5]) {
        k.rod(x, y + 3.5, 0.1, x, y + 3.66, 0.42, 0.012, '#26282a', 5)
        k.cyl(x, y + 3.6, 0.44, 0.03, 0.08, 0.12, '#26282a', 8)
      }
      k.cyl(4.9, y + 5.3, 0.07, 0.045, 0.045, 4, gutter, 7)
    }
  )
  stack(k, { x: 0.45, z: -3.6, long: 0.95, low: y + 8.2, top: y + 10.4, pots: 3, brick: oldGault })
  stack(k, { x: w - 0.35, z: -3.6, long: 0.95, low: y + 8.2, top: y + 10.4, pots: 2, brick: oldGault })
  // Low kitchens on St Peter's Street, within the mapped outline.
  const [, p1, p2, p3, p4] = s.ring,
    top = y + 3.6
  for (const [a, b] of [[p1, p2], [p2, p3], [p3, p4]]) // prettier-ignore
    side(k, s, a, b, { tops: top, bands: [[99, oldGault]] })
  side(k, s, p4, [0, -7.2], { tops: top, bands: [[99, oldGault]] })
  side(k, s, [p1[0], -7.2], p1, { tops: top, bands: [[99, oldGault]] })
  const lid = ([x, z]: Vec2) => [x, top - 0.04, z] as [number, number, number]
  plane(k, s, slates, top, lid([0, -7.2]), lid([p3[0], -7.2]), lid(p3), lid(p4))
  plane(k, s, slates, top, lid([p3[0], -7.2]), lid([p1[0], -7.2]), lid(p1), lid(p2))
}

function office(k: Kit, s: Site) {
  const y = s.grade(3.8, 0.5),
    w = s.width,
    eaves = y + 4.95,
    [knee, ridge] = [y + 7.35, y + 8.55],
    bands: [number, typeof gault][] = [[99, gault]]
  const [p0, p1, , , , , , , p8, p9, p10] = s.ring
  side(k, s, [0, 0], [w, 0], {
    tops: eaves,
    bands,
    items: [
      shopLight(1.12, 1.72, y + 0.85, y + 2.4, 2, white),
      shopLight(6.3, 1.72, y + 0.85, y + 2.4, 2, white),
      entrance(4.3, 0.86, y + 2.2, teal, { over: 0.02 }),
      sashes(1.5, 1, y + 3.25, y + 4.6, { lights: 2, rows: 1, head: 'arch' }),
      sashes(5.95, 1, y + 3.25, y + 4.6, { lights: 2, rows: 1, head: 'arch' }),
    ],
  })
  // Slates hang almost upright round the attic. The rear slope runs on into the wing.
  const A = -0.05
  plane(
    k,
    s,
    darkSlates,
    eaves,
    [A, eaves - 0.1, 0.2],
    [w, eaves - 0.1, 0.2],
    [w, knee, -0.95],
    [A, knee, -0.95]
  )
  plane(k, s, slates, knee, [A, knee, -0.95], [w, knee, -0.95], [w + 0.4, ridge, -2.7], [A, ridge, -2.7])
  plane(k, s, slates, ridge - 1.4, [w + 0.8, ridge - 1.1, -4.5], [A, ridge - 1.1, -4.5], [A, ridge, -2.7], [w + 0.4, ridge, -2.7]) // prettier-ignore
  eavesBoard(k, [0, 0], [w, 0], eaves, { trim: gutter, out: 0.22, drop: 0.05 })
  k.rod(0, ridge + 0.03, -2.7, w + 0.3, ridge + 0.03, -2.7, 0.09, '#7a7c7c', 6)
  for (const x of [1.6, 5.95]) dormer(k, x, { y: y + 6.15, w: 0.95, h: 0.95, set: 0.3, deep: 1.1, bars: 1, cheek: '#8d9296' }) // prettier-ignore
  // North gable in red brick, a little proud of the roof.
  side(k, s, p8, p9, {
    tops: [[0, eaves + 0.15], [0.98, knee + 0.2], [2.7, ridge + 0.22], [4.44, ridge - 0.85]], // prettier-ignore
    bands: [[99, red]],
  })
  k.at(p8[0] - 0.12, 0, p8[1], 0, () => k.box(0, (eaves + y) / 2, -0.02, 0.24, eaves - y + 0.4, 0.06, red.tint))
  // Wing towards the yard.
  const low = y + 5.5,
    high = y + 8.2,
    end: Vec2 = [(p10[0] + p0[0]) / 2, (p10[1] + p0[1]) / 2],
    from: [number, number, number] = [4.3, high, -3.2],
    to: [number, number, number] = [end[0], high, end[1]],
    span = Math.hypot(p10[0] - p0[0], p10[1] - p0[1])
  side(k, s, p9, p10, { tops: low, bands, items: [2.2, 5.6].map((x) => sashes(x, 0.9, y + 3.5, y + 4.9)) })
  side(k, s, p10, p0, { tops: [[0, low], [span / 2, high], [span, low]], bands }) // prettier-ignore
  side(k, s, p0, p1, { tops: low, bands })
  side(k, s, p1, [p1[0], -4.5], { tops: low, bands })
  plane(k, s, slates, low, [p9[0] + 0.15, low - 0.1, p9[1]], [p10[0] + 0.15, low - 0.1, p10[1]], to, from)
  plane(k, s, slates, low, [p0[0] - 0.15, low - 0.1, p0[1]], [p1[0] - 0.15, low - 0.1, -4.4], from, to)
  stack(k, { x: 0.55, z: -2.7, wide: 0.5, long: 0.8, low: y + 8, top: y + 10, pots: 1, brick: oldGault })
  // Rendered stack on the north gable.
  k.box(w - 0.1, y + 9.1, -2.6, 0.62, 2.9, 1.0, '#8f9291')
  k.box(w - 0.1, y + 10.58, -2.6, 0.74, 0.1, 1.12, '#7d807f')
  for (const z of [-2.85, -2.35]) k.cyl(w - 0.1, y + 10.86, z, 0.1, 0.12, 0.5, '#a5553c', 8)
}

export default {
  id: 'w127764653',
  name: '9 to 17 Castle Street',
  aliases: ['Maharajah'],
  view: [-231.6, -826.2, -240, -822.4, 3.4],
  roof: brownTile.tint,
  mass: (k, b) => {
    if (b.points.length !== 11) return false
    onFront(k, b, 6, (s) => restaurant(k, s))
    onFront(k, b, 7, (s) => office(k, s))
    if (k.scope === 'district')
      kerbside(k, [b.points[6], b.points[7], b.points[8]], ['w148815865', 'w1426200051'], flags, 7)
    return true
  },
} satisfies BuildingDetail
