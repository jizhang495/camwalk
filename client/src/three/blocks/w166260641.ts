import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  footing,
  boatDoor,
  lights,
  onPlan,
  planOf,
  railing,
  slab,
  stud,
  underside,
} from '../regional/boathouseParts'
import {
  coat,
  dim,
  flat,
  on,
  panel,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Boathouse Court: a row of narrow houses which step back from the river one by
// one. Brick fins rise to three peaks, and a slate slope falls from each side of
// them. The river side follows photographs of 17 June 2008
// (https://www.geograph.org.uk/photo/875537), 24 September 2019
// (https://www.geograph.org.uk/photo/6666993) and 18 February 2022
// (https://www.geograph.org.uk/photo/7103473). The Environment Agency survey of
// 2022 gives the ridges, the valleys, the depth of every house and the low
// garages behind. The court side and its openings are estimates. The garden wall
// runs straight along the river path in the photographs. It follows the stepped
// outline of the map here, because the mapped path touches that outline.
const look: Look = {
  brick: coat('brick:#a4875f'),
  red: coat('brick:#9c7850'),
  stone: '#b9a88a',
  frame: '#7a5a45',
}
const slates = coat('slate:#6a6c70'),
  brown = '#75513f',
  timber = '#a77a49'
const slip = -0.4
const terrace = 2.85,
  high = 10,
  low = 7.75
/** Garden wall: its height over the slipway. */
const garden = 1.75

type House = {
  /** Left and right party walls. */
  l: number
  r: number
  /** Heights of the roof over them. */
  tops: Vec2
  /** Front of the terrace, then the front and the back of the house. */
  edge: number
  front: number
  back: number
  frame: string
  barge: string
  glass: string
  bays: number
}
const pale = 'glass:#8f9a98',
  dark = 'glass:#4b565b'
const houses: House[] = [
  {
    l: 0,
    r: 5.05,
    tops: [high, 7.25],
    edge: 0,
    front: 2.6,
    back: 13.9,
    frame: brown,
    barge: timber,
    glass: pale,
    bays: 5,
  },
  {
    l: -4.2,
    r: 0,
    tops: [low, high],
    edge: 1.71,
    front: 4.4,
    back: 14.5,
    frame: '#b8c6d6',
    barge: '#d5dbe2',
    glass: 'glass:#4f8088',
    bays: 4,
  },
  {
    l: -8.4,
    r: -4.2,
    tops: [high, low],
    edge: 3.58,
    front: 5.9,
    back: 15.6,
    frame: '#c9c3b4',
    barge: timber,
    glass: dark,
    bays: 4,
  },
  {
    l: -12.9,
    r: -8.4,
    tops: [low, high],
    edge: 3.55,
    front: 7.8,
    back: 17.4,
    frame: brown,
    barge: '#6b4d3d',
    glass: pale,
    bays: 4,
  },
  {
    l: -17.1,
    r: -12.9,
    tops: [high, low],
    edge: 7.42,
    front: 9.9,
    back: 19.4,
    frame: '#8d8a83',
    barge: timber,
    glass: dark,
    bays: 4,
  },
  {
    l: -22.05,
    r: -17.1,
    tops: [7.35, high],
    edge: 7.4,
    front: 11.4,
    back: 21.6,
    frame: '#c3ccd4',
    barge: '#d5dbe2',
    glass: dark,
    bays: 4,
  },
  {
    l: -26.5,
    r: -22.05,
    tops: [4.95, 7.35],
    edge: 11.2,
    front: 13,
    back: 23.3,
    frame: '#8c6a4c',
    barge: timber,
    glass: pale,
    bays: 4,
  },
]
const rise = ({ l, r, tops }: House) => (tops[1] - tops[0]) / (r - l)
const above = (h: House, u: number) => h.tops[0] + rise(h) * (u - h.l)
/** Boards under the verge lie this far below the slates. Glass and piers end just inside them. */
const lining = 0.17

/** Glass between timber posts from the terrace to the slope of the roof. */
function glazing(k: Kit, h: House) {
  const { l, r, frame, glass, bays } = h
  const [a, b] = [l + 0.2, r - 0.2]
  const top = (u: number) => above(h, u) - lining + 0.01
  k.at(0, 0, -h.front, 0, () => {
    const m = Math.min(top(a), top(b))
    sheet(k, a, b, 0, m, 0, glass)
    k.tri([a, m, 0], [b, m, 0], top(a) > top(b) ? [a, top(a), 0] : [b, top(b), 0], glass)
    const w = (b - a) / bays
    for (let i = 0; i <= bays; i++) {
      const u = a + w * i
      k.box(u, top(u) / 2, 0.03, i % bays ? 0.075 : 0.12, top(u), 0.12, frame)
    }
    // Cream panels at the floors, with rails above and below them.
    for (const y of [2.72, 5.42]) {
      if (y + 0.4 > m) continue
      k.box((a + b) / 2, y, 0.011, b - a, 0.4, 0.04, frame === '#b8c6d6' ? '#c9d3dd' : '#d9cba4')
      for (const s of [-1, 1]) k.box((a + b) / 2, y + s * 0.21, 0.03, b - a, 0.075, 0.12, frame)
    }
    for (let i = 0; i < bays; i++) k.box(a + w * i, 5.42, 0.04, 0.075, 0.4, 0.1, frame)
    const line = (y: number) => {
      // A rail as far as the roof lets it run.
      const reach = h.l + (y + 0.34 - h.tops[0]) / rise(h)
      const [p, q] = rise(h) > 0 ? [Math.max(a, reach), b] : [a, Math.min(b, reach)]
      if (q - p > 0.3) k.box((p + q) / 2, y, 0.03, q - p, 0.07, 0.1, frame)
    }
    for (const y of [3.75, 6.45, 7.55]) line(y)
    // French doors in the middle on both floors, the upper ones behind slats.
    const n = bays === 5 ? 2 : rise(h) > 0 ? 2 : 1
    const x = a + w * (n + (bays === 5 ? 0.5 : 1))
    const wide = 1.36
    for (const [foot, head] of [
      [terrace + 0.05, 5.15],
      [5.68, 7.5],
    ]) {
      if (head + 0.14 > top(x - wide / 2) || head + 0.14 > top(x + wide / 2)) continue
      for (const s of [-1, 1])
        lights(k, x + (s * wide) / 4, foot, head, wide / 2 - 0.02, [1, 1], frame, {
          z: 0.05,
          edge: 0.09,
          glass: glass === pale ? 'glass:#7f8a88' : glass,
        })
      if (foot < 5) continue
      for (let y = 5.75; y < 6.7; y += 0.11) k.box(x, y, 0.17, wide + 0.1, 0.05, 0.03, frame)
      k.box(x, 6.76, 0.18, wide + 0.2, 0.06, 0.06, frame)
      for (const s of [-1, 0, 1]) k.box(x + s * (wide / 2 + 0.02), 6.24, 0.15, 0.06, 1.06, 0.06, frame)
    }
  })
}

function shell(k: Kit, h: House, foot: number, i: number) {
  const { l, r, front, back } = h
  const { brick } = look
  const d = rise(h) > 0 ? 1 : -1
  // The brick fin at the high side and the narrow pier at the low one.
  const [fin, pier] = d > 0 ? [r, l] : [l, r]
  const head = (u: number) => above(h, u) - lining + 0.01
  const post = (u: number, w: number, out: number) => {
    const [p, q] = [u - w / 2, u + w / 2]
    const tops = Math.min(head(Math.max(l, p)), head(Math.min(r, q)))
    on(k, [p, front - out], [q, front - out], (long) => panel(k, 0, long, foot, tops, 0, brick, u))
    on(k, [q, front - out], [q, front + 0.4], (long) => panel(k, 0, long, foot, tops, 0, brick))
    on(k, [p, front + 0.4], [p, front - out], (long) => panel(k, 0, long, foot, tops, 0, brick))
  }
  post(fin - d * 0.14, 0.42, 0.42)
  post(pier + d * 0.12, 0.34, 0.3)
  // Side walls stand free where the next house begins further in or ends sooner.
  const west = houses[i + 1],
    east = houses[i - 1]
  const side = (u: number, a: number, b: number, tops: number, left: boolean) => {
    if (b - a < 0.05) return
    on(k, left ? [u, b] : [u, a], left ? [u, a] : [u, b], (w) => {
      panel(k, 0, w, foot, tops, 0, brick, u)
      if (left && w > 1) k.cyl(w - 0.7, 3.95, 0.06, 0.16, 0.16, 0.09, '#e4e6e1', 12, Math.PI / 2)
    })
  }
  side(l, front, west ? west.front : back, head(l), true)
  if (west && back > west.back) side(l, west.back, back, head(l), true)
  if (east) {
    if (east.front > front) side(r, front, east.front, head(r), false)
    side(r, Math.max(front, east.back), back, head(r), false)
  }
  // Slates, with a deep verge on timber in front.
  const verge = 0.95
  const [a, b] = [l - (d < 0 ? 0.3 : west ? 0 : 0.45), r + (d > 0 ? 0.02 : east ? 0 : 0.65)]
  const y = (u: number) => above(h, u)
  slope(
    k,
    [
      [a, y(a), verge - front],
      [b, y(b), verge - front],
      [b, y(b), -back - 0.3],
      [a, y(a), -back - 0.3],
    ],
    slates
  )
  underside(
    k,
    [
      [a, y(a) - lining, verge - front],
      [b, y(b) - lining, verge - front],
      [b, y(b) - lining, -front - 0.05],
      [a, y(a) - lining, -front - 0.05],
    ],
    dim(h.barge, 0.75)
  )
  for (const v of [front - verge, back + 0.3])
    k.at(0, 0, -v, 0, () => {
      stud(k, [a, y(a) - 0.12], [b, y(b) - 0.12], 0.24, h.barge, 0, 0.05)
      stud(k, [a, y(a) - 0.02], [b, y(b) - 0.02], 0.07, '#4b4a4a', 0.03, 0.08)
    })
  for (const t of [0.12, 0.5, 0.86]) {
    const u = l + (r - l) * t
    k.box(u, y(u) - 0.32, verge / 2 - front + 0.04, 0.13, 0.22, verge, h.barge)
  }
  if (d < 0)
    k.box(
      a + 0.03,
      y(a) - 0.1,
      (verge - front - back - 0.3) / 2,
      0.06,
      0.22,
      back - front + verge + 0.3,
      '#5b5148'
    )
  // A grey gutter lies in every valley.
  if (d < 0 && east) k.box(r, y(r) + 0.02, -(front + back) / 2, 0.34, 0.06, back - front, '#7f8486')
}

function terraceOf(k: Kit, h: House, foot: number, i: number) {
  const { l, r, edge, front, frame } = h
  const out = edge + 1.35
  if (front - out < 0.4) return
  slab(k, [l + 0.1, r - 0.1], [out, front + 0.02], terrace, 0.16, '#8f8a80')
  slab(k, [l + 0.1, r - 0.1], [out - 0.06, out + 0.06], terrace + 0.03, 0.3, '#a59f93')
  // Timber rails with level slats.
  const tint = i === 1 ? '#7c6a55' : dim(frame, 0.95)
  const rail = {
    high: 1.02,
    bay: 1.4,
    bars: [0.12, 0.26, 0.4, 0.54, 0.68, 0.82],
    thick: 0.055,
    tint,
    thin: tint,
  }
  railing(k, [l + 0.3, terrace, out], [r - 0.3, terrace, out], rail)
  // Sloping brick buttress at the party wall, from the terrace down to the garden wall.
  const { brick, stone } = look
  const [w, top, end] = [0.34, terrace + 0.75, edge + 0.22]
  const u = l + (i === houses.length - 1 ? 0.18 : 0)
  for (const s of [-1, 1]) {
    const x = u + (s * w) / 2
    const ring: Vec2[] = [
      [out + 0.3, top],
      [out, top],
      [end, garden - 0.1],
    ]
    on(k, s < 0 ? [x, front] : [x, end], s < 0 ? [x, end] : [x, front], (long) => {
      const at = (v: number) => (s < 0 ? front - v : v - end)
      panel(k, 0, long, foot, garden - 0.1, 0, brick)
      panel(
        k,
        Math.min(at(front), at(ring[1][0])),
        Math.max(at(front), at(ring[1][0])),
        garden - 0.1,
        top,
        0,
        brick
      )
      const [p, q]: Point[] = [
        [at(end), garden - 0.1, 0],
        [at(out), garden - 0.1, 0],
      ]
      const c: Point = [at(out), top, 0]
      if (s > 0) k.tri(p, q, c, brick.tint)
      else k.tri(q, p, c, brick.tint)
    })
  }
  slope(
    k,
    [
      [u - w / 2, garden - 0.1, -end],
      [u + w / 2, garden - 0.1, -end],
      [u + w / 2, top, -out],
      [u - w / 2, top, -out],
    ],
    flat(stone)
  )
  slope(
    k,
    [
      [u - w / 2, top, -out],
      [u + w / 2, top, -out],
      [u + w / 2, top, -front],
      [u - w / 2, top, -front],
    ],
    flat(stone)
  )
}

/** Shrubs in the narrow gardens, as on 24 September 2019. */
function shrubs(k: Kit, h: House, i: number) {
  const { l, r, edge } = h
  for (let j = 0; j < 4; j++) {
    const t = (j + 0.5 + 0.3 * Math.sin(i * 5 + j * 3)) / 4
    const size = 0.42 + 0.2 * Math.abs(Math.sin(i * 3 + j * 7))
    k.ball(
      l + 0.5 + (r - l - 1) * t,
      garden - 0.25 + size * 0.5,
      -(edge + 0.72),
      size * 1.1,
      size,
      0.42,
      ['foliage:#5d7a3a', 'foliage:#6f8a45', 'foliage:#4c6a35'][(i + j) % 3]
    )
  }
  // One of them has grown over the wall in every garden.
  const high = 1 + 0.65 * Math.abs(Math.sin(i * 2.3 + 1))
  leafyShrub(
    k,
    [l + (r - l) * (i % 2 ? 0.34 : 0.67), garden - 0.2, -(edge + 0.8)],
    1.7,
    high,
    foliage(['#6f8a45', '#5a7a3c', '#7d9148'][i % 3]),
    { seed: i * 3 + 1, cards: 150 }
  )
}

function courtSide(k: Kit, foot: number, ring: Vec2[], grade: (u: number, v: number) => number) {
  const { brick } = look
  // Back walls of the houses.
  houses.forEach((h) => {
    const { l, r, back } = h
    const w = r - l
    const pane = (x: number, low: number, top: number, wide = 1.1): Light => ({
      x,
      w: wide,
      low,
      top,
      panes: [2, 1],
      head: 'brick',
    })
    const lights: Light[] = [pane(w * 0.3, 1.3, 2.3), pane(w * 0.3, 3.7, 4.8), pane(w * 0.72, 3.7, 4.8)]
    if (Math.min(...h.tops) > 7) lights.push(pane(w * 0.5, 6.0, 6.9))
    wall(
      k,
      [r, back],
      [l, back],
      [
        [0, h.tops[1] - 0.22],
        [w, h.tops[0] - 0.22],
      ],
      look,
      {
        base: foot,
        lights,
        more: () => k.box(w * 0.72, 1.42, 0.02, 0.95, 2.1, 0.06, h.frame),
      }
    )
  })
  // The free side of the first house.
  const [a, b] = [houses[0], ring[9]]
  // It runs outwards to the back, so its top falls with the slates.
  const free = Math.hypot(b[0] - a.r, b[1] - a.front),
    end = above(a, b[0]) - 0.24
  wall(k, [a.r, a.front], b, [[0, a.tops[1] - 0.24], [free, end]], look, {
    base: foot,
    lights: [
      { x: 3.4, w: 0.9, low: 4, top: 5.1, panes: [1, 1], head: 'brick' },
      { x: 8.2, w: 0.9, low: 4, top: 5.1, panes: [1, 1], head: 'brick' },
    ],
    more: (w) => downpipe(k, w - 0.3, end - 0.05, foot + 0.2, '#7f8486'),
  })
  wall(k, b, [a.r, a.back], [[0, end], [Math.hypot(b[0] - a.r, b[1] - a.back), a.tops[1] - 0.24]], look, { base: foot })
  // Garages with flat roofs along the court, and garden walls between them.
  const roofs: [number, number, number, number][] = [
    [-2.9, 4.7, 19.4, 22.75],
    [-8.1, -3.42, 21.5, 24.87],
    [-13.24, -8.16, 23.6, 26.88],
    [-19.68, -13.3, 25.9, 28.94],
    [-26.7, -19.78, 28.8, 32.02],
  ]
  for (const [l, r, f, b] of roofs) {
    const top = 2.75
    for (const [p, q, face] of [
      [[l, f], [r, f], 0],
      [[r, f], [r, b], 0],
      [[r, b], [l, b], 1],
      [[l, b], [l, f], 0],
    ] as [Vec2, Vec2, number][])
      on(k, p, q, (w) => {
        panel(k, 0, w, foot, top, 0, brick, p[0])
        k.box(w / 2, top - 0.02, 0.02, w + 0.1, 0.2, 0.1, '#6b5847')
        if (!face) return
        const n = Math.max(1, Math.round(w / 3.1))
        const back = (u: number, v: number) => grade(r - u, b - v)
        for (let i = 0; i < n; i++) {
          const x = (w * (i + 0.5)) / n
          boatDoor(k, x, footing(back, x, 2.35), 2.2, 2.35, '#6b5444', { z: 0.02, look: 'boards' })
        }
      })
    slope(
      k,
      [
        [l, top, -f],
        [r, top, -f],
        [r, top, -b],
        [l, top, -b],
      ],
      flat('#6d6f70')
    )
  }
  for (const [p, q] of [
    [ring[9], [4.95, 19.4]],
    [
      [-26.6, 28.8],
      [-26.55, 23.3],
    ],
  ] as [Vec2, Vec2][])
    on(k, p, q, (w) => {
      k.box(w / 2, (foot + 1.95) / 2, -0.1, w, 1.95 - foot, 0.22, brick.tint)
      k.box(w / 2, 1.98, -0.1, w + 0.04, 0.07, 0.3, look.stone)
    })
}

function gardenWall(k: Kit, foot: number, ring: Vec2[]) {
  const { brick } = look
  const line = [...ring.slice(20), ...ring.slice(0, 9)]
  for (let i = 1; i < line.length; i++)
    on(k, line[i - 1], line[i], (w) => {
      panel(k, 0, w, foot, garden, 0, brick, line[i][0])
      k.box(w / 2, garden + 0.03, -0.12, w + 0.02, 0.08, 0.32, look.stone)
      on(k, [w, 0.24], [0, 0.24], (long) => panel(k, 0, long, 0.8, garden, 0, brick))
      k.box(w / 2, garden + 0.3, -0.12, w, 0.045, 0.045, '#8f979b')
      for (const x of [0.2, w - 0.2]) k.box(x, garden + 0.17, -0.12, 0.04, 0.26, 0.04, '#8f979b')
    })
  // Beds behind the wall.
  for (const h of houses)
    slope(
      k,
      [
        [h.l, garden - 0.35, -(h.edge + 0.2)],
        [h.r, garden - 0.35, -(h.edge + 0.2)],
        [h.r, garden - 0.35, -h.front],
        [h.l, garden - 0.35, -h.front],
      ],
      flat('#5a4c39')
    )
}

const model: BuildingDetail = {
  id: 'w166260641',
  name: 'Boathouse Court',
  view: [664, -971, 666, -1009, 4.2],
  wall: look.brick.tint,
  roof: slates.tint,
  eaves: 6.5,
  mass(k, site) {
    const ring = planOf(site, 7)
    onPlan(k, site, 7, slip, (grade) => {
      const foot = Math.min(-0.5, ...ring.slice(0, 9).map(([u, v]) => grade(u, v)), grade(-26.5, 11)) - 0.25
      houses.forEach((h, i) => {
        glazing(k, h)
        shell(k, h, foot, i)
        terraceOf(k, h, foot, i)
        shrubs(k, h, i)
      })
      // The fifth house has a louvred screen and a balcony at the upper floor.
      const h = houses[4]
      const out = h.front - 0.75
      for (let y = 7.7; y < 9.1; y += 0.24) {
        const end = Math.min(h.r - 0.25, h.l + (h.tops[0] - 0.55 - y) / -rise(h))
        if (end - h.l > 0.7) k.box((h.l + 0.25 + end) / 2, y, -out, end - h.l - 0.25, 0.09, 0.12, '#8b8f8d')
      }
      slab(k, [h.l + 0.25, h.r - 0.2], [out, h.front], 5.5, 0.14, '#6f6c66')
      railing(k, [h.l + 0.3, 5.5, out], [h.r - 0.25, 5.5, out], {
        high: 1,
        bay: 1.3,
        bars: [0.15, 0.3, 0.45, 0.6, 0.75],
        tint: '#a98a63',
      })
      gardenWall(k, foot, ring)
      courtSide(k, foot, ring, grade)
    })
    return true
  },
}
export default model
