import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { downpipe, ground, onLine, plane, side, type Item } from '../regional/catharineParts'
import { onEdge, type Site } from '../regional/gwydirParts'
import { dutch } from '../regional/hollandPlan'
import { coat, dim, face, panel, shaded, sheet, type Point } from '../regional/homeFinish'
import { vergeLine } from '../regional/rossParts'
import { menuPanel, planter, trailingVine } from '../regional/millTenisonDisplays'
import { bakes, espresso } from './botolphCoffee'
import { bistro, counter } from './displayJoinery'
import { cornerRoom, glass as shopGlass, pendant, settle } from './petersfieldBars'
import type { BuildingDetail } from './types'

// Dutch's Corner, two shops below six flats, by CDC Studio for HTS Estates, 2022. The
// name is that of the food and motor business of the Holland family on this corner.
// Fronts: John Sutton, 9 December 2022, https://www.geograph.org.uk/photo/7359847
// East end: the same, 2 June 2022, https://www.geograph.org.uk/photo/7189905 and
// 4 May 2022, https://www.geograph.org.uk/photo/7164214
// Heights and the side to Ross Street: elevations and a picture of the finished shell
// on https://cdcstudio.co.uk/projects/dutchs-corner, scaled by the figure in the drawing.
// The back is only on the architect's view from above, so its openings are estimates.
const brick = coat('brick:#8b6352'),
  slate = coat('slate:#474b52'),
  felt = coat('felt:#6d7072'),
  zinc = '#4c5055',
  cream = '#dcd6c6',
  white = '#e6e3d9',
  black = '#232528',
  day = 'glass:#708580',
  dusk = 'glass:#41504f'
const [W, B, C, D, E, F] = dutch.x,
  [one, two, three, four] = dutch.front,
  { recess } = dutch
/** Level of all ridges, and the slope of the roofs on the street. */
const R = 9.45,
  slope = 0.8
/** Eaves of the four bays. */
const eaves = [6.8, 7.3, 7.3, 6.5],
  ridges = [one, two, three, four].map((z, i) => z - (R - eaves[i]) / slope)
/** Dormers: from, to, top. */
const dormers: [number, number, number][] = [
  [3.05, B, 8.5],
  [9.35, C, 8.8],
  [D, 17.45, 8.8],
  [E, 22.05, 8.5],
]
/** Gable to Ross Street and the wing beside it. */
const back = { eaves: 6.57, from: 4.7, wing: 7.4, apex: 3.75 },
  terrace = 3.2,
  roof = 6.4,
  cheek = 21.9
const bands: [number, typeof brick][] = [
  [6.57, brick],
  [8.8, brick],
  [99, brick],
]

