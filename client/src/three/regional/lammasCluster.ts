import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import {
  along,
  door,
  eavesBoard,
  lights,
  meet,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, type Point } from './homeFinish'
import { diningRoom, reveal, shelter, trellis } from './lammasGarden'
import type { Court } from './places/plans/lammasField'

// Lammas Field, D04 B696. EA TL4055 and the aerial and garden photos
// in the Redmayne Arnold & Harris particulars for No. 18. Each lower
// ridge runs into a longer one shared by the two sides of the row.
const tile = coat('slate:#6d6965'),
  board = '#46433f',
  gutter = '#414347',
  zinc = 'metal:#838889'
const up = ([x, z]: Vec2, y: number): Point => [x, y, z]
const middle = (p: Vec2, q: Vec2) => along(p, q, length(p, q) / 2)

function casement(k: Kit, o: Opening, frame: string, seed: number, nook?: 'kitchen' | 'bedroom') {
  lights(k, o, { frame, parts: o.w > 1.4 ? 2 : 1, glass: nook ? 'plateGlass:#aab6b5' : room(seed) })
  if (nook) reveal(k, o, nook === 'kitchen')
  sill(k, o, frame, 0.049, 0.035, 0.029)
}

// The door is in the narrow outer gable, facing the other row across
// the passage. The narrow side light follows the entrance pair at No. 17.
function entrance(k: Kit, s: Site, p: Vec2, q: Vec2, high: number, low: number, bands: Bands, house: Court) {
  const w = length(p, q),
    u = w * (house.east ? 0.665 : 0.335),
    level = s.grade(...along(p, q, u)) + 0.092,
    light = u + (house.east ? 0.717 : -0.717),
    leaf = opening(u, 0.965, level, level + 2.086, 0.176),
    pane = opening(light, 0.375, level + 0.132, leaf.top, 0.179)
  const tops: Vec2[] = [
    [0, low],
    [w / 2, high],
    [w, low],
  ]
  const n = house.number,
    frame = [8, 13, 16, 25].includes(n) ? '#e3e0d5' : '#363638',
    paint = n === 18 ? '#354745' : ['#703e30', '#465949', '#2c3a4d', '#47362d'][n % 4]
  wall(k, s, p, q, { tops, ops: [pane, leaf], bands }, () => {
    verge(k, tops, 0.031, board, 0.138, 0.073)
    lights(k, pane, { parts: 1, frame, glass: 'glass:#666867', transom: level + 1.033 })
    door(k, leaf, { paint, frame, kind: n === 16 ? 'glazed' : 'plain', glass: room(n + 3) })
    k.box(u, level + 0.811, -0.119, 0.296, 0.058, 0.029, zinc)
    const x = u + (house.east ? -0.739 : 0.739)
    k.box(x, level + 1.406, 0.036, 0.145, 0.163, 0.072, board)
    k.box(x, level + 1.406, 0.083, 0.102, 0.101, 0.036, '#d4ceb8')
    if ([6, 8, 14, 18, 23].includes(n)) {
      k.box(u, leaf.top + 0.18, 0.267, 1.291, 0.074, 0.581, zinc, 0.121)
      for (let i = -2; i <= 2; i++)
        k.box(u + i * 0.268, leaf.top + 0.219, 0.267, 0.019, 0.021, 0.581, board, 0.121)
    }
  })
}

