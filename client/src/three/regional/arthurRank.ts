import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { inFront, pave, ridge } from './romseyLandmarkParts'
import { lid } from './romseyShopParts'
import {
  curtain,
  dark,
  door,
  downpipe,
  eaves,
  groundAt,
  lights,
  roofs,
  side,
  sidesOf,
  verge,
  white,
  type Body,
  type Eaves,
  type Opening,
  type Side,
} from './seymourParts'
import { hospice, inset, link, office, officeSize, reiss } from './seymourPlan'

// The former hospice round its garden court, the two ranges of its extension and the office block
// behind the hospital. Roofs follow the height survey of 11 December 2019. No photograph shows the
// walls, so bricks, doors and windows are estimates. See blocks/w134014619.ts.
const brick = coat('gault:#a08464'),
  tiles = coat('concrete:#574a3f'),
  cap = '#6b5d50',
  foot = -0.7,
  eave = 2.75,
  p = 0.5
const line: Eaves = { board: white, gutter: '#4a4541', soffit: '#d9d6cc', over: inset, high: 0.18 }
const window = (at: number, w = 1.5, i = 0, y = 0.85, h = 1.3): Opening => ({
  at,
  y,
  w,
  h,
  deep: 0.09,
  sill: 'stone:#b5a68e',
  fit: lights(w > 1.9 ? 3 : w > 1 ? 2 : 1, undefined, i % 3 === 1 ? curtain : dark),
})
const row = (from: number, to: number, n: number, w = 1.5, y?: number, h?: number) =>
  Array.from({ length: n }, (_, i) => window(from + ((to - from) * (i + 0.5)) / n, w, i, y, h))
const way = (at: number, w = 1.1): Opening => ({
  at,
  y: 0,
  w,
  h: 2.25,
  deep: 0.12,
  fit: door({ leaves: w > 1.5 ? 2 : 1, high: 2.05 }),
})
type More = (x: (place: number) => number, w: number) => void

const E = 29.08,
  N = 35.07
