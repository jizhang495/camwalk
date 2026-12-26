import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { onLine, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { door, eavesBoard, lights, pipe, sash, sill, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { funeralRing } from '../regional/yorkMarksPlan'
import type { BuildingDetail } from './types'

// 26 Abbey Walk, a funeral director's yard since before 1913: a plain range of two storeys along
// the street, joined to number 28, with a roofed yard and a low range behind it.
//
// Measured: the flat roof of the street range at 6.1 m, the yard roof at 3.3 m all over, and the
// gabled range along the west side, from the survey of 11 December 2019. In the survey the street
// range has no gap to 28, though the map shows one, and a picture of about 1913 has the two joined:
// https://capturingcambridge.org/sturton-town/strawberry-cottage-28-abbey-walk/ (looked at only).
// It shows dark brick, a door beside 28 and a window with a pale sill beyond it.
// Estimated: everything else on every wall. No photograph of today's fronts was found. The firm
// Weyman is named on the map and in directories, and no sign is lettered here.
const brick = coat('gault:#9b8864'),
  yard = coat('gault:#ab9870'),
  head = coat('gault:#ad9a70'),
  slates = coat('slate:#5b5f63'),
  felt = 'matte:#6b6d6d',
  dark = '#23272b',
  white = '#e9e6dc',
  stone = '#c9c0ad'
const tall = 6.1,
  flat = 3.3,
  range = 15.1,
  back = 5.95

const window = (x: number, y: number, w = 0.98, h = 1.55): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low: y,
  top: y + h,
  deep: 0.1,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 2 })
    soldiers(k, o.x - w / 2 - 0.05, o.x + w / 2 + 0.05, o.top, head)
    sill(k, o, stone)
  },
})
/** Office window: clear glass over a frosted lower part. */
const office = (x: number, w: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low: 0.85,
  top: 2.4,
  deep: 0.1,
  paint: (k, o) => {
    lights(k, o, { frame: dark, parts: Math.round(w / 0.8), transom: 1.72 })
    k.box(o.x, 1.27, -0.075, w - 0.16, 0.76, 0.012, '#aab1af')
    soldiers(k, o.x - w / 2 - 0.05, o.x + w / 2 + 0.05, o.top, head)
    sill(k, o, stone)
  },
})
const entrance = (x: number, w = 1.05): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  top: 2.45,
  deep: 0.12,
  paint: (k, o) => {
    door(k, o, { paint: dark, frame: white, over: 0.34, step: false })
    k.box(o.x, o.low - 0.07, 0.03, w + 0.16, 0.16, 0.22, '#a49d90')
    soldiers(k, o.x - w / 2 - 0.05, o.x + w / 2 + 0.05, o.top, head)
  },
})
/** Boarded doors for vehicles, in two leaves. */
const gates = (x: number, w: number, top = 2.75): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  top,
  deep: 0.14,
  paint: (k, o) => {
    const h = o.top - o.low
    for (const s of [-1, 1]) {
      const c = o.x + (s * w) / 4
      k.box(c, o.low + h / 2, -0.11, w / 2 - 0.03, h - 0.04, 0.05, dark)
      const n = Math.round(w / 2 / 0.16)
      for (let i = 1; i < n; i++)
        k.box(c - w / 4 + (i * w) / 2 / n, o.low + h / 2, -0.083, 0.012, h - 0.12, 0.006, '#121416')
      for (const y of [0.35, h / 2, h - 0.35]) k.box(c, o.low + y, -0.078, w / 2 - 0.08, 0.14, 0.02, '#2e3338')
      k.box(o.x + s * 0.1, o.low + 1.05, -0.06, 0.035, 0.2, 0.05, '#9c9a92')
    }
    k.box(o.x, o.top + 0.1, 0.012, w + 0.3, 0.2, 0.05, stone)
  },
})

