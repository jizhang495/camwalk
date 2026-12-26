import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { niche, parties, rowCorner, rowEnd, rowLong } from '../regional/kingStreetNorthPlan'
import {
  backWindows,
  black,
  box,
  door,
  curtains,
  dormer,
  gutter,
  house,
  hung,
  iron,
  joinery,
  lead,
  pierced,
  pipe,
  plinth,
  stack,
  type Face,
  type Hole,
  type Section,
} from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import { elevation, mix, sheet } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 105 to 115 King Street: five painted fronts under one mansard and the taller No. 115.
// Nos 105 and 107 are Buildings of Local Interest. No. 105 was the Yorkshire Grey, whose
// navy fascia still runs over the cut corner of Belmont Place.
// https://www.geograph.org.uk/photo/856254 (23 June 2008)
// https://www.geograph.org.uk/photo/3951794 (19 February 2014)
// https://www.geograph.org.uk/photo/4008267 (2 June 2014)
// https://www.geograph.org.uk/photo/4161835 (21 June 2014)
// https://www.geograph.org.uk/photo/5945326 (28 May 2018)
// https://www.geograph.org.uk/photo/6002375 (17 December 2018)
// https://www.geograph.org.uk/photo/7807644 (16 July 2023, gable of No. 115)
// The party walls are scaled from the frontal views. The backs are estimates from the
// public laser survey.
const sides = [-1, 1],
  /** Yellower on Nos 105 to 109 than on 113 and 115. */
  cream = 'paintedStock:#ecdfb8',
  pearl = 'paintedStock:#e8e0c6',
  pale = 'paintedStock:#a3b9c6',
  brick = 'stock:#b3ab9c',
  navy = 'enamel:#1a2344',
  slate = 'slate:#4c4c50',
  tile = 'plain:#584b3e',
  oak = '#1b1a1c'

/** Depth and height of the mansard, from the street eaves to the back. */
const mansard: Section = [
  [0, 4.9],
  [0.95, 7.15],
  [6.1, 9.5],
  [8.7, 8.2],
  [9.5, 5.7],
]
/** The back wall of the main range. */
const backW: Vec2 = [562.3, -387.9],
  backE: Vec2 = [584.24, -392.75]
const at = (u: number) => [mix(rowCorner, rowEnd, u / rowLong), mix(backW, backE, u / rowLong)] as const
/** Corner cut off the ground floor: metres along the front and along Belmont Place, and its head. */
const cut = { front: 1.537, side: 1.312, head: 2.4 }

/** Low iron guard before a first-floor window. */
function guard(k: Kit, x: number, sill: number, w: number) {
  const half = w / 2 + 0.16,
    z = 0.2,
    [low, high] = [sill - 0.06, sill + 0.3]
  for (const y of [low, high - 0.06]) {
    k.box(x, y, z, 2 * half, 0.022, 0.022, iron)
    for (const s of sides) k.box(x + s * half, y, z / 2, 0.022, 0.022, z, iron)
  }
  const n = Math.round((2 * half) / 0.125)
  for (let i = 0; i <= n; i++) {
    const u = x - half + (2 * half * i) / n
    k.box(u, (low + high) / 2, z, 0.014, high - low, 0.014, iron)
    k.box(u, high + 0.012, z + 0.012, 0.03, 0.03, 0.03, iron)
  }
}
/** Window with two panes across and four up, as on every front of the row. */
function sash(k: Kit, o: Hole, width = 0.07, paint = joinery) {
  hung(k, o, 2, 1, { architrave: width, paint, sill: joinery })
}
const light = (x: number, sill: number, head: number, w: number): Hole => ({ x, sill, w, h: head - sill })