export function paintArthurRank(k: Kit, site: Feature) {
  const side = sidesOf(site)
  inFront(k, hospice, () => {
    const i = inset
    const wall = (face: Side, at: number, span: Vec2, gaps: Opening[] = [], more?: More, top = eave - 0.1) =>
      side(k, face, at, span, { foot, top, coat: brick, gaps }, more)
    const pipes =
      (...at: number[]): More =>
      (x) =>
        at.forEach((d) => downpipe(k, x(d), foot, eave, '#4a4541', i))
    wall('s', i, [i, 21 + i], [...row(0.8, 6.4, 2), ...row(9, 20.6, 4)], pipes(8.9))
    wall('w', i, [i, N - i], [...row(1, 15.6, 4), way(17.5), ...row(19.4, 34, 4)], pipes(8.6, 26.4))
    wall('n', N - i, [i, 21.13 + i], [...row(1, 9.4, 3), way(10.8), ...row(12.4, 20.6, 3)], pipes(10))
    wall('w', 21.13 + i, [N - i, 38.31 - i])
    wall('n', 38.31 - i, [21.13 + i, 29.8 - i], row(22, 29, 2))
    wall('e', 29.8 - i, [34.95 - i, 38.31 - i])
    wall('n', 34.95 - i, [29.8 - i, 35.32 - i], [window(32.4)])
    side(k, 'e', 35.32 - i, [26.49 + i, 34.95 - i], {
      foot,
      top: [
        [26.79, eave + 0.05],
        [30.72, 4.76],
        [34.65, eave + 0.05],
      ],
      coat: brick,
      gaps: [window(30.72, 2.1)],
    })
    wall('s', 26.49 + i, [E - i, 35.32 - i], [window(32, 1.5)])
    wall('e', E - i, [0.6, 26.49 + i], [...row(1.4, 13, 4), way(15.5, 2), ...row(18, 26, 3)], pipes(7.2, 17.6))
    wall('w', 21 + i, [i - 5.5, i], [window(-2.6, 1.1)])
    // Taller corner next to the extension.
    const crest = 26.32
    side(k, 's', i - 5.5, [21 + i, E - i], {
      foot,
      top: [
        [21 + i, eave],
        [24.6, 4.5],
        [24.6, 6],
        [crest, 7],
        [E - i, 5.65],
      ],
      coat: brick,
      gaps: [way(25.8), window(27.6, 1.1, 1, 3.6, 1.2)],
    })
    side(k, 'e', E - i, [i - 5.5, 0.6], {
      foot,
      top: 5.65,
      coat: brick,
      gaps: [window(-2.5, 1.5, 0, 3.6, 1.2), window(-2.5, 1.5, 1)],
    })
    side(k, 'w', 24.6, [i - 5.5, 0.6], { foot: 3.2, top: 6.05, coat: brick })
    side(k, 'n', 0.6, [24.6, E - i], {
      foot: 2.6,
      top: [
        [24.6, 6],
        [crest, 7],
        [E - i, 5.65],
      ],
      coat: brick,
    })
    // Court.
    const c = [15.95, 19.6, 20.76] as const
    wall(
      'e',
      15.65 - i,
      [8.25 - i, 26.3 + i],
      [...row(9, 16, 2, 1.8), way(17.4, 1.7), ...row(18.8, 26, 2, 1.8)]
    )
    wall('n', 8.25 - i, [15.65 - i, 20.76 + i], [window(18.2, 1.8)])
    wall('s', 26.3 + i, [15.65 - i, 20.76 + i], [window(18.2, 1.8)])
    wall('w', 19.33 + i, [10.15 - i, 24.28 + i], row(10.6, 24, 4, 1.8))
    wall('w', c[2] + i, [8.25 - i, 10.15])
    wall('w', c[2] + i, [24.28, 26.3 + i])
    wall('s', 10.15 - i, [19.33 + i, 20.76 + i])
    wall('n', 24.28 + i, [19.33 + i, 20.76 + i])

    const s = [eave, p] as [number, number]
    const flat = coat('felt:#8a8478')
    const bodies: Body[] = [
      { u: [0, 15.65], d: [0, N], slopes: { w: s, e: [eave, 0.58], s, n: s }, flat: [5, flat] },
      { u: [0, E], d: [0, 8.25], slopes: { w: s, e: s, s, n: s } },
      { u: [0, E], d: [26.3, N], slopes: { w: s, e: s, s, n: s } },
      { u: [19.33, E], d: [0, N], slopes: { w: s, e: s, s, n: s } },
      { u: [21.13, 29.8], d: [26.3, 38.31], slopes: { w: s, e: s, s, n: s } },
      { u: [24.2, 35.42], d: [26.49, 34.95], slopes: { s, n: s } },
      { u: [21, 24.62], d: [-5.6, 4], slopes: { w: s } },
      { u: [24.55, E], d: [-5.6, 0.68], slopes: { w: [5.98, 0.58], e: [5.5, 0.55] } },
      // Hood over the east door.
      { u: [26.8, 31.5], d: [13.6, 17.4], slopes: { s: [2.5, p], n: [2.5, p] } },
    ]
    roofs(k, bodies, tiles)
    const crown = (a: [number, number, number], b: [number, number, number]) => ridge(k, a, b, cap, 0.085)
    const mid = (19.33 + E) / 2,
      high = eave + (p * (E - 19.33)) / 2
    crown([mid, 0.7, high], [mid, 30.2, high])
    crown([25.46, 30.64, 4.92], [25.46, 33.98, 4.92])
    crown([crest, -5.6, 7.01], [crest, 0.68, 7.01])
    crown([24.95, 30.72, 4.86], [35.42, 30.72, 4.86])
    for (const [u, d, a, b] of [
      [0, 0, 1, 1],
      [0, N, 1, -1],
    ])
      crown([u, d, eave], [u + a * 4.1, d + b * 4.1, eave + 4.1 * p])
    crown([21.13, 38.31, eave], [25.46, 33.98, 4.92])
    crown([29.8, 38.31, eave], [25.46, 33.98, 4.92])
    for (const [face, at, span] of [
      ['s', 0, [0, 21]],
      ['w', 0, [0, N]],
      ['n', N, [0, 21.13]],
      ['w', 21.13, [N, 38.31]],
      ['n', 38.31, [21.13, 29.8]],
      ['e', 29.8, [34.95, 38.31]],
      ['n', 34.95, [29.8, 35.42]],
      ['s', 26.49, [E, 35.42]],
      ['e', E, [0.7, 26.49]],
      ['w', 21, [-5.6, 0]],
      ['e', 15.65, [8.25, 26.3]],
      ['n', 8.25, [15.65, 20.76]],
      ['s', 26.3, [15.65, 20.76]],
      ['w', 19.33, [10.15, 24.28]],
    ] as [Side, number, Vec2][])
      eaves(k, face, at, span, eave, line)
    eaves(k, 'e', E, [-5.6, 0.68], 5.5, line)
    verge(
      k,
      's',
      -5.6,
      [
        [21, eave + 0.02],
        [24.58, 4.54],
      ],
      white
    )
    verge(
      k,
      's',
      -5.6,
      [
        [24.55, 6],
        [crest, 7.03],
        [E, 5.52],
      ],
      white
    )
    verge(
      k,
      'n',
      0.68,
      [
        [24.55, 6],
        [crest, 7.03],
        [E, 5.52],
      ],
      white
    )
    verge(
      k,
      'e',
      35.42,
      [
        [26.49, eave + 0.02],
        [30.72, 4.88],
        [34.95, eave + 0.02],
      ],
      white
    )
    // Posts and board of the hood.
    verge(
      k,
      'e',
      31.5,
      [
        [13.6, 2.52],
        [15.5, 3.47],
        [17.4, 2.52],
      ],
      white
    )
    for (const d of [13.75, 17.25]) {
      const y = groundAt(k, site, [31.2, d])
      k.box(31.2, (y + 2.5) / 2, -d, 0.14, 2.5 - y, 0.14, '#6b5442')
      k.box(30.15, 2.45, -d, 2.6, 0.14, 0.1, white)
    }
    // Vent on the flat crown.
    k.box(9.3, 5.3, -12.7, 1.5, 0.6, 2.4, '#8d8f8c')
    paintLink(k)
  })
  return true
}