type Pane = {
  /** Upright bars, in metres from the left. */
  bars?: number[]
  /** Bar across. */
  rail?: number
  /** Blank panels: height of the one below the glass and of the one above. */
  foot?: number
  head?: number
  /** Blank panel at the left side. */
  left?: number
  deep?: number
  glass?: string
  blind?: number
}
/** Glass in a deep pale frame, which lines the whole opening. */
function pane(
  k: Kit,
  [l, r]: Vec2,
  [y0, y1]: Vec2,
  { bars = [], rail, foot = 0, head = 0, left = 0, deep = 0.17, glass = day, blind = 0 }: Pane = {}
) {
  // Just inside the brick of the opening, so that the two faces do not meet.
  const f = 0.075,
    [w, h] = [r - l - 0.01, y1 - y0 - 0.01],
    [x, y] = [(l + r) / 2, (y0 + y1) / 2],
    z = 0.012 - deep / 2
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - f / 2), y, z, f, h, deep + 0.03, cream)
    k.box(x, y + t * (h / 2 - f / 2), z, w - 2 * f, f, deep + 0.03, cream)
  }
  const [a, b, c, d] = [l + f + left, r - f, y0 + f + foot, y1 - f - head]
  if (left) k.box(l + f + left / 2, y, -deep + 0.02, left, h - 2 * f, 0.05, dim(cream, 0.93))
  if (foot) k.box((a + b) / 2, y0 + f + foot / 2, -deep + 0.05, b - a, foot, 0.06, dim(cream, 0.95))
  if (head) k.box((a + b) / 2, y1 - f - head / 2, -deep + 0.09, b - a, head, 0.09, dim(cream, 0.97))
  sheet(k, a, b, c, d, -deep + 0.012, glass)
  if (blind) sheet(k, a, b, d - blind, d, -deep + 0.018, 'glass:#aab5a9')
  const s = 0.05
  for (const t of [a + s / 2, b - s / 2]) k.box(t, (c + d) / 2, -deep + 0.035, s, d - c, 0.05, white)
  for (const t of [c + s / 2, d - s / 2]) k.box((a + b) / 2, t, -deep + 0.035, b - a - 2 * s, s, 0.05, white)
  for (const t of bars) k.box(l + t, (c + d) / 2, -deep + 0.037, 0.06, d - c - 2 * s, 0.055, white)
  if (rail) k.box((a + b) / 2, rail, -deep + 0.037, b - a - 2 * s, 0.06, 0.055, white)
}
const window = (from: number, to: number, low: number, top: number, more: Pane = {}): Item => ({
  from,
  to,
  low,
  top,
  deep: more.deep ?? 0.17,
  paint: (k, o) => pane(k, [o.x - o.w / 2, o.x + o.w / 2], [o.low, o.top], more),
})
/** Shallow field of the same brick beside a window. */
const field = (from: number, to: number, low: number, top: number): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.11,
  paint: (k, o) => panel(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -o.deep, shaded(brick, 0.9)),
})
/** Field that goes down to the pavement, beside a shop window. */
const pier = (from: number, to: number, top: number): Item => ({
  ...field(from, to, 0, top),
  low: undefined,
  paint: (k, o) => panel(k, o.x - o.w / 2, o.x + o.w / 2, o.low - 0.1, o.top, -o.deep, shaded(brick, 0.88)),
})
/** Shop window from the pavement to a pale board for the name. */
const shop = (from: number, to: number, top: number, bars: number[] = []): Item => ({
  from,
  to,
  top,
  deep: 0.2,
  paint: (k, o) => {
    pane(k, [o.x - o.w / 2, o.x + o.w / 2], [o.low, o.top], {
      bars,
      head: 0.36,
      deep: 0.2,
      glass: shopGlass,
    })
    k.box(o.x, o.low + 0.02, -0.02, o.w, 0.07, 0.3, '#a8a39a')
  },
})
const door = (from: number, to: number, top: number, more: Pane = {}): Item => ({
  from,
  to,
  top,
  deep: 0.18,
  paint: (k, o) => {
    const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
    pane(k, [l, r], [o.low, o.top], { rail: o.low + 2.15, deep: 0.18, ...more })
    k.box(r - 0.24, o.low + 1.05, -0.09, 0.03, 0.5, 0.05, '#b9bcba')
    k.box(o.x, o.low - 0.03, -0.02, o.w, 0.08, 0.32, '#a8a39a')
  },
})

/** Front of one bay with its dormer flush over the wall. */
function bay(k: Kit, s: Site, i: number, items: Item[], fittings?: (w: number) => void) {
  const [from, to] = [
      [W, B],
      [B, C],
      [D, E],
      [E, F],
    ][i],
    z = dutch.front[i],
    e = eaves[i],
    [a, b, top] = dormers[i],
    split = 6.2
  side(k, s, [from, z], [to, z], { tops: split, bands, items }, fittings)
  k.at(from, 0, z, 0, () => {
    const [l, r] = [a - from, b - from],
      w = to - from
    if (l > 0.01) panel(k, 0, l, split, e, 0, brick)
    if (r < w - 0.01) panel(k, r, w, split, e, 0, brick)
    // Dormer: brick round a square window.
    const [x0, x1, y0, y1] = [l + 0.24, r - 0.24, split + 0.24, top - 0.2]
    panel(k, l, x0, split, top, 0, brick)
    panel(k, x1, r, split, top, 0, brick)
    panel(k, x0, x1, split, y0, 0, brick)
    panel(k, x0, x1, y1, top, 0, brick)
    pane(k, [x0, x1], [y0, y1], { bars: i === 1 ? [] : [(x1 - x0) * 0.5], blind: i % 2 ? 0 : 0.5 })
    // Its flat top, and the open cheek above the slates.
    const deep = (top - e) / slope,
      flat: Point[] = [
        [l, top, 0],
        [r, top, 0],
        [r, top, -deep],
        [l, top, -deep],
      ]
    face(
      k,
      flat,
      felt,
      flat.map(([x, , d]): Vec2 => [x, -d])
    )
    k.box((l + r) / 2, top + 0.02, -0.03, r - l + 0.05, 0.07, 0.1, black)
    for (const x of [l, r]) k.box(x, top + 0.02, -deep / 2, 0.08, 0.07, deep, black)
    for (const [x, open] of [
      [l, l > 0.01],
      [r, r < w - 0.01],
    ] as const) {
      if (!open) continue
      const t: Point[] = [
        [x, e, 0],
        [x, top, 0],
        [x, top, -deep],
      ]
      face(
        k,
        t,
        shaded(brick, 0.92),
        t.map(([, y, d]): Vec2 => [-d, y])
      )
    }
    // Gutter in front of the slates.
    for (const [p, q] of [
      [0, l],
      [r, w],
    ])
      if (q - p > 0.05) k.box((p + q) / 2, e + 0.03, 0.05, q - p, 0.12, 0.13, black)
  })
  // Slates beside the dormer, and behind its flat top.
  const at = (x: number, d: number): Point => [x, e + d * slope, z - d],
    run = (R - e) / slope,
    d0 = (top - e) / slope
  const strip = (p: number, q: number, d: number) => {
    if (q - p > 0.01) plane(k, s, slate, e, at(p, d), at(q, d), at(q, run), at(p, run))
  }
  strip(from, a, 0)
  strip(a, b, d0)
  strip(b, to, 0)
}
/** Upright face in the plane x = X from points of depth and height. */
function across(k: Kit, x: number, points: Vec2[], tint: string) {
  for (let i = 2; i < points.length; i++) {
    const [a, b, c] = [points[0], points[i - 1], points[i]].map(([z, y]): Point => [x, y, z])
    k.tri(a, b, c, tint)
  }
}

