import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { flatArch, houseSash } from './jesusLaneHouses'
import { both, brick, downpipe, gable, hip, onFront, railings, wall } from './parkerParts'
import { blue, plinth, red, tiles } from './parksideCollege'
import { blockRail } from './parksideCollegePlan'
import { band, gabled, schoolLight } from './schoolParts'
import { slope } from './wesleyCourt'

// The red brick block of Parkside College at the end of Melbourne Place, with its ribbed
// stack, and the sports hall between the college and the houses of Parkside.
// Block: https://www.geograph.org.uk/photo/3820957 (26 October 2013) and /7527436
// (28 June 2023). Hall: /5781321 (10 February 2018) and /6445752 (27 October 2018).
// Roofs follow the 2022 height survey. The sides that no photograph shows are estimates.
const stone = 'stone:#b9aa94',
  board = '#dcd6c8'

/** Tall white window with small panes, below a flat arch, over a stone sill. */
const tall = (k: Kit, o: Opening) => {
  const lights = o.w > 1.4 ? 2 : 1
  schoolLight(k, o, {
    lights,
    across: o.w > 0.8 ? 3 : 2,
    rows: Math.round((o.head - o.sill) / 0.42),
    rails: o.head - o.sill > 2 ? [0.6] : [],
    sill: stone,
  })
  if (o.head < 5.7) flatArch(k, o, 0.32, 0.02, 'brick:#a14f3f')
}

export function collegeBlock(k: Kit, site: Feature) {
  onFront(k, site, 0, (w, base, grade) => {
    const deep = 7.8,
      e = 6.12,
      cut = { l: 8.3, r: 10.3 }
    const low = (x: number, wide: number) => opening(x, wide, 0.95, 3.3, 0.14),
      high = (x: number, wide: number, top = 5.96) => opening(x, wide, 4.12, top, 0.14)
    // The window right of the stack runs up through the eaves.
    const right = [low(9.3, 1.85), opening(9.3, 1.85, 4.02, 6.9, 0.14)]
    gabled(
      k,
      base,
      [
        [0, e],
        [cut.l, e],
        [cut.l + 0.001, 7.02],
        [cut.r, 7.02],
        [cut.r + 0.001, e],
        [w, e],
      ],
      red,
      [low(3.4, 1.85), high(3.4, 1.85), ...right, low(12.15, 1), opening(12.15, 1, 4.55, 5.9, 0.14)]
    )
    for (const o of [
      low(3.4, 1.85),
      high(3.4, 1.85),
      ...right,
      low(12.15, 1),
      opening(12.15, 1, 4.55, 5.9, 0.14),
    ])
      tall(k, o)
    const end = [
      ...[1.45, 6.3].flatMap((x) => [low(x, 0.75), high(x, 0.75)]),
      low(3.85, 1.35),
      high(3.85, 1.35),
    ]
    brick(k, [w, 0], [w, -deep], base, e, red, end, (o) => tall(k, o))
    brick(
      k,
      [w, -deep],
      [0, -deep],
      base,
      e,
      red,
      [...[2.2, 5.4, 9, 12.2].flatMap((x) => [low(x, 1.35), high(x, 1.35)])],
      (o) => tall(k, o)
    )
    brick(k, [0, -deep], [0, 0], base, e, red, [high(2.2, 1), high(5.6, 1), low(5.6, 1)], (o) => tall(k, o))
    for (const [a, b] of [
      [
        [0, 0],
        [w, 0],
      ],
      [
        [w, 0],
        [w, -deep],
      ],
      [
        [w, -deep],
        [0, -deep],
      ],
      [
        [0, -deep],
        [0, 0],
      ],
    ] as [Vec2, Vec2][])
      band(k, a, b, 0.2, 0.75, 0.04, plinth)
    // Pale vents between the floors, and two dark lamps.
    for (const x of [3.4, 9.3, 12.15]) vent(k, x)
    k.at(w, 0, -3.85, Math.PI / 2, () => vent(k, 0))
    for (const x of [11, 13.9]) k.box(x, 3.15, 0.12, 0.34, 0.2, 0.22, '#3a3533')
    downpipe(k, 13.55, 0, 0, 5.7, blue)
    k.at(w, 0, -deep + 0.35, Math.PI / 2, () => downpipe(k, 0, 0, 0, 5.8, blue))
    roof(k, w, deep, cut)
    chimney(k, base)
    // Tall railings before the front, with a stout post at the open gateway.
    const y = grade(7, 1)
    for (const [a, b] of blockRail.slice(1).map((q, i) => [blockRail[i], q])) railings(k, a, b, y, 1.85, 0.13)
  })
}
const vent = (k: Kit, x: number) => {
  k.box(x, 3.78, 0.02, 0.32, 0.52, 0.04, '#cdbfa6')
  for (let i = -2; i <= 2; i++) k.box(x, 3.78 + i * 0.09, 0.042, 0.24, 0.03, 0.01, '#8b7f6c')
}

