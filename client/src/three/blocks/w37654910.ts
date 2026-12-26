import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { floor, leaf, ledge, roofs } from '../regional/ainsworthParts'
import {
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 72A Ainsworth Street: a white commercial building of two floors under a dark hipped roof. The
// map names a tenant whom no source confirms, so the building carries no name.
// The upper west front is seen behind the fence on
// https://capturingcambridge.org/sturton-town/ainsworth-street/78-ainsworth-street/ (online since
// March 2021): white walls, dark square windows close under a blue-grey gutter, a bright blue
// door. Roofs follow the 2019 survey. The other fronts repeat this one and are estimates.
const white = coat('painted:#e9ebea'),
  slates = coat('slate:#56575b')
const bands: Bands = [
    [0.35, coat('painted:#8d9296')],
    [99, white],
  ],
  frame = '#3f464c',
  fascia = '#8fa3b0',
  gutter = '#4f6370',
  blue = '#2374b8'
const eaves = 6.6,
  top = 8.4,
  low = 7.5,
  over = 0.34

const high = (x: number, w = 1.15) => opening(x, w, 4.75, 5.8, 0.1),
  ground = (x: number, w = 1.15) => opening(x, w, 1.25, 2.45, 0.1)
function windows(k: Kit, ops: Opening[]) {
  for (const o of ops) {
    lights(k, o, { frame, parts: 2, glass: 'glass:#30383e' })
    ledge(k, o, '#d5d8d7', 0.05, 0.07, 0.05)
  }
}
/** Up and over door of ribbed steel. */
function shutter(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  k.box(x, (low + top) / 2, 0.02 - deep, w, top - low, 0.04, blue)
  const n = Math.round((top - low) / 0.14)
  for (let i = 1; i < n; i++)
    k.box(x, low + (i * (top - low)) / n, 0.045 - deep, w, 0.02, 0.014, dim(blue, 0.8))
  for (const e of [-1, 1])
    k.box(x + e * (w / 2 - 0.04), (low + top) / 2, 0.05 - deep, 0.08, top - low, 0.05, '#cfd3d4')
  k.box(x, top + 0.14, 0.12, w + 0.2, 0.28, 0.24, '#d9dcdc')
}

function walls(k: Kit, s: Site) {
  const [inner, west, east, , right, back] = s.ring
  // Ainsworth Place, from the yard end on the left to the corner on the right.
  const at = [1.5, 4.3, 7.1, 9.9, 12.7, 15.4, 17.7]
  const step = s.grade(9.9, 0.3) + 0.05
  const way = opening(9.9, 1.05, step, 2.5, 0.16),
    front = [...at.map((x) => high(x)), ...at.filter((x) => x !== 9.9).map((x) => ground(x))]
  wall(k, s, [0, 0], right, { tops: eaves, bands, ops: [...front, way] }, (w) => {
    windows(k, front)
    leaf(k, way, { paint: blue, frame: '#d9dcdc', over: 0.34, kind: 'glazed' })
    k.box(way.x, 2.74, 0.34, 1.7, 0.09, 0.68, '#5a676f')
    for (const x of [0.15, 8.5, w - 0.15]) pipe(k, x, 0.1, eaves - 0.2, 0.07, '#9aa3a8')
  })
  // West front to the yard: the blue shutter, then a door and windows.
  const side = [1.5, 4.2, 6.9, 9.6, 12.1]
  const gate = opening(2.2, 2.5, s.grade(right[0], -2.2) + 0.03, 2.75, 0.14),
    exit = opening(12.1, 0.95, s.grade(right[0], -12) + 0.05, 2.3, 0.14)
  const yard = [...side.map((x) => high(x)), ...side.slice(2, 4).map((x) => ground(x))]
  wall(k, s, right, back, { tops: eaves, bands, ops: [...yard, gate, exit], phase: 19 }, (w) => {
    windows(k, yard)
    shutter(k, gate)
    leaf(k, exit, { paint: blue, frame: '#d9dcdc', kind: 'plain' })
    pipe(k, w - 0.14, 0.1, eaves - 0.2, 0.07, '#9aa3a8')
  })
  const south = [2, 4.9, 7.8].map((x) => high(x)),
    store = opening(4.9, 2.8, s.grade(14, -13.6) + 0.03, 2.75, 0.14)
  wall(k, s, back, inner, { tops: eaves, bands, ops: [...south, store], phase: 33 }, () => {
    windows(k, south)
    shutter(k, store)
  })
  wall(k, s, inner, west, { tops: eaves, bands, phase: 43 })
  // Gable over the brick wing, which covers its foot.
  const wide = west[0] - east[0]
  const foot = k.scope === 'building' ? undefined : 4.4
  wall(k, s, west, east, { tops: [[0, eaves], [wide / 2, low], [wide, eaves]], bands, phase: 47, base: foot }) // prettier-ignore
  const rear = [2.6, 6.4, 10.2, 14].map((x) => high(x))
  wall(k, s, east, [0, 0], { tops: eaves, bands, ops: rear, phase: 56 }, () => windows(k, rear))
}
function roof(k: Kit, s: Site) {
  const [inner, west, east, , right, back] = s.ring
  const y = eaves - 0.09,
    mid = east[0] + (west[0] - east[0]) / 2,
    end = west[1] - 0.05
  const A: Point = [-over, y, over],
    B: Point = [right[0] + over, y, over],
    C: Point = [back[0] + over, y, back[1] - over],
    D: Point = [inner[0] + over, y, inner[1] - over],
    E: Point = [west[0] + over, y, end],
    F: Point = [east[0] - over, y, end],
    G: Point = [east[0] - over, y, inner[1] - over]
  const left: Point = [6.6, top, -6.6],
    peak: Point = [12.2, top, -6.6],
    meet: Point = [mid, low, -9.9],
    gable: Point = [mid, low, end]
  roofs(
    k,
    s,
    [[A, B, peak, left], [B, C, peak], [A, left, G], [G, left, meet], [meet, left, peak, D], [D, peak, C], [G, meet, gable, F], [D, E, gable, meet]], // prettier-ignore
    slates,
    eaves
  )
  const tile = '#4a4b4f'
  ridge(k, left, peak, tile)
  ridge(k, meet, gable, tile)
  for (const [p, q] of [
    [A, left],
    [G, left],
    [B, peak],
    [C, peak],
  ])
    ridge(k, p, q, tile, 0.08)
  const edges: [Vec2, Vec2, Vec2][] = [
    [[0, 0], right, [over, over]],
    [right, back, [over, over]],
    [back, inner, [over, -over]],
    [inner, west, [-over, 0]],
    [east, [0, 0], [0, over]],
  ]
  for (const [p, q, ends] of edges)
    eavesBoard(k, p, q, eaves, { trim: fascia, gutter, out: over, drop: 0.09, ends })
}

const model: BuildingDetail = {
  id: 'w37654910',
  name: '72A Ainsworth Street',
  tenantUnverified: true,
  view: [1702.4, 217.6, 1708.9, 222, 3.6],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      walls(k, s)
      roof(k, s)
    })
    // The yard to the west and south, as far as the garages. Its edges are estimates.
    if (k.scope === 'district')
      floor(
        k,
        [[1700.6, 221.4], [1700, 234.8], [1700.1, 235.9], [1700.4, 239.6], [1703, 264.6]], // prettier-ignore
        [[1707.9, 221.6], [1706.5, 234.7], [1716.3, 235.8], [1715.9, 239.6], [1713.5, 263.6]], // prettier-ignore
        'asphalt:#9d9a96'
      )
    return true
  },
}
export default model