/** Low covered way to the extension. */
function paintLink(k: Kit) {
  const { u, d } = link
  const gaps = [-6.1, -3.9, -1.7].map((x, i) => window(x, 1.5, i))
  for (const [face, at] of [
    ['w', u[0]],
    ['e', u[1]],
  ] as const)
    side(k, face, at, d, { foot, top: 2.6, coat: brick, gaps })
  lid(
    k,
    [
      [u[0] - 0.12, d[0]],
      [u[1] + 0.12, d[0]],
      [u[1] + 0.12, d[1]],
      [u[0] - 0.12, d[1]],
    ],
    2.64,
    '#7d7a74'
  )
  for (const [face, at] of [
    ['w', u[0] - 0.12],
    ['e', u[1] + 0.12],
  ] as const)
    eaves(k, face, at, d, 2.66, { board: white, gutter: '', over: 0.12, high: 0.2 })
}

/** The open court is a hole in the roofs, with a small tree at its north end. */
export function paintCourt(k: Kit, site: Feature) {
  inFront(k, hospice, () => {
    pave(k, [15.4, 19.6], [8, 26.6], 'flags:#b9b1a1')
    pave(k, [19.55, 20.9], [8, 10.1], 'flags:#b9b1a1')
    pave(k, [19.55, 20.9], [24.3, 26.6], 'flags:#b9b1a1')
    const y = groundAt(k, site, [17.4, 21.5])
    k.at(0, y, 0, 0, () => {
      k.box(17.4, 0.12, -21.3, 2, 0.3, 5.6, '#6d5b47')
      k.cyl(17.4, 2.2, -22.3, 0.09, 0.15, 4.2, '#6f6250', 8)
      for (const [u, h, d, r] of [
        [17.4, 5.2, 22.3, 1.5],
        [17.9, 4.5, 21.5, 1.15],
        [16.9, 4.7, 23, 1.2],
        [17.3, 6.3, 22.5, 1],
      ])
        k.ball(u, h, -d, r, r * 0.9, r, 'foliage:#7b9a55')
      for (const d of [19, 20.1, 24]) k.ball(17.4, 0.55, -d, 0.75, 0.5, 0.6, 'foliage:#5e8148')
      k.box(16.3, 0.44, -12.5, 0.5, 0.06, 1.5, '#8a6f52')
      for (const d of [11.95, 13.05]) k.box(16.3, 0.2, -d, 0.42, 0.42, 0.07, '#5b5248')
    })
  })
  return true
}