// The shop wraps the step between the first two bays. The photographs of
// the shell predate occupation. The café and refill fittings are inferred.
// https://www.htsestates.co.uk/news/welcome-cafe-imperfect-impact-2
function impact(k: Kit, s: Site) {
  const floor = s.grade(B + 1, two + 0.35) + 0.03
  k.at(0, floor, 0, 0, () => {
    const ceiling = 2.84 - floor,
      sage = '#496e5e',
      wood = '#b99165'
    cornerRoom(
      k,
      [
        [0.52, one - 0.09],
        [B + 0.05, one - 0.09],
        [B + 0.05, two - 0.09],
        [C - 0.39, two - 0.09],
        [C - 0.39, 7.76],
        [0.52, 7.76],
      ],
      3,
      ceiling,
      '#e4dcc3',
      '#b49c7c'
    )
    k.at(3.12, 0, 7.9, 0, () => settle(k, 4.1, sage))
    for (const x of [2.22, 4.27]) {
      k.at(x, 0, 10.9, 0.24, () => bistro(k, wood, '#bb734d'))
      pendant(k, x, 10.9, ceiling, '#bd8c51')
      planter(k, x - 0.12, 0.75, 10.9, 0.058, 1)
    }
    // The taller plants sit behind the jambs and leave the door clear.
    planter(k, 1.16, 0, 11.36, 0.157, 0, 1.19)
    planter(k, 10.95, 0, 14.45, 0.191, 1, 1.28)
    k.at(8.75, 0, 13.99, 0, () => bistro(k, wood, sage))
    k.at(9.36, 0, 11.52, 0, () => counter(k, 4.22, sage, wood))
    k.at(9.46, 0.94, 11.52, 0, () => espresso(k, '#e8dfc8'))
    k.at(8.07, 0.94, 11.52, 0, () => bakes(k))
    for (const x of [8.27, 9.68, 10.97]) pendant(k, x, 11.67, ceiling, sage)
    // Bulk dry goods in jars with wooden lids, on the end wall.
    k.at(11.74, 0, 13.06, -Math.PI / 2, () => {
      for (let j = 0; j < 3; j++) {
        const y = 0.79 + j * 0.424
        k.box(0, y - 0.023, 0.158, 1.88, 0.046, 0.303, wood)
        for (let i = 0; i < 7; i++) {
          const x = (i - 3) * 0.25,
            hue = ['#e5bd79', '#ba653d', '#814a37', '#8f9755'][(i + j) % 4]
          k.cyl(x, y + 0.134, 0.145, 0.097, 0.096, 0.268, hue, 8)
          k.cyl(x, y + 0.285, 0.145, 0.101, 0.101, 0.034, wood, 8)
          k.box(x, y + 0.139, 0.241, 0.128, 0.08, 0.012, cream)
        }
      }
    })
    k.box(9.38, 1.01, 9.37, 4.48, 2.02, 0.09, '#d7cdb8')
    for (const x of [8.53, 10.26]) menuPanel(k, x, 1.67, 9.45, 1.55, sage)
    k.box(9.38, 2.05, 9.45, 4.56, 0.06, 0.32, wood)
    for (const x of [7.44, 11.3]) {
      planter(k, x, 2.08, 9.49, 0.118, 0)
      trailingVine(k, x, 2.22, 9.66, 1)
    }
  })
}