/** No. 105. The wall stands over the corner on the old fascia. */
function greyFront(k: Kit, f: Face) {
  const { w, base } = f,
    l = -w / 2,
    windows = [light(l + 3.45, 0.86, 2.28, 0.78), light(l + 3.55, 3.1, 4.6, 0.78)]
  pierced(
    k,
    [
      [l + cut.front, base],
      [w / 2, base],
      [w / 2, 4.9],
      [l, 4.9],
      [l, cut.head],
      [l + cut.front, cut.head],
    ],
    windows,
    cream
  )
  for (const o of windows) sash(k, o)
  guard(k, windows[1].x, 3.1, 0.78)
  board(k, l - 0.1, w / 2 - 0.3)
  k.box((l + cut.front + w / 2) / 2, (base + 0.3) / 2, 0.012, w - cut.front, 0.3 - base, 0.03, black)
  gutter(k, w, 4.92)
  pipe(k, w / 2 - 0.05, 0.1, 4.75)
  dormer(k, [l + 3.4, 5.72, -0.33], 0.82, 1.18, 0.95, { rows: 2 })
}
/** Tall red pots in a row. */
function redPots(k: Kit, x: number, z: number, y: number, w: number, n: number) {
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * (w - 0.1)
    k.cyl(u, y + 0.38, z, 0.115, 0.135, 0.78, '#9c4330', 9)
    k.cyl(u, y + 0.72, z, 0.14, 0.14, 0.07, '#a84c37', 9)
  }
}
/** The fascia with its cornice. */
function board(k: Kit, l: number, r: number) {
  const x = (l + r) / 2
  k.box(x, 2.53, 0.05, r - l, 0.26, 0.1, navy)
  k.box(x, 2.69, 0.09, r - l + 0.04, 0.07, 0.18, navy)
  k.box(x, 2.735, 0.08, r - l + 0.02, 0.02, 0.17, lead)
}
/** Gable on Belmont Place, with the side door. S counts from the street corner. */
function greyGable(k: Kit, { w, base, grade }: Face, ring: Vec2[]) {
  const at = (s: number) => w / 2 - s,
    foot = grade(at(7.3)),
    entry: Hole = { x: at(7.3), sill: base + 0.01, w: 0.86, h: foot + 2.42 - base },
    windows = [
      light(at(3.3), 0.75, 2.24, 0.82),
      light(at(3.3), 3.12, 4.72, 0.82),
      light(at(7.3), 3.12, 4.72, 0.76),
      light(at(3.3), 6.05, 7.12, 0.88),
      light(at(7.3), 6.05, 7.05, 0.76),
      light(at(9.4), 0.95, 2, 0.45),
      light(at(9.4), 3.2, 4.4, 0.45),
      light(at(9.35), 6.1, 6.85, 0.42),
    ]
  pierced(
    k,
    [ring[0], [w / 2 - cut.side, base], [w / 2 - cut.side, cut.head], [w / 2, cut.head], ...ring.slice(2)],
    [...windows, entry],
    cream
  )
  windows.forEach((o, i) => {
    if (i === 3 || i === 4) hung(k, o, 3, 1, { architrave: 0.05, sill: joinery })
    else if (i > 4) hung(k, o, 1, 1, { sill: joinery })
    else sash(k, o)
  })
  for (const o of windows.slice(1, 3)) guard(k, o.x, 3.12, o.w)
  door(k, entry.x, foot, 0.86, foot + 2.08, navy, { frame: joinery })
  k.box(entry.x, foot + 2.25, -0.1, 0.86, 0.32, 0.03, 'glass:#46525e')
  k.box(entry.x, foot + 2.4, -0.08, 0.86, 0.05, 0.08, joinery)
  board(k, at(6), w / 2 + 0.1)
  // Black vent and the street name, as in the views of 2014 and 2018.
  k.cyl(at(0.95), 5.3, 0.02, 0.12, 0.12, 0.04, black, 12, Math.PI / 2)
  k.box(at(1.55), 3.12, 0.014, 1.02, 0.18, 0.028, '#e9e7dd')
  k.sign(at(1.55), 3.12, 0.032, 1, 0.16, 'BELMONT PLACE', 'transparent', '#23211f', 0, {
    border: false,
    font: 'Georgia,serif',
    weight: 600,
    height: 0.76,
    tracking: 0.04,
    pixelsPerMetre: 420,
  })
  for (const [p, q] of [
    [-w / 2, entry.x - 0.43],
    [entry.x + 0.43, w / 2 - cut.side],
  ])
    k.box((p + q) / 2, (base + 0.28) / 2, 0.012, q - p, 0.28 - base, 0.03, black)
}

