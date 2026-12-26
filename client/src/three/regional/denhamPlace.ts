import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, soldiers, type Item } from './catharineParts'
import { floor, gutter, leaf, pane, roofs, shell } from './coleridgeVillasParts'
import { denham, post, redmond } from './denhamPlan'
import { lights, onFront, ridge, type Bands, type Site } from './gwydirParts'
import { coat, sheet, type Coat } from './homeFinish'
import { along, hedge } from './placeParts'
import { at } from './rossParts'

// Denham Place and Redmond Court, two plain blocks of flats beside Coleridge Road, and their
// low store. Red-brown brick under shallow hipped roofs with orange ridge tiles.
//   https://www.geograph.org.uk/photo/6318883 (John Sutton, 12 November 2019, CC BY-SA 2.0)
//   https://www.geograph.org.uk/photo/7051906 (John Sutton, 23 December 2021, CC BY-SA 2.0)
// Both pictures show only the south end of Denham Place in the distance, over a beech hedge that
// 7151781 (N Chadwick, 25 June 2021) shows in leaf behind a low railing: the
// brick, a narrow white window under the eaves, the dark gutter on a white board and two rows of
// solar panels. The Environment Agency survey of 11 December 2019 gives eaves and ridges. All
// other windows and doors are estimates, and Redmond Court takes its materials from its neighbour.
export const brick = coat('brick:#82604f'),
  tiles = coat('concrete:#66605a')
const course = coat('brick:#704f41'),
  walls: Bands = [[99, brick]],
  white = '#eceae3',
  black = '#2a2b2c',
  crest = '#a65a3d'
const look = { frame: white, head: course, sill: '#b7b0a2' }
/** Narrow window like the one that shows over the hedge. */
const narrow = (mid: number, low: number): Item => ({
  from: mid - 0.33,
  to: mid + 0.33,
  low,
  top: low + 1.18,
  deep: 0.07,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts: 1, transom: low + 0.84 })
    k.box(mid, low - 0.03, 0.01, 0.76, 0.06, 0.18, '#b7b0a2')
    soldiers(k, mid - 0.42, mid + 0.42, low + 1.18, course)
  },
})
const wide = (mid: number, low: number, w = 1.75): Item => pane(mid, w, low, low + 1.18, { ...look, parts: 3 })
const both = (paint: (low: number) => Item[]) => [0.98, 3.66].flatMap(paint)

type Plan = {
  long: number
  deep: number
  eaves: number
  top: number
}
/** Hipped roof with bright ridge tiles, its boards and gutters. */
export function hipped(
  k: Kit,
  s: Site,
  { long, deep, eaves, top }: Plan,
  paint: Coat = tiles,
  o = 0.36,
  tint = crest
) {
  const p = (top - eaves) / (deep / 2),
    low = eaves - p * o
  roofs(k, s, [
    {
      u: [-o, long + o],
      v: [-o, deep + o],
      slopes: [
        [0, p, eaves],
        [0, -p, eaves + p * deep],
        [p, 0, eaves],
        [-p, 0, eaves + p * long],
      ],
      paint,
      eaves,
    },
  ])
  const [a, b] = [at([deep / 2, deep / 2], top), at([long - deep / 2, deep / 2], top)]
  ridge(k, a, b, tint)
  for (const [u, v, end] of [
    [-o, -o, a],
    [-o, deep + o, a],
    [long + o, -o, b],
    [long + o, deep + o, b],
  ] as const)
    ridge(k, at([u, v], low), end, tint, 0.08)
  const trim = { trim: white, tint: black, out: o, ends: [o, o] as Vec2 }
  gutter(k, [0, 0], [long, 0], eaves, p, trim)
  gutter(k, [long, 0], [long, deep], eaves, p, trim)
  gutter(k, [long, deep], [0, deep], eaves, p, trim)
  gutter(k, [0, deep], [0, 0], eaves, p, trim)
  return p
}
/** Shared entrance under a flat canopy with a stair window over it. */
function stair(k: Kit, mid: number) {
  k.box(mid, 2.5, 0.55, 2.5, 0.16, 1.1, white)
  k.box(mid, 2.6, 0.55, 2.56, 0.04, 1.16, '#6d6f6c')
  for (const t of [-1, 1]) k.box(mid + t * post.side, 1.2, post.out, 0.08, 2.5, 0.08, white)
}
const entrance = (mid: number): Item[] => [
  leaf(mid, 1.6, 2.3, '#38536b', { frame: white, lights: 1, light: 0.42, side: 0.55 }),
  {
    from: mid - 0.7,
    to: mid + 0.7,
    low: 3.1,
    top: 4.84,
    deep: 0.08,
    paint: (k, o) => {
      lights(k, o, { frame: white, parts: 2, bars: 3 })
      soldiers(k, mid - 0.8, mid + 0.8, 4.84, course)
      k.box(mid, 3.07, 0.01, 1.5, 0.06, 0.18, '#b7b0a2')
    },
  },
]
/** Course of bricks on end between the floors, clear of the stairs. */
function belt(k: Kit, w: number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a > from) soldiers(k, from, a, 2.72, course)
    from = b
  }
}

