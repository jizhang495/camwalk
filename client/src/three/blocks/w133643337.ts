import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archBricks,
  course,
  downpipe,
  ground,
  onLine,
  plane,
  side,
  soldiers,
  type Item,
} from '../regional/catharineParts'
import { jubilee as plan, onJubilee } from '../regional/catharinePlan'
import {
  door,
  eavesBoard,
  lights,
  onEdge,
  pipe,
  ridge as crest,
  sash,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, flat, type Point } from '../regional/homeFinish'
import { boardFence } from '../regional/placeParts'
import { flatRoof, glazing } from '../regional/stMartinParts'
import type { BuildingDetail } from './types'

// Jubilee Terrace, five houses and two flats of 2010 to 2011 on the site of the
// Jubilee public house at the corner of St Philip's Road and Catharine Street.
// The planning report 10/0132/FUL of 17 June 2010 describes them: brick under a
// slate roof hipped at both ends, eaves at 5.2 m, ridge at 8.5 m, no chimneys,
// brick arches, projecting sills and corbels, upright windows, half-round
// lights over the doors, a door across the corner with wider windows and a
// cornice like those of a converted shop, and full-length glazing at the back:
// https://democracy.cambridge.gov.uk/documents/s1523/10-0132%20Report.pdf
// The place, the heights and the rooms at the back follow the 2019 survey. No
// photograph of the front was found, so the order of the doors and windows, the
// brick and the colours are estimates.
const { wide, homes, splay, back, first, rear, rooms, yard } = plan
const brick = coat('gault:#cdb490'),
  arches = coat('gault:#bd8f66'),
  slates = coat('slate:#53575f'),
  felt = flat('#74777a')
const white = '#ebebe6',
  stone = '#c9c0ae',
  gutter = '#25272a',
  painted = '#34424c'
const eaves = 5.2,
  ridge = 8.45,
  mid = back / 2
const bands: Bands = [[99, brick]]

const stoneSill = (k: Kit, o: Opening) =>
  k.box(o.x, o.low - 0.06, 0.035 - o.deep / 2, o.w + 0.16, 0.12, o.deep + 0.13, stone)
/** Upright sash under a brick arch. */
const upright = (at: number, w: number, low: number, top: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  arch: 0.08,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: w > 1 ? 2 : 1 })
    archBricks(k, o, 0.08, arches)
    stoneSill(k, o)
  },
})
/** Door with a half-round light over it. */
const front = (at: number, w = 0.98): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top: 2.68,
  deep: 0.16,
  arch: w / 2,
  paint: (k, o) => {
    const r = o.w / 2,
      y = o.top - r,
      z = -o.deep + 0.03,
      n = 12
    door(k, { ...o, top: y + 0.05 }, { paint: painted, frame: white, kind: 'panels', step: stone })
    const on = (t: number, q: number, up = 0): Point => [o.x + q * Math.cos(t), y + q * Math.sin(t), z + up]
    for (let i = 0; i < n; i++) {
      const [a, b] = [(Math.PI * i) / n, (Math.PI * (i + 1)) / n],
        [inner, outer] = [r - 0.055, r + 0.02]
      k.tri([o.x, y, z], on(a, r), on(b, r), 'glass:#4a565d')
      k.tri(on(a, inner, 0.02), on(a, outer, 0.02), on(b, outer, 0.02), white)
      k.tri(on(a, inner, 0.02), on(b, outer, 0.02), on(b, inner, 0.02), white)
    }
    for (const t of [0.9, 2.24]) k.rod(...on(0, 0, 0.01), ...on(t, r - 0.03, 0.01), 0.012, white, 4)
    archBricks(k, o, r, arches)
  },
})
/** Wide window of the corner flat, in the manner of a shop. */
const shop = (from: number, to: number): Item => ({
  from,
  to,
  low: 0.72,
  top: 2.5,
  deep: 0.12,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts: Math.round(o.w / 0.8), transom: 2.02 })
    stoneSill(k, o)
  },
})