/** Keystone over a flat arch painted with the wall. */
function keystone(k: Kit, x: number, y: number, w: number) {
  // The flat arch stands a little proud, its ends cut to the slant of the bricks.
  const [l, r] = [x - w / 2 - 0.05, x + w / 2 + 0.05]
  plate(
    k,
    [
      [l, y],
      [r, y],
      [r + 0.1, y + 0.22],
      [l - 0.1, y + 0.22],
    ],
    [],
    'paintedStock:#f4ebcd',
    0.025
  )
  k.box(x, y + 0.14, 0.045, 0.17, 0.3, 0.1, black)
  k.box(x, y + 0.27, 0.05, 0.22, 0.07, 0.12, black)
}
function keystoneFront(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2,
    foot = grade(l + 4.11),
    entry: Hole = { x: l + 4.11, sill: base + 0.01, w: 0.86, h: foot + 2.28 - base },
    wide = light(l + 1.92, 0.82, 2.18, 1.76),
    upper = [1.79, 3.69].map((x) => light(l + x, 3.1, 4.6, 0.76))
  pierced(k, box(w, base, 4.9), [wide, entry, ...upper], cream)
  for (const o of upper) {
    sash(k, o)
    guard(k, o.x, 3.1, o.w)
    // Window boxes.
    k.box(o.x, 3.16, 0.12, 0.72, 0.16, 0.13, '#26382b')
    for (let i = 0; i < 4; i++)
      k.ball(o.x - 0.27 + i * 0.18, 3.3, 0.12, 0.13, 0.11, 0.09, i % 2 ? 'foliage:#5f7b3c' : 'foliage:#4c6a35')
  }
  // Tripartite sash below a keystone, on a deep sill.
  const lights = [0.37, 0.86, 0.37]
  let x = wide.x - 0.88
  for (const each of lights) {
    hung(k, { ...wide, x: x + each / 2, w: each }, each > 0.5 ? 2 : 1, 1, { sill: false })
    x += each + 0.08
    if (x < wide.x + 0.88) k.box(x - 0.04, 1.5, -0.03, 0.09, 1.36, 0.13, joinery)
  }
  k.box(wide.x, 0.76, 0.04, 2.06, 0.13, 0.2, joinery)
  keystone(k, wide.x, 2.18, 1.76)
  keystone(k, entry.x, foot + 2.28, 0.86)
  door(k, entry.x, foot, 0.86, foot + 2.02, oak, { frame: joinery })
  k.box(entry.x, foot + 2.15, -0.11, 0.86, 0.26, 0.03, '#15140f')
  // A thin ledge at the height of the first floor.
  k.box(0, 2.9, 0.018, w - 0.1, 0.06, 0.04, cream)
  plinth(k, f, [[entry.x - 0.43, entry.x + 0.43]], 0.24)
  gutter(k, w, 4.92)
  pipe(k, w / 2 - 0.05, 0.1, 4.75)
  for (const u of [1.7, 3.66]) dormer(k, [l + u, 5.72, -0.33], 0.82, 1.18, 0.95, { rows: 2 })
}

/** No. 109: blue door below a dark hood with small gables. */
function hoodFront(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2,
    x = l + 0.82,
    foot = grade(x),
    entry: Hole = { x, sill: base + 0.01, w: 0.94, h: foot + 2.32 - base },
    windows = [
      light(l + 3.05, 0.66, 2.2, 0.82),
      light(l + 1.38, 3.02, 4.55, 0.82),
      light(l + 3.07, 3.02, 4.55, 0.82),
    ]
  pierced(k, box(w, base, 4.9), [entry, ...windows], cream)
  windows.forEach((o, i) => {
    sash(k, o)
    if (!i) return
    guard(k, o.x, 3.02, o.w)
    // Scalloped boards over the upper sashes.
    k.box(o.x, 4.6, 0.05, 1, 0.11, 0.09, joinery)
    for (let j = 0; j < 9; j++) k.box(o.x + (j - 4) * 0.108, 4.53, 0.08, 0.075, 0.06, 0.02, joinery)
  })
  door(k, x, foot, 0.94, foot + 2.08, '#1f2f62', { frame: joinery })
  k.box(x, foot + 2.2, -0.11, 0.94, 0.24, 0.03, 'glass:#46525e')
  // White board, black brackets with gabled caps and the hood between them.
  const y = foot + 2.42
  k.box(x, y + 0.08, 0.03, 1.2, 0.24, 0.07, joinery)
  k.box(x, y + 0.28, 0.2, 1.34, 0.07, 0.42, black)
  k.box(x, y + 0.34, 0.19, 1.26, 0.05, 0.36, black)
  for (const s of sides) {
    const u = x + s * 0.68
    k.box(u, y + 0.05, 0.11, 0.13, 0.5, 0.22, black)
    k.box(u, y - 0.24, 0.07, 0.11, 0.16, 0.14, black)
    k.box(u, y + 0.29, 0.22, 0.2, 0.1, 0.46, black)
    for (const t of sides) k.box(u + t * 0.055, y + 0.4, 0.22, 0.17, 0.035, 0.48, black, 0, 0, -t * 0.8)
  }
  plinth(k, f, [[x - 0.47, x + 0.47]], 0.22)
  gutter(k, w, 4.92)
  dormer(k, [l + 3.32, 5.72, -0.33], 0.82, 1.18, 0.95, { rows: 2 })
}

