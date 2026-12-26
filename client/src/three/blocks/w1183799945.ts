import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { leaf, ledge, roofs } from '../regional/ainsworthParts'
import {
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, type Point } from '../regional/homeFinish'
import { boxAlong } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Workshops behind 72A Ainsworth Street. A strip of red brick stands along the yard under one
// slope which falls to the sheds behind it. Roofs follow the 2019 survey. A piece of the red
// wall under its dark roof shows on
// https://capturingcambridge.org/sturton-town/ainsworth-street/78-ainsworth-street/ (online since
// March 2021). Windows, shutters and doors are estimates.
const brick = coat('brick:#875644'),
  roofing = coat('zinc:#6d7072'),
  dark = coat('slate:#58595c')
const bands: Bands = [[99, brick]]
const blue = '#2f6f9f',
  grey = '#c9cdcd',
  stone = '#b9b3a6',
  iron = '#3b4043'
const front = 6.1,
  rear = 4.6
/** Heights of the sheds behind the strip, from north to south. */
const sheds: Vec2[] = [
  [5.84, 3.4],
  [11.5, 4.4],
  [18.3, 3.2],
  [24.3, 4.25],
]

function shutter(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  k.box(x, (low + top) / 2, 0.02 - deep, w - 0.01, top - low, 0.04, blue)
  const n = Math.round((top - low) / 0.15)
  for (let i = 1; i < n; i++)
    k.box(x, low + (i * (top - low)) / n, 0.045 - deep, w, 0.02, 0.014, dim(blue, 0.8))
  for (const e of [-1, 1])
    k.box(x + e * (w / 2 - 0.04), (low + top) / 2, 0.05 - deep, 0.08, top - low, 0.05, iron)
  k.box(x, top + 0.13, 0.01, w + 0.4, 0.22, 0.03, stone)
}
function works(k: Kit, ops: Opening[]) {
  for (const o of ops) {
    lights(k, o, {
      frame: grey,
      parts: Math.round(o.w / 0.62),
      bars: o.top - o.low > 1.2 ? 3 : 2,
      glass: 'glass:#3c464c',
    })
    k.box(o.x, o.top + 0.11, 0.01, o.w + 0.3, 0.2, 0.03, stone)
    ledge(k, o, stone)
  }
}