function fronts(k: Kit, s: Site) {
  // First bay: a shop window and a wide window, both beside fields of brick.
  bay(
    k,
    s,
    0,
    [
      pier(0.3, 1.25, 2.85),
      shop(1.25, 5.05, 2.85, [1.9]),
      field(0.3, 0.72, 3.2, 5.75),
      window(0.72, 3.1, 3.2, 5.75, { left: 0.5, deep: 0.2, glass: dusk }),
    ],
    (w) => {
      downpipe(k, 0.12, s.grade(W + 0.12, one + 0.1), 6.75, 0.07, black)
      k.box(w - 0.12, 1.5, 0.02, 0.02, 0.02, 0.02, black)
    }
  )
  // Second bay: door on the left of the shop.
  bay(
    k,
    s,
    1,
    [
      door(0.5, 1.5, 2.85, { glass: shopGlass }),
      shop(1.75, 5.35, 2.85),
      pier(5.35, 6.45, 2.85),
      window(0.45, 1.75, 3.35, 5.75, { bars: [0.65], glass: dusk }),
      field(1.75, 4.15, 3.35, 5.75),
      window(5.3, 6.25, 3.35, 5.75, { rail: 4.25, blind: 0.9 }),
    ],
    () => downpipe(k, 0.1, s.grade(B + 0.1, two + 0.1), 7.2, 0.07, '#c9cbc8')
  )
  // Third and fourth bay: flats.
  bay(k, s, 2, [
    window(0.5, 2.75, 0.95, 2.85, { bars: [1.55], blind: 1.7 }),
    field(2.75, 4.35, 0.95, 2.85),
    window(3.2, 4.25, 3.35, 5.75, { rail: 4.3, foot: 0.12, blind: 0.8 }),
  ])
  bay(
    k,
    s,
    3,
    [
      door(0.45, 1.5, 2.85, { bars: [0.75] }),
      window(2.75, 3.4, 1.2, 2.85, { glass: dusk }),
      window(3.95, 4.7, 3.2, 5.75, { foot: 1 }),
    ],
    () => {
      // Bell plate and lamp at the door.
      k.box(1.78, 1.55, 0.02, 0.18, 0.44, 0.03, '#5a5d5f')
      k.box(1.78, 2.25, 0.05, 0.1, 0.2, 0.1, black)
      downpipe(k, 5.65, s.grade(F - 0.15, four + 0.1), 6.45, 0.07, black)
    }
  )
  // Wall between the second and the third bay, with the door to the flats, and glass set back above it.
  side(
    k,
    s,
    [C, recess],
    [D, recess],
    {
      tops: 6.12,
      bands,
      items: [
        {
          from: 0.05,
          to: 1.4,
          top: 2.8,
          deep: 0.22,
          paint: (k, o) => {
            const z = -o.deep
            pane(k, [o.x - o.w / 2, o.x + o.w / 2], [o.low, o.top], {
              deep: 0.22,
              rail: o.low + 2.2,
              glass: 'glass:#2f393b',
            })
            // Dark leaf with rows of small lights.
            k.box(o.x, o.low + 1.08, z + 0.05, 1.05, 2, 0.05, '#2b2e30')
            for (let i = 0; i < 6; i++)
              for (let j = 0; j < 7; j++)
                if ((i + j) % 2)
                  sheet(
                    k,
                    o.x - 0.42 + i * 0.15,
                    o.x - 0.36 + i * 0.15,
                    o.low + 0.75 + j * 0.15,
                    o.low + 0.84 + j * 0.15,
                    z + 0.077,
                    '#cfd2cc'
                  )
          },
        },
        window(1.45, 2.62, 3.35, 5.75, { bars: [0.6], glass: dusk }),
      ],
    },
    (w) => {
      k.box(w / 2, 6.15, -0.22, w, 0.07, 0.5, '#c9c2b2')
      k.box(2.05, 1.5, 0.015, 0.34, 0.24, 0.02, '#8f9291')
    }
  )
  const glass = recess - 0.5
  k.at(C, 0, glass, 0, () => {
    const w = D - C
    pane(k, [0, w], [6.15, 8.95], { bars: [w / 2], glass: dusk, deep: 0.1 })
    k.box(w / 2, (8.95 + R) / 2 + 0.02, -0.03, w, R - 8.95 + 0.04, 0.14, '#8d8a80')
  })
}