/** Scroll bracket under the shared hood of Nos 111 and 113. */
function scroll(k: Kit, x: number, y: number) {
  k.box(x, y - 0.06, 0.05, 0.19, 0.5, 0.04, joinery)
  k.box(x, y + 0.08, 0.14, 0.12, 0.2, 0.2, black)
  k.cyl(x, y + 0.06, 0.2, 0.1, 0.1, 0.13, black, 10, 0, 0, Math.PI / 2)
  k.box(x, y - 0.08, 0.11, 0.11, 0.18, 0.12, black)
  k.cyl(x, y - 0.17, 0.11, 0.07, 0.07, 0.12, black, 10, 0, 0, Math.PI / 2)
}
function hood(k: Kit, l: number, r: number, y: number) {
  const x = (l + r) / 2
  k.box(x, y - 0.02, 0.06, r - l - 0.06, 0.2, 0.12, joinery)
  k.box(x, y + 0.13, 0.16, r - l, 0.08, 0.32, joinery)
  k.box(x, y + 0.185, 0.17, r - l + 0.04, 0.035, 0.36, lead)
}
/** Raised frame with a small cornice round an upper window. */
function framed(k: Kit, o: Hole, paint: string) {
  sash(k, o, 0.02)
  const { x, sill, w, h } = o
  for (const s of sides) k.box(x + s * (w / 2 + 0.1), sill + h / 2 + 0.05, 0.03, 0.17, h + 0.24, 0.07, paint)
  k.box(x, sill + h + 0.11, 0.032, w + 0.37, 0.18, 0.08, paint)
  k.box(x, sill + h + 0.22, 0.05, w + 0.42, 0.05, 0.12, paint)
  k.box(x, sill - 0.1, 0.03, w + 0.37, 0.12, 0.07, paint)
}
function blueFront(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2,
    foot = grade(l + 4.1),
    head = foot + 2.36,
    { l: from, r: to, doorL, doorR, deep } = niche,
    recess: Hole = { x: l + (from + to) / 2, sill: base + 0.01, w: to - from, h: head - base - 0.01 },
    windows = [light(l + 2.55, 0.74, 2.22, 0.95), light(l + 2.64, 2.96, 4.5, 0.92)]
  // The recess has its own slanting walls.
  pierced(
    k,
    [
      [l, base],
      [l + from, base],
      [l + from, head],
      [l + to, head],
      [l + to, base],
      [w / 2, base],
      [w / 2, 4.9],
      [l, 4.9],
    ],
    windows,
    pale
  )
  const [p, q, r, s]: Vec2[] = [
    [l + from, 0],
    [l + doorL, -deep],
    [l + doorR, -deep],
    [l + to, 0],
  ]
  for (const [a, b] of [
    [p, q],
    [r, s],
  ])
    sheet(k, [a[0], base, a[1]], [b[0], base, b[1]], [b[0], head, b[1]], [a[0], head, a[1]], pale, 0.9)
  sheet(k, [p[0], head, 0], [q[0], head, -deep], [r[0], head, -deep], [s[0], head, 0], '#dfe3e2', 0.8)
  const x = (q[0] + r[0]) / 2
  door(k, x, foot, doorR - doorL, head - 0.14, oak, { z: -deep + 0.03, frame: joinery })
  k.box(x, head - 0.06, -deep + 0.02, doorR - doorL, 0.16, 0.04, joinery)
  if (k.scope === 'district')
    k.box(recess.x, foot - 0.02, -deep / 2 + 0.05, to - from - 0.06, 0.06, deep, 'flags:#c9c4b8')
  sash(k, windows[0], 0.05)
  framed(k, windows[1], joinery)
  guard(k, windows[1].x, 2.96, 0.92)
  k.box(windows[1].x, 3.03, 0.12, 0.8, 0.15, 0.14, '#4c4a45')
  hood(k, l + 3.07, w / 2, foot + 2.52)
  for (const u of [3.16, w - 0.02]) scroll(k, l + u, foot + 2.4)
  for (const [a, b] of [
    [l, l + from],
    [l + to, w / 2],
  ])
    k.box((a + b) / 2, (base + 0.22) / 2, 0.012, b - a, 0.22 - base, 0.03, black)
  gutter(k, w, 4.92)
  dormer(k, [l + 1.8, 5.72, -0.33], 0.82, 1.18, 0.95, { rows: 2 })
}
function redDoor(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2,
    x = l + 0.53,
    foot = grade(x),
    entry: Hole = { x, sill: base + 0.01, w: 0.84, h: foot + 2.36 - base },
    windows = [
      light(l + 2.27, 0.74, 2.24, 0.92),
      light(l + 0.6, 2.96, 4.5, 0.8),
      light(l + 2.18, 2.96, 4.5, 0.8),
    ]
  pierced(k, box(w, base, 4.9), [entry, ...windows], pearl)
  // Net curtains in all three windows: https://www.geograph.org.uk/photo/5945326.
  for (const o of windows) curtains(k, o)
  sash(k, windows[0], 0.05)
  for (const o of windows.slice(1)) {
    framed(k, o, pearl)
    guard(k, o.x, 2.96, o.w)
    k.box(o.x, 3.03, 0.12, 0.66, 0.15, 0.14, '#8c877c')
  }
  door(k, x, foot, 0.84, foot + 2.08, '#a01f29', { frame: joinery })
  k.box(x, foot + 2.22, -0.11, 0.84, 0.28, 0.03, '#23221f')
  hood(k, l, l + 1.14, foot + 2.52)
  scroll(k, l + 1.05, foot + 2.4)
  k.box(l + 1.18, foot + 1.72, 0.012, 0.26, 0.15, 0.024, '#f1f0ea')
  k.sign(l + 1.18, foot + 1.72, 0.028, 0.24, 0.13, '113', 'transparent', '#23211f', 0, {
    border: false,
    height: 0.8,
    pixelsPerMetre: 520,
  })
  plinth(k, f, [[x - 0.42, x + 0.42]], 0.22)
  gutter(k, w, 4.92)
  pipe(k, w / 2 - 0.1, 0.1, 4.8)
  dormer(k, [l + 2.9, 5.72, -0.33], 0.82, 1.18, 0.95, { rows: 2 })
}