function bungalow(k: Kit, s: Site, house: Court) {
  const { east, number: n } = house
  // P and Q are ends of the spine. R, S, T turn around the garden.
  // U is the other end of the short gable at the entrance.
  const [p, q, r, corner, t, u] = (east ? [5, 0, 1, 2, 3, 4] : [4, 3, 2, 1, 0, 5]).map((i) => s.ring[i])
  const end = house.fence.length === 3
  const frame = n === 18 ? '#55636c' : [6, 8, 13, 16, 23, 25].includes(n) ? '#e2e4df' : '#363635'
  const brick = ['#c3a780', '#bea27f', '#cbaf8c'][n % 3]
  const bands: Bands = [
    [0.167, coat('gault:#976c4f')],
    [9, coat('gault:' + brick + ':#c8b597:.73')],
  ]
  // Use one level per group rather than stepping from floor to floor.
  const station: Vec2 = n < 7 ? [-453.6, 892.8] : n < 16 ? [-430.9, 891.9] : [-408, 891]
  const datum = s.grade(...s.local(station))
  const peak = datum + 4.666,
    cross = datum + 3.676,
    low = datum + 2.522
  const a = meet(p, u, r, corner)
  const point = (v: Vec2, w: Vec2): [Vec2, Vec2] => (east ? [w, v] : [v, w])
  const bedroom = point(corner, r),
    living = point(t, corner),
    north = point(a, u)
  // The lower north eave partly abuts the end of the next house. Keep
  // only one face over the shared seam and close the exposed end at 6.
  const plain = (v: Vec2, w: Vec2, y: number, h: number, trim: boolean) => {
    const [b, c] = point(v, w)
    const tops: Vec2[] = [
      [0, east ? h : y],
      [length(b, c), east ? y : h],
    ]
    wall(k, s, b, c, { tops, bands }, () => {
      if (trim) verge(k, tops, 0.022, board, 0.108, 0.054)
    })
  }
  plain(p, a, peak, low, [2, 6, 7, 15, 16, 25].includes(n))
  if (end) plain(r, q, low, peak, true)
  if (n === 6) wall(k, s, p, q, { tops: peak, bands })
  wall(k, s, ...north, { tops: low, bands })
  entrance(k, s, ...point(u, t), cross, low, bands, house)

  // Bedrooms overlook the private court. Centre the first light in
  // the narrow room and the second in the broader end room.
  const d = length(...bedroom)
  const side = (x: number) => (east ? d - x : x)
  const small = opening(side(d * 0.194), 1.032, 0.837, 2.16, 0.094),
    large = opening(side(d * 0.712), 1.493, 0.832, 2.16, 0.094)
  wall(k, s, ...bedroom, { tops: low, bands, ops: [small, large] }, () => {
    const nook = n === 18 ? 'bedroom' : undefined
    casement(k, small, frame, n, nook)
    casement(k, large, frame, n + 2, nook)
    if (n === 18) trellis(k)
  })

  const w = length(...living)
  const front = (x: number) => (east ? w - x : x)
  const window = opening(front(1.289), 1.073, 1.059, 2.16, 0.092)
  const slider = opening(front(w - 1.449), 2.604, 0.109, 2.186, 0.124)
  wall(k, s, ...living, { tops: low, bands, ops: [window, slider] }, () => {
    casement(k, window, frame, n + 4, n === 18 ? 'kitchen' : undefined)
    lights(k, slider, {
      parts: n === 16 ? 3 : 2,
      frame,
      glass: n === 18 ? 'plateGlass:#9caeb5' : room(2 * n + 4),
    })
    sill(k, slider, '#9e836a', 0.15, 0.099, 0.026)
    k.box(slider.x - 0.055, 1.114, -0.028, 0.023, 0.213, 0.038, zinc)
    if (n === 18) {
      shelter(k)
      diningRoom(k)
    }
  })

  // Join the ridge of the short wing to the slope over the bedrooms.
  // Triangulate at the valley because the mapped corners are not
  // square. A single roof plane fitted to three of them would pull
  // away from the adjoining roof at the fourth.
  const out = 0.142
  const edge = (x: Vec2, y: Vec2, delta: number) => along(y, x, -delta)
  const e = up(edge(q, r, out), low - 0.063)
  const h = up(edge(p, a, out), low)
  const v = up(along(edge(a, corner, out), t, out), low - 0.063)
  const b = up(edge(u, t, out), low - 0.063),
    c = up(u, low)
  const meeting = middle(a, corner)
  const mid = middle(p, meet(p, q, corner, t))
  const join = up(along(mid, meeting, (length(mid, meeting) * (peak - cross)) / (peak - low)), cross)
  const short = up(middle(t, u), cross)
  const left = up(p, peak),
    right = up(q, peak)
  for (const [x, y] of [
    [left, right],
    [right, e],
    [e, v],
    [v, b],
    [b, short],
    [short, c],
    [c, h],
    [h, left],
  ])
    slope(k, s, [x, y, join], tile, low)
  if (!east || n === 6) ridge(k, left, right, '#726e68')
  ridge(k, join, short, '#746f66', 0.073)
  for (const pair of [bedroom, living, north])
    eavesBoard(k, ...pair, low, { trim: board, gutter, out: pair === north ? 0.074 : out, drop: 0.063 })
  onEdge(k, ...living, (wide) => pipe(k, east ? wide - 0.104 : 0.104, 0.108, low - 0.082, 0.093, gutter, 0.036))

  // A short vent near the spine and one flush light on the longer roof.
  const vent = along(middle(p, q), middle(a, r), 0.573)
  if (!east || n === 6) {
    k.cyl(vent[0], peak - 0.176, vent[1], 0.074, 0.074, 0.656, zinc, 7)
    k.cyl(vent[0], peak + 0.151, vent[1], 0.104, 0.098, 0.065, gutter, 7)
  }
  onEdge(k, ...bedroom, () => {
    const rise = (peak - low) / length(q, r)
    const angle = Math.atan(rise)
    k.box(side(d * 0.45), low + rise * 2.328 + 0.021, -2.328, 0.772, 0.067, 0.597, zinc, angle)
    k.box(side(d * 0.45), low + rise * 2.328 + 0.063, -2.31, 0.653, 0.029, 0.468, '#697b83', angle)
  })
}

export function courtyardHome(k: Kit, site: Feature, court: Court) {
  onFront(k, site, court.east ? 2 : 0, (s) => bungalow(k, s, court))
}