function flanks(k: Kit, s: Site) {
  // Gable to Ross Street with the lower wing on its left.
  side(
    k,
    s,
    [W, 0],
    [W, one],
    {
      tops: [
        [0, back.eaves],
        [back.from, back.eaves],
        [ridges[0], R],
        [one, eaves[0]],
      ],
      bands,
      items: [
        window(2.35, 3.95, 0.12, 2.3, { glass: '#d9d8d2' }),
        window(9.15, 9.85, 0.2, 2.85, { glass: dusk }),
        window(1.3, 2.35, 3.2, 5.75, { rail: 4.1 }),
        window(7.35, 8.65, 3.2, 5.75, { rail: 4.1, blind: 0.6 }),
        window(7.95, 8.85, 6.85, 8.45, { glass: dusk }),
      ],
    },
    () => {
      vergeLine(
        k,
        [
          [back.from, back.eaves + 0.03],
          [ridges[0], R + 0.03],
          [one, eaves[0] + 0.03],
        ],
        '#34373c',
        0.03
      )
      k.box(back.from / 2, back.eaves + 0.02, 0.05, back.from, 0.12, 0.13, black)
      downpipe(k, back.from + 0.05, s.grade(W - 0.1, back.from), back.eaves, 0.07, black)
      for (const x of [6.4, 10.9]) k.box(x, 6.05, 0.05, 0.12, 0.12, 0.1, '#8f8f8a')
      // Street name on the corner, as on the board beside it.
      k.box(1.95, 2.8, 0.05, 0.1, 0.2, 0.1, black)
    }
  )
  // West side of the second bay, over the first.
  const verge = (z: number, i: number): Vec2[] => [
    [Math.max(0, z), R],
    [z + (R - eaves[i]) / slope, eaves[i]],
  ]
  side(k, s, [B, ridges[0]], [B, two], {
    tops: [[0, R], ...verge(ridges[1] - ridges[0], 1)],
    bands,
  })
  // Its east side, with the dormer flush, and the west side of the third bay.
  const glass = recess - 0.5,
    d2 = (dormers[1][2] - eaves[1]) / slope,
    run2 = two - ridges[1]
  side(k, s, [C, two], [C, glass], {
    tops: [
      [0, dormers[1][2]],
      [d2, dormers[1][2]],
      [run2, R],
      [two - glass, R],
    ],
    bands,
  })
  side(k, s, [D, glass], [D, three], { tops: dormers[2][2], bands })
  // East side of the third bay, over the fourth.
  side(
    k,
    s,
    [E, three],
    [E, ridges[3]],
    {
      tops: [
        [0, eaves[2]],
        [three - ridges[2], R],
        [three - ridges[3], R],
      ],
      bands,
      items: [
        window(0.75, 1.75, 0.3, 2.85, { rail: 1.05, glass: dusk }),
        window(0.8, 1.75, 3.2, 5.75, { foot: 0.75, head: 0.3 }),
      ],
    },
    () =>
      vergeLine(
        k,
        [
          [0, eaves[2] + 0.03],
          [three - ridges[2], R + 0.03],
        ],
        '#34373c',
        0.03
      )
  )
  // Blank gable to No. 215.
  const run4 = four - ridges[3]
  side(
    k,
    s,
    [F, four],
    [F, 0],
    {
      tops: [
        [0, eaves[3]],
        [run4, R],
        [2 * run4, eaves[3]],
        [four, eaves[3]],
      ],
      bands: [
        [eaves[3], brick],
        [99, brick],
      ],
    },
    () =>
      vergeLine(
        k,
        [
          [0, eaves[3] + 0.03],
          [run4, R + 0.03],
          [2 * run4, eaves[3] + 0.03],
        ],
        '#34373c',
        0.03
      )
  )
}