function paint(k: Kit, s: Site) {
  const p = funeralRing.map(s.local)
  const bands: [number, typeof brick][] = [[99, brick]],
    plain: [number, typeof brick][] = [[99, yard]]
  const coping = (a: Vec2, b: Vec2, y: number) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.box(w / 2, y + 0.03, -0.1, w + 0.06, 0.07, 0.32, stone)
      k.box(w / 2, y - 0.1, -0.21, w, 0.24, 0.02, yard.tint)
    })
  }
  const wall = (a: Vec2, b: Vec2, y: number, items: Item[] = [], own = plain, base?: number) => {
    side(k, s, a, b, { tops: y, bands: own, items, base })
    coping(a, b, y)
  }
  // Street range, from 28 to the low part at the corner
  const W: Vec2 = [range, 0]
  side(
    k,
    s,
    [0, 0],
    W,
    {
      tops: tall,
      bands,
      items: [
        entrance(1.05),
        office(2.95, 1.5),
        office(5.2, 1.5),
        entrance(7.15, 1.5),
        office(9.1, 1.5),
        gates(12.6, 2.9),
        ...[1.7, 4.4, 7.15, 9.9, 12.6].map((x) => window(x, 3.7)),
      ],
    },
    (w) => {
      // Board without lettering between the storeys
      k.box(7.15, 3.05, 0.035, 5.6, 0.42, 0.05, dark)
      k.box(7.15, 3.29, 0.06, 5.75, 0.06, 0.12, '#33383d')
      k.box(w / 2, tall - 0.32, 0.015, w, 0.09, 0.05, head.tint)
      pipe(k, w - 0.22, s.grade(w - 0.2, 0.1), tall - 0.3)
      pipe(k, 3.95, s.grade(3.95, 0.1), tall - 0.3)
    }
  )
  coping([0, 0], W, tall)
  wall(W, [range, -back], tall, [], bands)
  wall(
    [range, -back],
    [5.6, -back],
    tall,
    [2.2, 5.2, 8.2].map((x) => window(x, 3.95, 0.95, 1.3)),
    bands,
    flat - 0.1
  )
  wall(p[4], p[5], tall, [window(1.4, 3.7), window(3.7, 3.7), office(1.5, 1.4), entrance(3.8)], bands)
  wall(p[5], p[6], tall, [], bands)
  flatRoof(
    k,
    [[0, 0], W, [range, -back], [0.1, -back]].map(([x, z]): Vec2 => [x, z]),
    tall - 0.1,
    felt
  )
  // Yard: low walls round a flat roof with rooflights
  wall(p[0], p[1], flat + 0.15)
  wall(p[1], p[2], flat + 0.15, [office(2.4, 1.5), entrance(5.6, 1)])
  wall(p[2], p[3], flat + 0.15, [gates(4.1, 3)])
  wall(p[3], p[4], flat + 0.15, [office(2, 1.4), office(5, 1.4)])
  const corner: Vec2 = [range, 0]
  wall(corner, p[8], flat + 0.2, [office(1.6, 1)])
  wall(p[8], p[9], flat + 0.2)
  wall(p[9], p[10], flat + 0.2)
  wall(p[10], p[11], flat + 0.2, [])
  flatRoof(k, p, flat, felt)

  // Low range along the west side, under its own ridge
  const [a, b] = [p[11], p[0]],
    long = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    const own: Site = { ...s, grade: (x, z) => s.grade(a[0] + ((b[0] - a[0]) * x) / long - ((b[1] - a[1]) * z) / long, a[1] + ((b[1] - a[1]) * x) / long + ((b[0] - a[0]) * z) / long), foot: () => (k.scope === 'building' ? -0.02 : -0.35) } // prettier-ignore
    const from = 4.3,
      deep = 5.7,
      eaves = 3.75,
      ridge = 5.15
    side(k, own, [0, 0], [from, 0], { tops: flat + 0.2, bands: plain, items: [gates(2.15, 3)] })
    k.box(from / 2, flat + 0.23, -0.1, from, 0.07, 0.32, stone)
    side(k, own, [from, 0], [long, 0], { tops: eaves, bands: plain, items: [1.3, 3.8, 6.3, 8.8].map((x): Item => ({ ...office(x, 1.5), low: 1.5, top: 2.75, paint: (k, o) => { lights(k, o, { frame: dark, parts: 2 }); soldiers(k, o.x - 0.8, o.x + 0.8, o.top, head); sill(k, o, stone) } })) }) // prettier-ignore
    side(k, own, [from, -deep], [from, 0], {
      tops: [
        [0, eaves],
        [deep / 2, ridge],
        [deep, eaves],
      ],
      bands: plain,
      base: flat - 0.1,
    })
    side(k, own, [long, 0], [long, -deep], {
      tops: [
        [0, eaves],
        [deep / 2, ridge],
        [deep, eaves],
      ],
      bands: plain,
      base: flat - 0.1,
    })
    side(k, own, [long, -deep], [from, -deep], { tops: eaves, bands: plain, base: flat - 0.1 })
    const rise = (ridge - eaves) / (deep / 2)
    for (const t of [0, 1]) {
      const z = (d: number) => (t ? -deep + d : -d)
      const line: [number, number][] = [
        [from - 0.12, -0.18],
        [long + 0.08, -0.18],
        [long + 0.08, deep / 2],
        [from - 0.12, deep / 2],
      ]
      plane(
        k,
        own,
        slates,
        eaves,
        ...line.map(([x, d]): [number, number, number] => [x, eaves + d * rise, z(d)])
      )
    }
    k.rod(from - 0.12, ridge + 0.03, -deep / 2, long + 0.08, ridge + 0.03, -deep / 2, 0.09, '#5e5f62', 6)
    eavesBoard(k, [from, 0], [long, 0], eaves, { trim: white, gutter: dark, out: 0.16, drop: 0.09 })
    for (const x of [7, 11]) k.box(x, 4.5, -1.35, 0.8, 0.06, 1.2, 'glass:#8a9aa6', Math.atan(rise))
  })
  // Rooflights over the yard
  for (const [x, z] of [
    [8.5, -10],
    [12, -10],
    [8.5, -15],
    [12, -15],
    [5.5, -19],
  ]) {
    k.box(x, flat + 0.12, z, 1.3, 0.24, 1.3, '#8d9296')
    k.box(x, flat + 0.27, z, 1.2, 0.08, 1.2, 'glass:#aab8bf')
  }
}

const row: BuildingDetail = {
  id: 'w48204812',
  name: '26 Abbey Walk, funeral home',
  view: [1554.6, -252.4, 1558.6, -243.9, 3],
  wall: 'gault:#9b8864',
  roof: 'slate:#5b5f63',
  mass(k: Kit, b: Feature) {
    onLine(k, b, funeralRing[6], funeralRing[8], (s) => paint(k, s))
    return true
  },
}
export default row