export function denhamPlace(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  let line: Vec2[] = [],
    rail: Vec2[] = []
  onFront(k, site, denham.edge, (s) => {
    const plan = { long: denham.long, deep: denham.deep, eaves: 5.3, top: 7.65 },
      { long, deep, eaves } = plan
    const flats = (n: number, first: number, step: number) =>
      both((low) =>
        Array.from({ length: n }, (_, i) => [
          wide(first + i * step, low),
          narrow(first + 1.75 + i * step, low),
        ]).flat()
      )
    shell(k, s, [0, long], [0, deep], walls, {
      front: {
        tops: eaves,
        items: flats(6, 1.65, 4.55),
        paint: (w) => {
          belt(k, w)
          for (const x of [0.12, w / 2, w - 0.12]) downpipe(k, x, -0.1, eaves - 0.15, 0.07, black)
        },
      },
      right: {
        tops: eaves,
        items: [
          ...both((low) => [wide(2.1, low), narrow(4.4, low), narrow(9.3, low), wide(11.6, low)]),
          ...entrance(denham.north),
        ],
        paint: (w) => {
          belt(k, w, [[6.1, 7.6]])
          stair(k, denham.north)
        },
      },
      back: {
        tops: eaves,
        items: [
          ...both((low) => [2.1, 5.6, 9.6, 17.7, 21.7, 25.2].flatMap((x) => [wide(x, low)])),
          ...both((low) => [narrow(7.4, low), narrow(19.9, low), narrow(11.6, low), narrow(15.7, low)]),
          ...entrance(denham.west),
        ],
        paint: (w) => {
          belt(k, w, [[12.9, 14.4]])
          stair(k, denham.west)
          for (const x of [0.12, w - 0.12]) downpipe(k, x, -0.1, eaves - 0.15, 0.07, black)
        },
      },
      left: {
        tops: eaves,
        items: both((low) => [narrow(1.5, low), wide(4.6, low), wide(9.1, low), narrow(12.2, low)]),
        paint: (w) => belt(k, w),
      },
    })
    const p = hipped(k, s, plan)
    // Two rows of panels on the south slope.
    for (const [u, from, n] of [
      [0.35, 2.2, 5],
      [1.5, 5.3, 3],
    ])
      for (let i = 0; i < n; i++) {
        const [f, b] = [from + i * 1.72, from + i * 1.72 + 1.68],
          pt = (x: number, v: number, up = 0.07) => at([x, v], eaves + p * x + up)
        const quad = (l: number, r: number, a: number, c: number, up: number, tint: string) => {
          k.tri(pt(l, a, up), pt(r, a, up), pt(r, c, up), tint)
          k.tri(pt(l, a, up), pt(r, c, up), pt(l, c, up), tint)
        }
        quad(u, u + 1.05, f, b, 0.07, '#8b949b')
        for (let j = 0; j < 6; j++)
          for (let m = 0; m < 4; m++)
            quad(
              u + 0.03 + m * 0.25,
              u + 0.27 + m * 0.25,
              f + 0.03 + j * 0.272,
              f + 0.295 + j * 0.272,
              0.08,
              'glass:#33404f'
            )
        for (const v of [f, b]) k.rod(...pt(u, v, 0.04), ...pt(u + 1.05, v, 0.04), 0.025, '#9aa1a5', 4)
        for (const x of [u, u + 1.05]) k.rod(...pt(x, f, 0.04), ...pt(x, b, 0.04), 0.025, '#9aa1a5', 4)
      }
    line = denham.hedge.u.map((u) => s.map(u, -denham.hedge.v))
    rail = denham.hedge.u.map((u) => s.map(u, -denham.hedge.v + denham.hedge.deep / 2 + 0.07))
    // Paving from the shared door to the mapped footpath.
    floor(
      k,
      [
        [long, 7.7],
        [long, 6],
        [long + 2.2, 6],
        [long + 2.2, 7.7],
      ].map(([x, v]): Vec2 => [x, -v]),
      0.01,
      'pavers:#a59c90'
    )
  })
  if (k.scope === 'building') return true
  // Beech is green in the summer light of the walk and brown in both winter pictures.
  hedge(k, line, denham.hedge.high, denham.hedge.deep, '#7a9a48')
  along(k, rail, 2.4, (w, i, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.34, 0, 0.04, 0.78, 0.04, black)
    for (const y of [0.12, 0.6]) k.box(0, y, 0, w, 0.03, 0.025, black)
    const n = Math.round(w / 0.14)
    for (let j = 1; j < n; j++) k.box(-w / 2 + (j * w) / n, 0.36, 0, 0.014, 0.5, 0.014, black)
  })
  return true
}