export function paintReissCentre(k: Kit, site: Feature) {
  const side = sidesOf(site)
  inFront(k, hospice, () => {
    const i = inset,
      [w, m, e] = reiss.u,
      [s, f, n] = reiss.d
    const north = -8.15
    const wall = (face: Side, at: number, span: Vec2, gaps: Opening[] = [], top = eave - 0.1, more?: More) =>
      side(k, face, at, span, { foot, top, coat: brick, gaps }, more)
    const pipe =
      (at: number, high: number): More =>
      (x) =>
        downpipe(k, x(at), foot, high, '#4a4541', i)
    // Ward of one storey to the west.
    wall(
      's',
      f + i,
      [w + i, m + i],
      [...row(-1.4, 11.6, 4), way(12.8, 1.7), ...row(14.4, 20, 2)],
      undefined,
      pipe(5.2, eave)
    )
    wall('n', n - i, [w + i, m + i], [...row(-1.4, 6.2, 2), ...row(9.4, 20, 3)], undefined, pipe(1.6, eave))
    wall('w', w + i, [f + i, n - i], row(f + 1, n - 1, 2))
    // Range of two storeys to the east.
    const lo = 5,
      hi = 5.32,
      crest = 25.76,
      top = 7.65
    const upper = (from: number, to: number, count: number) => row(from, to, count, 1.5, 3.55, 1.2)
    wall('e', e - i, [s + i, north - i], [...row(-26, -9, 5), ...upper(-26, -9, 5)], hi - 0.05, pipe(-15.9, hi))
    wall('w', m + i, [s + i, f + i], [...row(-26, -19.4, 2), ...upper(-26, -19.4, 2)], lo - 0.05)
    side(k, 'w', m + i, [f + i, north - i], { foot: 2.6, top: lo + 0.05, coat: brick })
    side(k, 'e', m + i, [north - i, n - i], { foot, top: eave, coat: brick })
    wall(
      's',
      s + i,
      [m + i, e - i],
      [way(25.2, 1.7), window(22.4), window(28, 1.5, 1), ...upper(21.2, 29.2, 3)],
      lo - 0.05
    )
    side(k, 'n', north - i, [m + i, e - i], {
      foot,
      top: [
        [m + i, lo + 0.1],
        [crest, top - 0.05],
        [e - i, hi + 0.1],
      ],
      coat: brick,
      gaps: [window(23, 1.1, 0, 3.55, 1.2)],
    })
    const slope = [eave - 0.15, 0.5] as [number, number]
    roofs(
      k,
      [
        { u: [m, e], d: [s, north], slopes: { w: [lo, 0.49], e: [hi, 0.53], s: [lo, 0.62] } },
        { u: [w, crest], d: [f, n], slopes: { s: slope, n: slope, w: slope } },
      ],
      tiles
    )
    const mid = (f + n) / 2,
      high = slope[0] + ((n - f) / 2) * 0.5
    ridge(k, [w + (n - f) / 2, mid, high], [m, mid, high], cap, 0.085)
    for (const d of [f, n]) ridge(k, [w, d, slope[0]], [w + (n - f) / 2, mid, high], cap, 0.08)
    ridge(k, [crest, s + (top - lo) / 0.62, top], [crest, north, top], cap, 0.085)
    ridge(k, [m, s, lo], [crest, s + (top - lo) / 0.62, top], cap, 0.08)
    ridge(k, [e, s, lo], [crest, s + (top - lo) / 0.62, top], cap, 0.08)
    eaves(k, 's', f, [w, m], slope[0], line)
    eaves(k, 'n', n, [w, m], slope[0], line)
    eaves(k, 'w', w, [f, n], slope[0], line)
    eaves(k, 'e', e, [s, north], hi, line)
    eaves(k, 'w', m, [s, north], lo, line)
    eaves(k, 's', s, [m, e], lo, line)
    verge(
      k,
      'n',
      north,
      [
        [m, lo + 0.02],
        [crest, top + 0.03],
        [e, hi + 0.02],
      ],
      white
    )
    k.box(24.3, 7.15, 14.6, 0.5, 0.7, 0.5, '#8d8f8c')
  })
  return true
}