/** No. 115: three plain storeys, two windows on each. */
function tall(k: Kit, f: Face) {
  const { w, base } = f,
    windows = [-2.15, 1.55].flatMap((x) => [
      light(x, 0.95, 2.42, 0.82),
      light(x, 3.3, 4.85, 0.82),
      light(x, 5.85, 7.25, 0.78),
    ])
  pierced(k, box(w, base, 7.7), windows, pearl)
  for (const o of windows) sash(k, o, 0.025)
  for (const [x, y] of [
    [-3.05, 5.15],
    [-2.85, 2.75],
    [0.55, 5.2],
    [0.55, 2.75],
  ])
    k.cyl(x, y, 0.02, 0.1, 0.1, 0.04, black, 10, Math.PI / 2)
  plinth(k, f, [], 0.3)
  k.box(0, 7.68, 0.05, w, 0.09, 0.14, black)
}

export default {
  id: 'w136342053',
  name: '105 to 115 King Street',
  aliases: [
    'The Yorkshire Grey',
    '105 King Street',
    '107 King Street',
    '109 King Street',
    '111 King Street',
    '113 King Street',
    '115 King Street',
  ],
  view: [566.2, -371.6, 566.4, -378.6, 3.6],
  wall: cream,
  roof: slate,
  mass(k, site) {
    const fronts = [greyFront, keystoneFront, hoodFront, blueFront, redDoor]
    fronts.forEach((front, i) => {
      const [a, d] = at(parties[i]),
        [b, c] = at(parties[i + 1])
      house(k, site, {
        quad: [a, b, c, d],
        section: mansard,
        roof: i < 2 ? [slate, slate, slate, slate] : [tile, tile, tile, tile],
        wall: [cream, cream, cream, pale, pearl][i],
        front: (f) => front(k, f),
        left: i ? undefined : (f, ring) => greyGable(k, f, ring),
        right: i === 4,
        back: ({ w }) => backWindows(k, w, i > 1 ? [4.6] : [1.5, 4.1], 2),
        over: 0.16,
      })
    })
    // The cut corner of the old pub, and the underside of the wall above it.
    const splay: [Vec2, Vec2] = [
      [563.1, -379],
      [564.7, -378.1],
    ]
    elevation(k, site, ...splay, (w, base) => {
      pierced(k, box(w, base, cut.head), [], cream)
      k.box(0, (base + 0.3) / 2, 0.012, w, 0.3 - base, 0.03, black)
    })
    const under = ([x, z]: Vec2): [number, number, number] => [x, cut.head, z]
    k.tri(under(splay[0]), under(rowCorner), under(splay[1]), '#d9d2b4')

    // Copings on the party walls that stand over the tiles, and the stacks on the ridge.
    const line = (u: number, lift: number) =>
      mansard.map(([run, y]): [number, number, number] => {
        const [p, q] = at(u),
          [x, z] = mix(p, q, run / 9.5)
        return [x, y + lift, z]
      })
    for (const [u, paint] of [
      [0.13, 'stock:#c9bf9f'],
      [parties[2], '#8a8274'],
      [rowLong - 0.14, 'stock:#c9bf9f'],
    ] as const) {
      const ring = line(u, 0.09)
      for (let i = 1; i < ring.length; i++) strip(k, ring[i - 1], ring[i], 0.26, 0.27, paint)
    }
    const across = Math.atan2(rowCorner[1] - rowEnd[1], rowEnd[0] - rowCorner[0])
    for (const [u, run, wide, deep, top, pots] of [
      [parties[1] + 0.15, 5.2, 1.3, 1.1, 10.8, 3],
      [parties[3] - 0.2, 5.4, 1.3, 1.1, 10.7, 4],
      [rowLong - 0.75, 6.4, 1, 0.9, 10.3, 3],
    ]) {
      const [p, q] = at(u),
        [x, z] = mix(p, q, run / 9.5)
      k.at(x, 0, z, across, () => {
        stack(k, 0, 0, 8.6, top, wide, deep, 0, 'stock:#d8cbb3')
        redPots(k, 0, 0, top, wide, pots)
      })
    }

    // No. 115 with its gable of bare brick over the almshouses.
    const a = rowEnd,
      b: Vec2 = [593.1, -386.1],
      c: Vec2 = [591, -393.1],
      d: Vec2 = [584.6, -391.1]
    house(k, site, {
      quad: [a, b, c, d],
      section: [
        [0, 7.7],
        [3.7, 10],
        [7.3, 7.5],
      ],
      roof: [slate, slate],
      wall: brick,
      over: 0.08,
      front: (f) => tall(k, f),
      left: true,
      right: ({ w, base }, ring) => {
        pierced(k, ring, [], brick)
        pipe(k, -w / 2 + 1.2, 3.4, 8.2)
        k.box(-w / 2 + 0.02, (base + 7.7) / 2, 0.01, 0.06, 7.7 - base, 0.03, pearl)
      },
      back: ({ w }) => backWindows(k, w, [1.5, 4.1, 6.3], 2),
    })
    for (const [p, q] of [
      [a, d],
      [b, c],
    ])
      for (const [r, y, r2, y2] of [
        [0, 7.7, 3.7, 10],
        [3.7, 10, 7.3, 7.5],
      ]) {
        const [x, z] = mix(p, q, r / 7.3),
          [u, v] = mix(p, q, r2 / 7.3)
        strip(k, [x, y + 0.09, z], [u, y2 + 0.09, v], 0.2, 0.3, brick)
      }
    const turn = Math.atan2(a[1] - b[1], b[0] - a[0])
    for (const [p, q, run, inward, wide, deep, low, top, pots] of [
      [a, d, 3.5, 0.35, 0.8, 1.9, 9, 11.4, 1],
      [b, c, 3.5, -0.3, 0.6, 1.2, 9, 10.75, 0],
      [b, c, 5.9, -0.32, 0.66, 1.1, 8, 10.1, 1],
    ] as const) {
      const [x, z] = mix(p, q, run / 7.3)
      k.at(x, 0, z, turn, () => stack(k, inward, 0, low, top, wide, deep, pots, brick))
    }

    // Lower rooms at the back of Nos 109 to 113 and a lean-to behind No. 105.
    house(k, site, {
      quad: [[575.3, -390.7], backE, [583.9, -394.3], [574.9, -392.3]],
      section: [
        [0, 5.3],
        [1.65, 4.8],
      ],
      roof: [slate],
      wall: brick,
      over: 0,
      front: () => {},
      left: true,
      right: true,
      back: ({ w }) => backWindows(k, w, [1.5, 3.7], 4),
    })
    house(k, site, {
      quad: [backW, [566.4, -388.7], [566.3, -389.5], [564.1, -389.7]],
      section: [
        [0, 3],
        [1.2, 2.5],
      ],
      roof: [slate],
      wall: cream,
      over: 0,
      front: () => {},
      left: true,
      right: true,
    })
    return true
  },
} satisfies BuildingDetail