/** Side to the car park. */
function rear(k: Kit, s: Site) {
  const { wing, apex } = back
  side(
    k,
    s,
    [wing, 0],
    [W, 0],
    {
      tops: [
        [0, back.eaves],
        [wing - apex, R],
        [wing - W, back.eaves],
      ],
      bands: [
        [back.eaves, brick],
        [99, brick],
      ],
      items: [
        window(0.9, 1.9, 0.05, 2.35, { glass: '#7e7f7b' }),
        window(4.2, 6.3, 3.2, 5.75, { bars: [1.05], glass: dusk }),
        window(3.2, 4.1, 7, 8.4, { glass: dusk }),
      ],
    },
    () => {
      vergeLine(
        k,
        [
          [0, back.eaves + 0.03],
          [wing - apex, R + 0.03],
          [wing - W, back.eaves + 0.03],
        ],
        '#34373c',
        0.03
      )
      // Rail before the wide window.
      k.box(5.25, 4.2, 0.05, 2.1, 0.05, 0.04, black)
      for (let i = 0; i <= 16; i++) k.box(4.22 + i * 0.129, 3.7, 0.05, 0.014, 1, 0.014, black)
    }
  )
  const rail = 7.05
  side(
    k,
    s,
    [F, 0],
    [wing, 0],
    {
      tops: rail,
      bands,
      items: [
        window(1.2, 2.6, 3.35, 5.5, { bars: [0.7] }),
        window(4.6, 5.6, 3.35, 5.5, { rail: 4.2 }),
        window(7.4, 9.5, 3.2, 5.6, { bars: [1.05], glass: dusk }),
        window(11.4, 12.4, 3.35, 5.5, { rail: 4.2 }),
        window(14.4, 16.2, 3.35, 5.5, { bars: [0.9] }),
        window(1.2, 2.6, 0.95, 2.5, { bars: [0.7] }),
        door(7.6, 8.75, 2.5, { glass: 'glass:#2f393b' }),
        window(10.9, 12.9, 0.95, 2.5, { bars: [1], blind: 0.8 }),
        door(14.6, 15.7, 2.5, { glass: dusk }),
      ],
    },
    (w) => {
      k.box(w / 2, rail + 0.03, -0.12, w, 0.07, 0.3, '#c9c2b2')
      for (const x of [3.6, 13.6]) downpipe(k, x, s.grade(F - x, -0.1), rail - 0.2, 0.07, black)
    }
  )
  // Top storey in dark metal, behind the terraces.
  k.at(cheek, 0, terrace, Math.PI, () => {
    const w = cheek - apex,
      foot = roof - 0.05
    const line: Point[] = [
      [0, foot, 0],
      [cheek - wing, foot, 0],
      [w, R, 0],
      [0, R, 0],
    ]
    k.tri(line[0], line[1], line[2], zinc)
    k.tri(line[0], line[2], line[3], zinc)
    for (let i = 1; i * 0.55 < cheek - wing; i++)
      k.box(i * 0.55, (foot + R) / 2, 0.012, 0.025, R - foot, 0.025, dim(zinc, 0.8))
    for (const x of [1.4, 5.1, 8.7, 12.2])
      k.at(x, 0, 0.03, 0, () =>
        pane(k, [0, 1.9], [foot + 0.12, 8.75], { bars: [0.95], glass: dusk, deep: 0.03 })
      )
    k.box(w / 2, R + 0.01, 0.03, w, 0.12, 0.12, '#34373b')
  })
  // Its east cheek above the last gable.
  const z4 = 2 * ridges[3] - four
  across(
    k,
    cheek,
    [
      [ridges[3], R],
      [terrace, R],
      [terrace, roof - 0.05],
      [z4, eaves[3]],
    ],
    zinc
  )
  for (let z = terrace + 0.5; z < ridges[3] - 0.3; z += 0.55) {
    const low = Math.max(roof, R - (ridges[3] - z) * slope)
    k.box(cheek + 0.012, (low + R) / 2, z, 0.025, R - low, 0.025, dim(zinc, 0.8))
  }
  k.box(cheek + 0.02, R + 0.01, (ridges[3] + terrace) / 2, 0.12, 0.12, ridges[3] - terrace, '#34373b')
}