/** Tiled hips that spread over boarded eaves, and the flat head of the tall window. */
function roof(k: Kit, w: number, d: number, cut: { l: number; r: number }) {
  const o = 0.5,
    e = 5.98,
    i = 0.5,
    y = 6.62
  const low: Point[] = [
      [-o, e, o],
      [w + o, e, o],
      [w + o, e, -d - o],
      [-o, e, -d - o],
    ],
    mid: Point[] = [
      [i, y, -i],
      [w - i, y, -i],
      [w - i, y, -d + i],
      [i, y, -d + i],
    ]
  for (let n = 0; n < 4; n++) {
    const m = (n + 1) % 4
    if (n) slope(k, tiles, low[n], low[m], mid[m], mid[n])
    k.rod(low[n][0], e - 0.03, low[n][2], low[m][0], e - 0.03, low[m][2], 0.065, blue, 6)
    k.rod(...low[n], ...mid[n], 0.09, tiles, 6)
  }
  // Leave the tall window clear at the front.
  for (const [a, b] of [
    [-o, cut.l],
    [cut.r, w + o],
  ])
    slope(k, tiles, [a, e, o], [b, e, o], [Math.min(b, w - i), y, -i], [Math.max(a, i), y, -i])
  for (const [a, b] of [
    [-o, cut.l],
    [cut.r, w + o],
  ])
    k.box((a + b) / 2, e - 0.02, o / 2, b - a, 0.04, o, board)
  k.box(w + o / 2, e - 0.02, -d / 2, o, 0.04, d + 2 * o, board)
  k.box(-o / 2, e - 0.02, -d / 2, o, 0.04, d + 2 * o, board)
  k.box(w / 2, e - 0.02, -d - o / 2, w, 0.04, o, board)
  const [p, q] = hip(k, [i, w - i, -i, -d + i], y, 9.62, tiles)
  k.rod(...p, ...q, 0.1, tiles, 6)
  for (const [n, t] of [p, q, q, p].entries()) k.rod(...mid[n], ...t, 0.09, tiles, 6)
  const c = (cut.l + cut.r) / 2,
    wide = cut.r - cut.l
  k.box(c, 6.5, -1.1, wide, 1.04, 2.2, 'metal:#8d9398')
  k.box(c, 7.06, -0.85, wide + 0.36, 0.09, 2.6, 'metal:#8d9398')
  k.box(c, 7.03, 0.47, wide + 0.4, 0.1, 0.09, blue)
}

/** Broad breast with sloping shoulders, a tall shaft with raised ribs, and three oversailing courses. */
function chimney(k: Kit, base: number) {
  const x = 6.35,
    proud = 0.5
  k.box(x, (base + 6.5) / 2, proud / 2, 1.75, 6.5 - base, proud, red)
  for (const s of both) k.box(x + s * 0.72, 6.62, -0.15, 0.62, 0.62, 1.1, red, 0, 0, s * -0.75)
  const [low, top, w, d, z] = [5.9, 12.1, 1.3, 1.02, -0.1]
  k.box(x, (low + top) / 2, z, w, top - low, d, red)
  const rib = 'brick:#a9604b'
  for (const u of [-0.42, 0, 0.42]) {
    k.box(x + u, 9.35, z, 0.17, 4.5, d + 0.1, rib)
    k.box(x, 9.35, z + u * 0.78, w + 0.1, 4.5, 0.15, rib)
  }
  for (const [y, o] of [
    [7.05, 0.14],
    [11.62, 0.1],
    [11.74, 0.18],
    [11.98, 0.1],
    [12.1, 0.2],
    [12.22, 0.28],
  ])
    k.box(x, y, z, w + o, 0.13, d + o, y > 12 ? 'brick:#a5533f' : rib)
  for (const s of both) k.cyl(x + s * 0.32, 12.5, z, 0.14, 0.17, 0.45, '#a5533f', 10)
}