/** Brick brackets over a proud course, under the board of the eaves. */
function corbels(k: Kit, w: number) {
  course(k, 0, w, 4.68, 4.75, arches, 0.03)
  const n = Math.max(1, Math.round(w / 0.45))
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    k.box(x, 4.87, 0.06, 0.11, 0.12, 0.12, '#b59972')
    k.box(x, 4.78, 0.035, 0.11, 0.08, 0.07, '#a98d66')
  }
}
/** Cornice over the ground floor of the corner flat. */
function shopCornice(k: Kit, from: number, to: number) {
  const [x, w] = [(from + to) / 2, to - from]
  k.box(x, 2.72, 0.035, w, 0.2, 0.07, stone)
  k.box(x, 2.86, 0.08, w + 0.06, 0.09, 0.16, stone)
  k.box(x, 2.92, 0.06, w + 0.03, 0.03, 0.12, '#8b8f92')
}

function street(k: Kit, s: Site) {
  const last = wide - splay
  const items: Item[] = []
  for (let i = 0; i < 5; i++) {
    const u = homes[i]
    items.push(
      front(u + 0.95),
      upright(u + 2.75, 1.12, 0.86, 2.42),
      upright(u + 0.95, 0.86, 3.1, 4.44),
      upright(u + 2.75, 0.86, 3.1, 4.44)
    )
  }
  // The door on the left leads to the upper flat.
  items.push(front(21.45), shop(22.5, 24.4), upright(21.45, 0.86, 3.1, 4.44), upright(23.45, 1.12, 3.1, 4.44))
  side(k, s, [0, 0], [last, 0], { tops: eaves, bands, items }, (w) => {
    corbels(k, w)
    shopCornice(k, 22.2, w)
    for (const u of [homes[1], homes[3], homes[5]])
      downpipe(k, u, s.grade(u, 0.1), eaves - 0.08, 0.08, gutter, 0.036)
  })
  // The cut corner with the door of the lower flat.
  side(
    k,
    s,
    [last, 0],
    [wide, -splay],
    {
      tops: eaves,
      bands,
      items: [front(splay * Math.SQRT1_2, 1), upright(splay * Math.SQRT1_2, 0.86, 3.1, 4.44)],
    },
    (w) => {
      corbels(k, w)
      shopCornice(k, 0, w)
    }
  )
  side(
    k,
    s,
    [wide, -splay],
    [wide, -back],
    {
      tops: eaves,
      bands,
      items: [
        shop(0.45, 2.35),
        upright(4.3, 1.12, 0.86, 2.42),
        upright(1.4, 1.12, 3.1, 4.44),
        upright(4.3, 0.86, 3.1, 4.44),
      ],
    },
    (w) => {
      corbels(k, w)
      shopCornice(k, 0, 2.65)
      downpipe(k, w - 0.2, s.grade(wide + 0.1, -back), eaves - 0.08, 0.08, gutter, 0.036)
    }
  )
  // No windows in the west end.
  side(k, s, [0, -back], [0, 0], { tops: eaves, bands }, (w) => corbels(k, w))
}

/** Pair of glazed doors as wide as the room. */
const garden = (from: number, to: number): Item => ({
  from,
  to,
  top: 2.3,
  deep: 0.1,
  paint: (k, o) => {
    const n = Math.round((to - from) / 0.8)
    glazing(
      k,
      o,
      Array.from({ length: n }, () => ({ wide: 1, hinged: white })),
      { frame: white, f: 0.05 }
    )
    soldiers(k, from - 0.08, to + 0.08, o.top, arches)
    k.box(o.x, o.low - 0.02, 0.35, o.w + 0.4, 0.05, 0.7, 'flags:#b7b2a6')
  },
})
const small = (at: number, w: number, low: number, top: number, glass?: string): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => {
    glazing(k, o, [{ wide: 1, glass, hinged: white }], { frame: white })
    k.box(o.x, low - 0.03, 0.01, w + 0.1, 0.06, 0.13, stone)
    soldiers(k, o.x - w / 2 - 0.05, o.x + w / 2 + 0.05, top, arches)
  },
})