function roofs(k: Kit, s: Site) {
  const { eaves: e, from, wing, apex } = back,
    z0 = ridges[0]
  // Wing: slates to both sides of a ridge that runs into the first gable.
  plane(k, s, slate, e, [W, e, 0], [W, e, from], [apex, R, z0], [apex, R, 0])
  plane(k, s, slate, e, [W, e, from], [apex, R, z0], [W, R, z0])
  plane(k, s, slate, e, [wing, e, 0], [wing, e, terrace], [apex, R, terrace], [apex, R, 0])
  k.rod(apex, R + 0.01, 0, apex, R + 0.01, terrace, 0.05, '#3a3d43', 6)
  k.rod(W, R + 0.01, z0, apex, R + 0.01, z0, 0.05, '#3a3d43', 6)
  // Slope behind the last gable.
  const z4 = ridges[3],
    n4 = 2 * z4 - four
  plane(k, s, slate, eaves[3], [cheek, eaves[3], n4], [F, eaves[3], n4], [F, R, z4], [cheek, R, z4])
  k.rod(cheek, R + 0.01, z4, F, R + 0.01, z4, 0.05, '#3a3d43', 6)
  // Flat roof between the ridges.
  const level = (x0: number, x1: number, a: number, b: number, y: number, paint = felt) => {
    const ring: Point[] = [
      [x0, y, b],
      [x1, y, b],
      [x1, y, a],
      [x0, y, a],
    ]
    face(
      k,
      ring,
      paint,
      ring.map(([x, , z]): Vec2 => [x, -z])
    )
  }
  const glass = recess - 0.5
  level(apex, B, terrace, z0, R)
  level(B, C, terrace, ridges[1], R)
  level(C, D, terrace, glass, R)
  level(D, E, terrace, ridges[2], R)
  level(E, cheek, terrace, z4, R)
  // Side of the flat roof beside the slates of the third bay.
  across(
    k,
    D,
    [
      [ridges[2], R],
      [glass, R],
      [glass, R - (glass - ridges[2]) * slope],
    ],
    zinc
  )
  for (const [x0, x1, z] of [
    [B, C, ridges[1]],
    [D, E, ridges[2]],
    [E, F, z4],
  ])
    k.box((x0 + x1) / 2, R + 0.02, z, x1 - x0, 0.07, 0.14, '#3a3d43')
  // Terraces.
  level(wing, F, 0, terrace, roof)
  level(cheek, F, terrace, n4, roof)
  // Lights in the slates: x, bay, distance up the slope.
  for (const [x, i] of [
    [7.6, 1],
    [18.55, 2],
  ]) {
    const d = 1.9,
      lean = Math.atan(slope)
    k.box(x, eaves[i] + d * slope + 0.04, dutch.front[i] - d, 1, 0.08, 1, '#2d3033', lean)
    k.box(x, eaves[i] + d * slope + 0.075, dutch.front[i] - d, 0.86, 0.03, 0.86, 'glass:#6f8496', lean)
  }
  {
    const rise = (R - e) / (apex - W),
      x = 1.95,
      y = e + (x - W) * rise
    k.box(x, y + 0.04, 2.6, 1.3, 0.08, 1.5, '#2d3033', 0, 0, Math.atan(rise))
    k.box(x, y + 0.075, 2.6, 1.14, 0.03, 1.36, 'glass:#6f8496', 0, 0, Math.atan(rise))
  }
  // Pipes on the flat roof.
  for (const [x, z] of [
    [13.7, 9],
    [16.2, 8.5],
    [20.5, 6.5],
  ]) {
    k.cyl(x, R + 0.22, z, 0.07, 0.07, 0.44, '#8b8e90', 8)
    k.cyl(x, R + 0.47, z, 0.12, 0.12, 0.07, '#77797b', 8)
  }
  k.box(9.6, R + 0.2, 8.2, 2.2, 0.4, 1.4, '#83878a')
}