function strip(k: Kit, s: Site) {
  const [far, , meet, north, , south] = s.ring
  const deep = -north[1],
    end: Vec2 = [south[0] + (far[0] - south[0]) * (deep / -far[1]), -deep]
  const at = [3, 7.5, 12, 16.5, 21]
  const base = (x: number) => s.grade(x, 0.3) + 0.03
  const upper = at.map((x) => opening(x, 1.9, 3.75, 4.95, 0.1)),
    lower = [7.5, 16.5].map((x) => opening(x, 1.9, 1.1, 2.4, 0.1))
  const gates = [3, 12].map((x) => opening(x, 3, base(x), 2.85, 0.14)),
    way = opening(21, 0.95, base(21), 2.2, 0.14)
  wall(k, s, [0, 0], south, { tops: front, bands, ops: [...upper, ...lower, ...gates, way] }, (w) => {
    works(k, [...upper, ...lower])
    for (const o of gates) shutter(k, o)
    leaf(k, way, { paint: blue, frame: grey, kind: 'plain' })
    k.box(way.x, 2.31, 0.01, 1.3, 0.2, 0.03, stone)
    for (const x of [5.2, 14.2, w - 0.2]) pipe(k, x, 0.1, front - 0.2, 0.07, iron)
  })
  wall(k, s, south, end, { tops: [[0, front], [deep, rear]], bands, phase: 25 }) // prettier-ignore
  wall(k, s, end, meet, { tops: rear, bands, phase: 34, base: 3 })
  wall(k, s, meet, north, { tops: rear, bands, phase: 53 })
  // The white building closes the north end.
  if (k.scope === 'building')
    wall(k, s, north, [0, 0], { tops: [[0, rear], [deep, front]], bands, phase: 60 }) // prettier-ignore
  const t = (front - rear) / deep,
    y = (z: number) => front + z * t
  const at3 = (x: number, z: number): Point => [x, y(z), z]
  roofs(
    k,
    s,
    [[at3(0.05, 0.25), at3(south[0] + 0.12, 0.25), at3(end[0] + 0.12, -deep - 0.12), at3(0.05, -deep - 0.12)]],
    dark,
    front
  )
  boxAlong(k, [0, 0], south, front - 0.1, 0.13, 0.22, 0.125, iron, 0.06)
  boxAlong(k, [0, 0], south, front - 0.06, 0.1, 0.1, 0.29, iron, 0.06)
  onEdge(k, south, end, () => verge(k, [[-0.25, y(0.25)], [deep + 0.12, y(-deep - 0.12)]], 0.075, iron, 0.16, 0.12)) // prettier-ignore
}
function hall(k: Kit, s: Site) {
  const [far, back, meet, , , south] = s.ring
  // Height of the roof at a distance from the north wall.
  const line = (x: number) => {
    const i = Math.max(1, sheds.findIndex(([u]) => x <= u) === -1 ? 3 : sheds.findIndex(([u]) => x <= u))
    const [[a, h], [b, H]] = [sheds[i - 1], sheds[i]]
    return h + ((x - a) / (b - a)) * (H - h)
  }
  const deep = 8.95
  const along = (p: Vec2, q: Vec2, d: number): Vec2 => [p[0] + (q[0] - p[0]) * d, p[1] + (q[1] - p[1]) * d]
  const near = along(south, far, deep / -far[1])
  // East wall, stepped to the valley between the two sheds.
  const span = Math.hypot(far[0] - back[0], far[1] - back[1])
  const share = (x: number) => ((far[0] - x) / (far[0] - back[0])) * span
  wall(k, s, far, back, {
    tops: [
      [0, line(24.3)],
      [share(18.3), line(18.3)],
      [share(11.5), line(11.5)],
      [span, line(6.2)],
    ],
    bands,
    phase: 70,
  })
  const vents = [4, 9.5].map((d) => opening(d, 1.9, 1.4, 2.5, 0.1))
  const store = opening(6.6, 2.8, s.grade(24.6, -15.5) + 0.03, 2.8, 0.14)
  wall(k, s, near, far, { tops: line(24.3), bands, ops: [vents[1], store], phase: 90 }, () => {
    works(k, [vents[1]])
    shutter(k, store)
  })
  wall(k, s, back, meet, { tops: line(5.84), bands, phase: 110 })
  // Pieces of roof between the strip and the slanting east wall.
  const edge = (x: number) => along(back, far, (x - back[0]) / (far[0] - back[0]))[1]
  const [a, b, c, d] = sheds
  const point = ([x, y]: Vec2, z: number): Point => [x, y, z]
  const pieces = [
    [point([a[0] - 0.1, a[1] - 0.02], -deep), point([back[0] - 0.1, a[1] + 0.09], back[1] - 0.1), point(b, edge(b[0]) - 0.12), point(b, -deep)],
    [point(b, -deep), point(b, edge(b[0]) - 0.12), point(c, edge(c[0]) - 0.12), point(c, -deep)],
    [point(c, -deep), point(c, edge(c[0]) - 0.12), point([far[0] + 0.12, d[1] + 0.02], far[1] - 0.12), point([near[0] + 0.12, d[1] + 0.02], -deep)],
  ] // prettier-ignore
  roofs(k, s, pieces, roofing, 3.4)
  // Raised seams follow the slopes, and rows of roof lights lie between them.
  for (const [[x, y], [u, v]] of [
    [a, b],
    [b, c],
    [c, d],
  ])
    for (let z = -deep - 1.6; z > Math.max(edge(x), edge(u)) + 0.4; z -= 2.4) {
      const lean = Math.atan2(v - y, u - x)
      k.box(
        (x + u) / 2,
        (y + v) / 2 + 0.03,
        z,
        Math.hypot(u - x, v - y) - 0.5,
        0.05,
        0.05,
        '#5c5f61',
        0,
        0,
        lean
      )
      // The last light ends before the slanting east wall.
      if (z - 1.9 > edge((x + u) / 2 + 1.1) && z - 1.9 > edge((x + u) / 2 - 1.1))
        k.box((x + u) / 2, (y + v) / 2 + 0.025, z - 1.2, 2.2, 0.05, 0.9, '#b9c2c4', 0, 0, lean)
    }
  onEdge(k, near, far, (w) => k.box(w / 2, line(24.3) - 0.02, 0.06, w, 0.16, 0.13, iron))
  onEdge(k, far, back, () => verge(k, [[-0.12, line(24.3)], [share(18.3), line(18.3)], [share(11.5), line(11.5)], [span + 0.1, line(6.2)]], 0.075, iron, 0.14, 0.12)) // prettier-ignore
}

const model: BuildingDetail = {
  id: 'w1183799945',
  name: 'Workshops behind 72A Ainsworth Street',
  partOf: 'w37654910',
  view: [1709.6, 257.6, 1715.2, 250.6, 3],
  mass(k, building) {
    onFront(k, building, 4, (s) => {
      strip(k, s)
      hall(k, s)
    })
    return true
  },
}
export default model