export function redmondCourt(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  onFront(k, site, redmond.edge, (s) => {
    const { doors, long, deep } = redmond,
      plan = { long, deep, eaves: 5.2, top: 6.7 },
      { eaves } = plan
    shell(k, s, [0, long], [0, deep], walls, {
      front: {
        tops: eaves,
        items: [
          ...both((low) => [1.9, 9.3, 13.3, 20.7].map((x) => wide(x, low))),
          ...both((low) => [3.7, 7.55, 15.05, 18.9].map((x) => narrow(x, low))),
          ...doors.flatMap(entrance),
        ],
        paint: (w) => {
          belt(
            k,
            w,
            doors.map((x): Vec2 => [x - 0.75, x + 0.75])
          )
          for (const x of doors) stair(k, x)
          for (const x of [0.12, w / 2, w - 0.12]) downpipe(k, x, -0.1, eaves - 0.15, 0.07, black)
        },
      },
      right: {
        tops: eaves,
        items: both((low) => [narrow(2.6, low), narrow(6, low)]),
        paint: (w) => belt(k, w),
      },
      back: {
        tops: eaves,
        items: [
          ...both((low) => [2, 9.2, 13.4, 20.6].map((x) => wide(x, low))),
          ...both((low) => [4.6, 6.8, 15.8, 18].map((x) => narrow(x, low))),
        ],
        paint: (w) => {
          belt(k, w)
          for (const x of [0.12, w - 0.12]) downpipe(k, x, -0.1, eaves - 0.15, 0.07, black)
        },
      },
      left: { tops: eaves, items: both((low) => [narrow(2.6, low), narrow(6, low)]), paint: (w) => belt(k, w) },
    })
    hipped(k, s, plan)
  })
  return true
}

/** Low brick store of the flats with boarded doors to the footway. */
export function store(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  onFront(k, site, 0, (s) => {
    const plan = { long: 7.12, deep: 5.72, eaves: 2.5, top: 3.6 },
      { long, deep, eaves } = plan
    const doors = (mid: number): Item => ({
      from: mid - 0.95,
      to: mid + 0.95,
      top: 2.12,
      deep: 0.1,
      paint: (kit, o) => {
        const z = -o.deep
        sheet(kit, o.x - 0.95, o.x + 0.95, o.low, o.top, z, '#3b332b')
        for (const t of [-1, 1]) {
          const n = 7
          for (let i = 0; i < n; i++)
            kit.box(
              o.x + t * (0.07 + i * 0.125),
              (o.low + o.top) / 2,
              z + 0.03,
              0.115,
              o.top - o.low - 0.08,
              0.03,
              '#66523f'
            )
          for (const y of [o.low + 0.3, o.top - 0.3])
            kit.box(o.x + t * 0.45, y, z + 0.055, 0.86, 0.06, 0.02, black)
          kit.box(o.x + t * 0.1, o.low + 1.05, z + 0.07, 0.03, 0.18, 0.04, '#b3b1a8')
        }
        soldiers(kit, o.x - 1.05, o.x + 1.05, o.top, course)
      },
    })
    const vent = (mid: number): Item => ({
      from: mid - 0.5,
      to: mid + 0.5,
      low: 1.65,
      top: 2.1,
      deep: 0.08,
      paint: (kit, o) => {
        sheet(kit, mid - 0.5, mid + 0.5, o.low, o.top, -0.08, '#25282a')
        for (let y = o.low + 0.05; y < o.top; y += 0.09) kit.box(mid, y, -0.04, 1, 0.06, 0.02, '#7f8587', 0.5)
      },
    })
    shell(k, s, [0, long], [0, deep], walls, {
      front: { tops: eaves, items: [doors(1.9), doors(5.2)] },
      right: { tops: eaves, items: [vent(deep / 2)] },
      back: { tops: eaves, items: [vent(1.8), vent(5.3)] },
      left: { tops: eaves, items: [vent(deep / 2)] },
    })
    hipped(k, s, plan, tiles, 0.25)
  })
  return true
}