function yard(k: Kit, s: Site) {
  if (k.scope === 'building') return
  const { screen, side: gate, court } = dutch,
    { x, wall, high } = screen
  // Flags from the stepped fronts to the back of the pavement, and the car park behind.
  const flags = 'flags:#aba69c'
  ground(k, 0.02, flags, [W, one], [B, one], [B, 18.3], [1.6, 15.9])
  ground(k, 0.02, flags, [B, two], [C, two], [C, 16.1], [B, 18.3])
  ground(k, 0.02, flags, [C, recess], [D, recess], [D, 15.3], [C, 16.1])
  ground(k, 0.02, flags, [D, three], [E, three], [E, 14.15], [D, 15.3])
  ground(k, 0.02, flags, [E, four], [F, four], [F, 12.3], [E, 14.15])
  ground(k, 0.014, 'asphalt:#8d8a87', [W, 0], [F, 0], [21.5, -9.9], [W, -9.9])
  terrain(k, () => {
    for (let i = 0; i <= 6; i++)
      k.box(3.4 + i * 2.6, 0.022, court.z - 2.65, 0.09, 0.006, 4.8, 'marking:#dcdad2')
  })
  ground(k, 0.02, 'flags:#aba69c', [F, gate.z], [gate.to, gate.z], [gate.to, 0], [F, 0])
  // Brick screen on Ross Street, with openings between the bricks.
  const [near, far] = wall,
    foot = Math.min(s.grade(x, near), s.grade(x, far)) - 0.1,
    top = Math.max(s.grade(x, near), s.grade(x, far)) + high,
    half = 0.11
  const ring: Vec2[] = [
    [x - half, far],
    [x - half, near],
    [x + half, near],
    [x + half, far],
  ]
  ring.forEach((p, i) =>
    onEdge(k, p, ring[(i + 1) % 4], (w) => {
      panel(k, 0, w, foot, top, 0, brick)
      if (w < 1) return
      for (let r = 0; r < 14; r++)
        for (let c = 0; c < 15; c++) {
          const u = 0.55 + (c + (r % 2) / 2) * 0.2
          sheet(k, u, u + 0.075, top - 1.62 + r * 0.1, top - 1.565 + r * 0.1, 0.004, '#2a211e')
        }
    })
  )
  k.box(x, top + 0.03, (near + far) / 2, 2 * half + 0.04, 0.07, near - far + 0.04, '#7d4d40')
  // Wall between the strip behind the house and the parked cars.
  for (const [from, to] of court.walls) {
    const low = Math.min(s.grade(from, court.z), s.grade(to, court.z)) - 0.1,
      high = Math.max(s.grade(from, court.z), s.grade(to, court.z)) + court.high,
      c: Vec2[] = [
        [from, court.z + half],
        [to, court.z + half],
        [to, court.z - half],
        [from, court.z - half],
      ]
    c.forEach((p, i) => onEdge(k, p, c[(i + 1) % 4], (w) => panel(k, 0, w, low, high, 0, brick)))
    k.box((from + to) / 2, high + 0.03, court.z, to - from + 0.04, 0.07, 2 * half + 0.04, '#7d4d40')
  }
  bars(k, s, [court.walls[0][1], court.z], [court.walls[1][0], court.z], court.high)
  // Gate between the screen and the house.
  bars(k, s, [x, screen.gate[0]], [x, screen.gate[1]], high)
  bars(k, s, [F + 0.02, gate.z], [gate.to, gate.z], 1.95)
  // Low bed with a pale edge at the mouth of the lane.
  const bed: Vec2 = [far - 0.12, far - 1.25],
    y = s.grade(1.6, bed[1])
  for (const [u, v, w, d] of [
    [1.7, bed[0], 3, 0.1],
    [1.7, bed[1], 3, 0.1],
    [0.25, (bed[0] + bed[1]) / 2, 0.1, bed[0] - bed[1]],
    [3.15, (bed[0] + bed[1]) / 2, 0.1, bed[0] - bed[1]],
  ])
    k.box(u, y + 0.05, v, w, 0.24, d, '#c6c3ba')
  k.box(1.7, y + 0.04, (bed[0] + bed[1]) / 2, 2.8, 0.18, bed[0] - bed[1] - 0.1, '#4a3d31')
  const leaves = ['foliage:#6b7f44', 'foliage:#8a9a4a', 'foliage:#55693a']
  for (let i = 0; i < 16; i++)
    k.ball(
      0.5 + ((i * 0.618) % 1) * 2.4,
      y + 0.2 + (i % 3) * 0.04,
      bed[0] - 0.2 - ((i * 0.381) % 1) * 0.75,
      0.17,
      0.13 + (i % 2) * 0.05,
      0.17,
      leaves[i % 3]
    )
}
/** Gate of upright black bars. */
function bars(k: Kit, s: Site, a: Vec2, b: Vec2, high: number) {
  const y = s.grade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
  onEdge(k, a, b, (w) => {
    for (const x of [0.04, w - 0.04]) k.box(x, y + high / 2, 0, 0.07, high, 0.07, black)
    for (const h of [0.12, high / 2, high - 0.06]) k.box(w / 2, y + h, 0, w - 0.1, 0.05, 0.04, black)
    const n = Math.max(3, Math.round(w / 0.11))
    for (let i = 1; i < n; i++) k.box((i * w) / n, y + high / 2, 0, 0.03, high - 0.12, 0.03, '#2f3236')
  })
}

export default {
  id: dutch.id,
  name: 'Dutch’s Corner',
  aliases: ['213 Mill Road'],
  view: [2014.5, 756.5, 2027.2, 750.4, 4.2],
  mass: (k, b) => {
    onLine(k, b, b.points[dutch.from], b.points[dutch.to], (s) => {
      fronts(k, s)
      impact(k, s)
      flanks(k, s)
      rear(k, s)
      roofs(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