/** The sports hall: dark brick with brown bands under low slates with deep eaves. */
export function collegeGym(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base) => {
    const wallTint = 'brick:#8d6053',
      stripe = 'brick:#5b463f',
      slates = 'slate:#7f848a',
      d = 13,
      e = 5.72
    const strips = (long: number, list: number[]): Opening[] =>
      list.flatMap((x) => [opening(x * long, 1.9, 3.75, 4.75, 0.12), opening(x * long, 1.9, 1.2, 2.1, 0.12)])
    const light = (o: Opening) => {
      if (o.sill < 0.3) {
        panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, blue)
        k.box(o.x, (o.sill + o.head) / 2, 0.02 - o.depth, 0.03, o.head - o.sill, 0.03, '#1f2d4d')
        return
      }
      houseSash(
        k,
        { ...o, x: o.x - o.w / 4, w: o.w / 2 },
        { columns: 1, rows: 1, glass: 'glass:#3a4650', trim: '#55483f' }
      )
      houseSash(
        k,
        { ...o, x: o.x + o.w / 4, w: o.w / 2 },
        { columns: 1, rows: 1, glass: 'glass:#3a4650', trim: '#55483f' }
      )
    }
    const side = (a: Vec2, b: Vec2, top: number, holes: Opening[] = []) => {
      brick(k, a, b, base, top, wallTint, holes, light, stripe)
      for (const y of top > 4 ? [0.45, 2.45, 3.45, 5.05] : [0.45, 2.45]) band(k, a, b, y, 0.23, 0.012, stripe)
    }
    side([0, 0], [w, 0], e, strips(w, [0.12, 0.31, 0.5, 0.69, 0.88]))
    side([w, 0], [w, -d], e, strips(d, [0.17, 0.5, 0.83]))
    side([w, -d], [0, -d], e)
    side([0, -d], [0, 0], e, [
      ...strips(d, [0.2, 0.8]),
      opening(6.5, 1.9, 0.05, 2.25, 0.2),
      opening(6.5, 1.9, 3.75, 4.75, 0.12),
    ])
    // Piers between the strips of windows on the long sides.
    for (const f of [0.02, 0.215, 0.405, 0.595, 0.785, 0.98]) k.box(f * w, 2.8, 0.09, 0.4, 5.8, 0.18, wallTint)
    const o = 0.85,
      y = 5.62,
      ridge = 8.12
    const rim: Point[] = [
      [-o, y, o],
      [w + o, y, o],
      [w + o, y, -d - o],
      [-o, y, -d - o],
    ]
    const p: Point = [5.6, ridge, -5.4],
      q: Point = [w - 5.4, ridge, -5.4]
    slope(k, slates, rim[0], rim[1], q, p)
    slope(k, slates, rim[2], rim[3], p, q)
    slope(k, slates, rim[3], rim[0], p)
    slope(k, slates, rim[1], rim[2], q)
    for (let i = 0; i < 4; i++) {
      const [a, b] = [rim[i], rim[(i + 1) % 4]]
      k.rod(a[0], y - 0.04, a[2], b[0], y - 0.04, b[2], 0.08, '#2c3f63', 4)
      k.rod(...a, ...(i === 0 || i === 3 ? p : q), 0.07, slates, 6)
    }
    k.tri([-o, y - 0.05, o], [w + o, y - 0.05, -d - o], [w + o, y - 0.05, o], '#7b6a5c')
    k.tri([-o, y - 0.05, o], [-o, y - 0.05, -d - o], [w + o, y - 0.05, -d - o], '#7b6a5c')
    // Raised slot along the ridge that lights and airs the hall.
    k.box(w / 2 + 0.2, 8.28, -5.5, 11, 0.8, 1.5, '#6a6f72')
    k.box(w / 2 + 0.2, 8.74, -5.5, 11.5, 0.1, 2, slates)
    // Two lower ranges behind it with a valley between them.
    const [l, r, far, s] = [1.5, w, -25.4, 3.25],
      v = 11.5
    const back = [0.2, 0.5, 0.8].map((f) => opening(f * (r - l), 1.9, 1.2, 2.1, 0.12))
    side(
      [r, -d],
      [r, far],
      s,
      [2.2, 6.2, 10.2].map((x) => opening(x, 1.9, 1.2, 2.1, 0.12))
    )
    side([l, far], [l, -d], s, [opening(3, 1.9, 1.2, 2.1, 0.12), opening(8.6, 1.8, 0.05, 2.2, 0.2)])
    side([r, far], [l, far], s, back)
    for (const [a, b, top] of [
      [l, v, 4.85],
      [v, r, 5.12],
    ]) {
      const c = (a + b) / 2,
        out = 0.35
      slope(
        k,
        slates,
        [a - (a === l ? out : 0), s, -d],
        [a - (a === l ? out : 0), s, far - out],
        [c, top, far - out],
        [c, top, -d]
      )
      slope(
        k,
        slates,
        [b + (b === r ? out : 0), s, far - out],
        [b + (b === r ? out : 0), s, -d],
        [c, top, -d],
        [c, top, far - out]
      )
      k.rod(c, top + 0.02, -d, c, top + 0.02, far - out, 0.07, slates, 6)
      gable(
        k,
        [b, far],
        [a, far],
        s,
        [
          [0, s],
          [(b - a) / 2, top - 0.05],
          [b - a, s],
        ],
        wallTint
      )
    }
    wall(k, [r, -d], [r, far], (long) =>
      k.rod(-long / 2, s - 0.03, 0.36, long / 2 + 0.3, s - 0.03, 0.36, 0.07, '#2c3f63', 4)
    )
    wall(k, [l, far], [l, -d], (long) =>
      k.rod(-long / 2 - 0.3, s - 0.03, 0.36, long / 2, s - 0.03, 0.36, 0.07, '#2c3f63', 4)
    )
  })
}