function gardens(k: Kit, s: Site) {
  const low = 2.8,
    x = (u: number) => wide - u
  // Upper wall, with the rooms which stand out from it over the ground floor.
  side(
    k,
    s,
    [wide, -back],
    [0, -back],
    {
      tops: eaves,
      bands,
      base: low - 0.1,
      items: [21.6, 19.5, 13.4, 9, 4.6, 2.4].map((u) => small(x(u), 0.62, 3.5, 4.5, 'glass:#aab6b7')),
    },
    (w) => corbels(k, w)
  )
  // Ground floor.
  side(
    k,
    s,
    [wide, -rear],
    [homes[1], -rear],
    {
      tops: low,
      bands,
      items: [
        garden(x(25.6), x(23.4)),
        ...[1, 2, 3, 4].map((i) => garden(x(homes[i + 1] - 0.55), x(homes[i] + 0.55))),
      ],
    },
    (w) => k.box(w / 2, low + 0.03, 0.02, w + 0.08, 0.14, 0.12, '#7d8183')
  )
  side(k, s, [homes[1], -first], [0, -first], { tops: low, bands, items: [garden(0.55, 3.55)] }, (w) =>
    k.box(w / 2, low + 0.03, 0.02, w + 0.08, 0.14, 0.12, '#7d8183')
  )
  side(k, s, [homes[1], -rear], [homes[1], -first], { tops: low, bands })
  side(k, s, [wide, -back], [wide, -rear], { tops: low, bands }, (w) =>
    k.box(w / 2, low + 0.03, 0.02, w, 0.14, 0.12, '#7d8183')
  )
  side(k, s, [0, -first], [0, -back], { tops: low, bands })
  flatRoof(k, s, [homes[1], wide], [-rear, -back], low + 0.02, felt)
  flatRoof(k, s, [0, homes[1]], [-first, -back], low + 0.02, felt)
  rooms.forEach(([l, r], i) => {
    const top = 5.02,
      out = rear - 0.12,
      // The windows of the bedrooms look sideways, in the last house to the east.
      east = i >= 3
    const window = small((out - back) / 2, 0.72, 3.5, 4.55)
    const edge = (w: number) => k.box(w / 2, top + 0.02, 0.03, w + 0.12, 0.16, 0.14, '#7d8183')
    side(k, s, [r, -back], [r, -out], { tops: top, bands, base: low - 0.05, items: east ? [window] : [] }, edge)
    side(
      k,
      s,
      [l, -out],
      [l, -back],
      { tops: top, bands, base: low - 0.05, items: !east && i ? [window] : [] },
      edge
    )
    side(
      k,
      s,
      [r, -out],
      [l, -out],
      {
        tops: top,
        bands,
        base: low - 0.05,
        items: [i ? small((r - l) / 2, 1.1, 4.2, 4.65, 'glass:#aab6b7') : small((r - l) / 2, 1.1, 3.45, 4.6)],
      },
      edge
    )
    flatRoof(k, s, [l, r], [-out, -back], top + 0.03, felt)
  })
  for (const u of [homes[2] - 0.15, homes[4], homes[5] - 0.15])
    pipe(k, u, s.grade(u, -rear - 0.1), eaves - 0.1, -back - 0.08, gutter, 0.036)
  for (const u of homes.slice(1))
    boardFence(
      k,
      [
        [u, -rear],
        [u, -yard],
      ],
      1.75,
      '#8b7760'
    )
  boardFence(
    k,
    [
      [0, -first],
      [0, -yard],
      [homes[5], -yard],
    ],
    1.75,
    '#87745d'
  )
  // Wall towards no. 75 at the edge of the parking spaces.
  const [l, r] = [homes[5] + 0.2, wide],
    top = s.grade((l + r) / 2, -yard) + 2.2
  for (const [p, q] of [
    [
      [l, -yard + 0.11],
      [r, -yard + 0.11],
    ],
    [
      [r, -yard + 0.11],
      [r, -yard - 0.11],
    ],
    [
      [r, -yard - 0.11],
      [l, -yard - 0.11],
    ],
    [
      [l, -yard - 0.11],
      [l, -yard + 0.11],
    ],
  ] as [Vec2, Vec2][])
    side(k, s, p, q, { tops: top, bands })
  k.box((l + r) / 2, top + 0.03, -yard, r - l + 0.06, 0.07, 0.29, '#b19468')
}