/** Slim block of one tall storey. Gault and slate follow the old wards beside it. */
export function paintOffice(k: Kit, site: Feature) {
  const side = sidesOf(site)
  inFront(k, office, () => {
    const { w, d } = officeSize,
      i = inset,
      gault = coat('gault:#a49a78'),
      stone = coat('gault:#d5cbb0'),
      slates = coat('slate:#70747a'),
      low = 4.3,
      pitch = 0.52,
      top = low + (pitch * d) / 2,
      base = low + pitch * i
    const sash = (at: number, k0 = 0): Opening => ({
      at,
      y: 0.95,
      w: 1.05,
      h: 2.2,
      deep: 0.11,
      head: stone,
      high: 0.26,
      sill: 'stone:#c9bfa8',
      fit: lights(2, 0.5, k0 % 3 ? dark : curtain),
    })
    const entry: Opening = {
      at: 9.04,
      y: 0,
      w: 1.1,
      h: 2.75,
      deep: 0.12,
      head: stone,
      high: 0.26,
      fit: door({ solid: true, paint: '#33506e', high: 2.1 }),
    }
    const more: More = (x, long) => {
      k.box(long / 2, 0.32, 0.02, long, 0.09, 0.05, stone.tint)
      for (const u of [0.6, w - 0.6]) downpipe(k, x(u), foot, low, '#2f3133', i)
    }
    const bays = [2, 4.35, 6.7, 11.4, 13.75, 16.1]
    const ground = { foot, top: base, coat: gault }
    side(k, 's', i, [i, w - i], { ...ground, gaps: [...bays.map(sash), entry] }, more)
    side(
      k,
      'n',
      d - i,
      [i, w - i],
      { ...ground, gaps: [2, 4.35, 6.7, 9.04, 11.4, 13.75, 16.1].map(sash) },
      more
    )
    const gable: Vec2[] = [
      [i, base],
      [d / 2, top],
      [d - i, base],
    ]
    side(k, 'e', w - i, [i, d - i], { ...ground, top: gable, gaps: [2.4, 4.8].map(sash) })
    side(k, 'w', i, [i, d - i], { ...ground, top: gable, gaps: [2.4, 4.8].map(sash) })
    roofs(k, [{ u: [0.1, w - 0.1], d: [0, d], slopes: { s: [low, pitch], n: [low, pitch] } }], slates)
    ridge(k, [0.1, d / 2, top], [w - 0.1, d / 2, top], '#6b5750')
    const dress = { board: '#4b4a47', gutter: '#2f3133', soffit: '#8b887d', over: i, high: 0.14 }
    eaves(k, 's', 0, [0.1, w - 0.1], low, dress)
    eaves(k, 'n', d, [0.1, w - 0.1], low, dress)
    for (const [face, at] of [
      ['e', w - 0.1],
      ['w', 0.1],
    ] as const)
      verge(
        k,
        face,
        at,
        [
          [0, low],
          [d / 2, top + 0.02],
          [d, low],
        ],
        '#4b4a47',
        0.18,
        0.04
      )
  })
  return true
}