function roof(k: Kit, s: Site) {
  const o = 0.22,
    rise = (ridge - eaves) / mid,
    e = eaves - o * rise + 0.02
  const [w, x] = [3.9, wide - 3.9]
  const R1: Point = [w, ridge, -mid],
    R2: Point = [x, ridge, -mid]
  // The cut corner has a small slope of its own, as far as the hip.
  const t = 2.7,
    // Slopes rise from the walls, so the hips leave the corners at a square angle only near them.
    turn = mid / 3.9
  const hip = (d: number): Point => [wide - d / turn, eaves + rise * d, -d]
  const T = hip(t)
  const A: Point = [wide - splay + 0.1, e, o],
    B: Point = [wide + o, e, -splay + 0.1]
  plane(k, s, slates, eaves, [-o, e, o], A, T, R2, R1)
  plane(k, s, slates, eaves, A, B, T)
  plane(k, s, slates, eaves, B, [wide + o, e, -back - o], R2, T)
  plane(k, s, slates, eaves, [wide + o, e, -back - o], [-o, e, -back - o], R1, R2)
  plane(k, s, slates, eaves, [-o, e, -back - o], [-o, e, o], R1)
  const tile = '#64666b'
  crest(k, R1, R2, tile)
  for (const [a, b] of [
    [[-o, e, o], R1],
    [[-o, e, -back - o], R1],
    [[wide + o, e, -back - o], R2],
    [T, R2],
    [A, T],
    [B, T],
  ] as [Point, Point][])
    crest(k, a, b, tile, 0.07)
  const line = (p: Vec2, q: Vec2) =>
    eavesBoard(k, p, q, eaves, { trim: white, gutter, out: o, drop: eaves - e })
  line([-0.2, 0], [wide - splay + 0.05, 0])
  line([wide - splay, 0], [wide, -splay])
  line([wide, -splay + 0.05], [wide, -back - 0.2])
  line([wide + 0.2, -back], [-0.2, -back])
  line([0, -back - 0.2], [0, 0.2])
  // Opening roof lights, front and back, over houses 2 to 5.
  const pitch = Math.atan(rise)
  for (let i = 1; i < 5; i++)
    for (const f of [1, -1]) {
      const d = 2.35,
        u = homes[i] + 2.05
      k.at(u, eaves + rise * d + 0.05, f > 0 ? -d : -back + d, 0, () => {
        k.box(0, 0, 0, 0.8, 0.09, 1.02, '#3c4043', f * pitch)
        k.box(0, 0.022, f * 0.016, 0.66, 0.09, 0.86, 'glass:#5a6a74', f * pitch)
      })
    }
}

function outside(k: Kit) {
  // Pavement as far as the walls, and the parking spaces behind the corner.
  ground(k, 0.012, 'pavement:#c4beb2', [0, 0], [wide - splay, 0], [wide - splay, 1.3], [0, 1.3])
  ground(
    k,
    0.013,
    'pavement:#c4beb2',
    [wide - splay, 0],
    [wide, -splay],
    [wide + 0.9, -splay],
    [wide + 0.9, 0.6],
    [wide - splay, 1.3]
  )
  ground(
    k,
    0.008,
    'flags:#a39d92',
    [homes[5] + 0.1, -rear],
    [wide + 1.4, -rear],
    [wide + 1.4, -yard],
    [homes[5] + 0.1, -yard]
  )
  ground(
    k,
    0.02,
    'pavement:#b9b1a0',
    [23.35, -rear - 0.1],
    [23.45, -rear - 0.1],
    [23.45, -yard + 1.5],
    [23.35, -yard + 1.5]
  )
}

export default {
  id: 'w133643337',
  name: 'Jubilee Terrace',
  view: [1959, 534, 1953.8, 526.4, 3],
  mass: (k, b) => {
    if (!onJubilee) return false
    onLine(k, b, onJubilee(0, 0), onJubilee(wide, 0), (s) => {
      street(k, s)
      gardens(k, s)
      roof(k, s)
      outside(k)
    })
    return true
  },
} satisfies BuildingDetail
