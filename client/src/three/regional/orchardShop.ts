import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney, gault, gutter, mixed, red } from './earlStreetParts'
import { roundDoor, streetPlate } from './emmanuelRoadParts'
import { houseSash, panelledDoor } from './jesusLaneHouses'
import { both, brick, downpipe, gable, onFront, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// 17 Orchard Street, the former corner shop at Clarendon Street and once a beerhouse.
// https://www.geograph.org.uk/photo/5365188 (21 April 2017), the Orchard Street side
// https://www.geograph.org.uk/photo/5469296 (20 July 2017), the Clarendon Street side
// https://www.geograph.org.uk/photo/6698790 (2020), both sides and the chimneys
// Eaves and ridge follow the 2022 height survey. The fascia carries no name.
const coat = 'paintedStock:#efeeea',
  white = '#f0eee7',
  green = 'enamel:#2b5f4f',
  deep = 'enamel:#27694f',
  dark = 'enamel:#231d19',
  tileBlack = 'stock:#746960',
  slate = 'slate:#77797e'
/** The door stands across the corner, this far from it on both sides. */
const cut = 0.92,
  east = 7.42,
  wide = 7.3,
  top = 5,
  low = 0.86,
  head = 2.6

/** How far the great fascia leans out, and the mitre of its boards at the splay. */
const out: [number, number] = [0.14, 0.44],
  bend = Math.tan(Math.PI / 8)
const shopSash = (k: Kit) => (o: Opening) =>
  houseSash(k, o, { columns: 2, rows: 1, trim: white, sill: white, glass: 'glass:#3b444c' })

type Pane = { l: number; r: number; board?: boolean; bar?: boolean }
/** Shop windows with their blinds down, over glazed bricks and between green posts. */
function windows(
  k: Kit,
  l: number,
  r: number,
  base: number,
  y: number,
  panes: Pane[],
  grille?: [number, number]
) {
  brick(k, [l, 0], [r, 0], base, y + low, tileBlack)
  // The wall behind the window stage up to the fascia.
  k.box((l + r) / 2, y + (low + head) / 2 + 0.12, -0.13, r - l, head - low + 0.24, 0.02, dark)
  k.box((l + r) / 2, y + low + 0.03, 0.04, r - l, 0.08, 0.2, white)
  k.box((l + r) / 2, y + head + 0.03, 0.01, r - l, 0.08, 0.1, white)
  for (const { l: a, r: b, board, bar } of panes) {
    const x = (a + b) / 2,
      w = b - a,
      mid = y + (low + head) / 2 + 0.05,
      h = head - low - 0.08
    if (board) {
      k.box(x, mid, 0, w, h, 0.05, green)
      continue
    }
    panel(k, x, mid, -0.075, w, h, 'glass:#c9d2cf', 1, 0.9)
    // Slats of the vertical blind behind the pane.
    const n = Math.round(w / 0.13)
    for (let i = 1; i < n; i++) panel(k, x + (i / n - 0.5) * w, mid, -0.07, 0.014, h, '#a9b2af')
    for (const s of both) k.box(x + s * (w / 2 - 0.02), mid, -0.02, 0.06, h, 0.12, white)
    if (bar) k.box(x, mid, -0.03, 0.05, h, 0.09, white)
  }
  if (grille) {
    const [a, b] = grille,
      n = Math.round((b - a) / 0.11)
    panel(k, (a + b) / 2, y + 0.42, 0.012, b - a, 0.76, '#171413')
    for (let i = 0; i <= n; i++)
      k.box(a + (i * (b - a)) / n, y + 0.42, 0.024, 0.02, 0.76, 0.02, 'metal:#2a2725')
  }
}

/** Leaning fascia between two points, with a moulding below and a green gutter board on top. */
function fascia(
  k: Kit,
  a: Vec2,
  b: Vec2,
  y: number,
  reach: [number, number],
  ends: [number, number],
  high = [2.66, 3.18, 3.46]
) {
  // Offsets move the ends along the wall, so that neighbouring boards share their corners.
  const [low, mid, peak] = high
  wall(k, a, b, (w) => {
    const [l, r] = [-w / 2, w / 2],
      [near, far] = reach,
      [s, e] = ends
    const at = (side: 0 | 1, out: number, h: number): Point => [side ? r + e * out : l - s * out, y + h, out]
    const strip = (o: number, h: number, p: number, v: number, tint: string) => {
      k.tri(at(0, o, h), at(1, o, h), at(1, p, v), tint)
      k.tri(at(0, o, h), at(1, p, v), at(0, p, v), tint)
    }
    strip(0.05, low, near, low, deep)
    strip(near, low, near, low + 0.06, green)
    strip(near, low + 0.06, far, mid, deep)
    strip(far, mid, far + 0.06, mid + 0.02, green)
    strip(far + 0.06, mid + 0.02, far + 0.06, mid + 0.09, white)
    strip(far + 0.06, mid + 0.09, far - 0.05, mid + 0.11, green)
    strip(far - 0.05, mid + 0.11, far - 0.08, peak, green)
    strip(far - 0.08, peak, 0, peak + 0.05, green)
  })
}

export function orchardShop(k: Kit, base: number, y: number) {
  // The caller works in the frame of the Orchard Street front, from the corner at x = 0.
  const upper = [
    { x: 1.78, w: 0.92 },
    { x: 4.45, w: 0.85 },
    { x: 5.95, w: 0.8 },
  ]
  // First floor over the whole front.
  brick(
    k,
    [0, 0],
    [wide, 0],
    y + 2.62,
    y + top,
    coat,
    upper.map(({ x, w }) => opening(x, w, y + 3.55, y + 4.84, 0.11)),
    shopSash(k),
    white
  )
  k.box(0.66, y + 4.18, 0.012, 1.02, 1.42, 0.035, green)
  for (const x of [2.72, 3.72]) k.box(x, y + 4.2, 0.01, 0.06, 1.5, 0.03, green)
  for (const v of [3.47, 4.93]) k.box(3.22, y + v, 0.01, 1.06, 0.06, 0.03, green)
  // Ground floor from the corner door to the small shop at the far end.
  k.box(cut + 0.09, y + 1.34, 0.015, 0.2, 2.68, 0.09, green)
  windows(k, cut + 0.18, 3.1, base, y, [{ l: cut + 0.24, r: 3.06 }], [cut + 0.75, 2.05])
  brick(k, [3.1, 0], [3.5, 0], base, y + 2.62, tileBlack)
  const arch = 4.5
  brick(
    k,
    [3.5, 0],
    [5.2, 0],
    base,
    y + 2.62,
    coat,
    [opening(arch - 3.5, 0.85, y + 0.22, y + 2.42, 0.18)],
    (o) => {
      roundDoor(k, o.x, y + 0.22, {
        a: 0.42,
        spring: y + 2,
        depth: 0.18,
        wall: coat,
        lining: white,
        ring: white,
        wide: 0.17,
        relief: 0.02,
        impost: white,
        tint: 'enamel:#25211f',
        groove: '#0f0d0c',
      })
      k.box(o.x, y + 0.08, 0.14, 1.15, 0.24, 0.42, 'stone:#a9a08d')
    },
    white
  )
  // Small shopfront: door and window under their own fascia.
  brick(k, [5.2, 0], [5.42, 0], base, y + 2.5, tileBlack)
  brick(k, [6.98, 0], [7.12, 0], base, y + 2.5, tileBlack)
  brick(k, [7.12, 0], [wide, 0], base, y + 2.62, coat)
  brick(k, [5.2, 0], [7.12, 0], y + 2.44, y + 2.62, coat)
  k.box(5.84, y + 0.06, -0.02, 0.9, 0.22, 0.34, 'stone:#a9a08d')
  k.box(6.2, y + 1.3, -0.2, 1.6, 2.6, 0.03, dark)
  panelledDoor(
    k,
    5.82,
    y + 0.18,
    0.74,
    1.78,
    -0.13,
    'enamel:#25211f',
    [
      [0.08, 0.44],
      [0.54, 0.92],
    ],
    '#0f0d0c'
  )
  panel(k, 5.82, y + 2.18, -0.12, 0.68, 0.3, 'glass:#39434b')
  for (const v of [2, 2.36]) k.box(5.82, y + v, -0.1, 0.78, 0.05, 0.07, white)
  brick(k, [6.22, 0], [6.98, 0], base, y + 0.92, tileBlack)
  panel(k, 6.6, y + 1.68, -0.09, 0.68, 1.42, 'glass:#5b3b2a', 1, 0.7)
  for (const s of both) k.box(6.6 + s * 0.35, y + 1.68, -0.04, 0.06, 1.5, 0.12, white)
  k.box(6.6, y + 0.95, 0.03, 0.82, 0.07, 0.17, white)
  k.box(6.22, y + 1.35, -0.06, 0.07, 2.5, 0.14, dark)
  fascia(k, [5.2, 0], [7.12, 0], y, [0.1, 0.24], [0, 0], [2.42, 2.72, 2.84])
  for (const [u, v] of [
    [5.2, 0],
    [7.12, 0],
  ] as const)
    k.box(u, y + 2.62, 0.13, 0.05, 0.42, 0.26, deep)
  // Enamel sign beside the arched door.
  k.sign(3.92, y + 2.88, 0.03, 0.66, 0.46, 'OLD FRIEND', '#1d6b4c', '#f1efe6', 0, {
    font: 'Georgia,serif',
    height: 0.36,
    weight: 700,
    border: true,
    pixelsPerMetre: 380,
  })
  k.sign(3.92, y + 3.03, 0.036, 0.46, 0.09, 'SOLD HERE', '#1d6b4c', '#f1efe6', 0, {
    border: false,
    height: 0.75,
    pixelsPerMetre: 380,
  })
  k.sign(3.92, y + 2.73, 0.036, 0.46, 0.09, 'TOBACCO', '#1d6b4c', '#f1efe6', 0, {
    border: false,
    height: 0.75,
    pixelsPerMetre: 380,
  })
  // Brackets for lamps and flower baskets.
  for (const x of [1.18, 2.42, 3.95, 5.2, 6.75]) {
    k.rod(x, y + 4.22, 0.01, x, y + 4.22, 0.34, 0.012, 'metal:#1d1e1f', 5)
    k.rod(x, y + 3.98, 0.02, x, y + 4.2, 0.24, 0.01, 'metal:#1d1e1f', 5)
  }
  // Corner door across the splay, with the wall above it carried on the fascia.
  const c: Vec2[] = [
    [0, -cut],
    [cut, 0],
  ]
  wall(k, c[0], c[1], (w) => {
    k.box(0, y + 1.32, -0.2, w, 2.66, 0.03, dark)
    for (const s of both) k.box(s * (w / 2 - 0.09), y + 1.34, -0.02, 0.2, 2.68, 0.12, green)
    for (const s of both) k.box(s * 0.5, y + 1.36, -0.07, 0.05, 2.46, 0.14, white)
    k.box(0, y + 0.08, 0.02, w - 0.2, 0.2, 0.34, 'matte:#8b5a38')
    panelledDoor(
      k,
      0,
      y + 0.2,
      0.94,
      2.3,
      -0.12,
      'enamel:#26201c',
      [
        [0.1, 0.36],
        [0.45, 0.7],
        [0.77, 0.94],
      ],
      '#0f0d0c'
    )
    k.box(0, y + 0.31, -0.08, 0.9, 0.2, 0.02, 'metal:#a9804a')
    k.box(0, y + 2.6, -0.04, w - 0.1, 0.12, 0.12, green)
  })
  // The stone before the step fills the rest of the square corner.
  k.tri([0.02, y + 0.04, -cut], [cut, y + 0.04, -0.02], [0.02, y + 0.04, -0.02], 'stone:#b3ab9a')
  // Soffit of the overhanging corner.
  k.tri([0, y + 2.63, 0], [cut + 0.1, y + 2.63, 0], [0, y + 2.63, -cut - 0.1], deep)
  // Fascia: the corner, then Orchard Street.
  fascia(k, [cut, 0], [3.5, 0], y, out, [bend, 0])
  k.box(3.52, y + 2.98, 0.17, 0.12, 0.72, 0.34, white)
  k.box(3.52, y + 3.36, 0.22, 0.16, 0.22, 0.46, deep)
  fascia(k, c[0], c[1], y, out, [bend, bend])

  // Low hipped roof. The ridge runs with Orchard Street to the gable of No. 18.
  const [near, far] = [y + top, y + top - 0.1],
    ridgeY = y + 7.4,
    [a, b, d, e]: Point[] = [
      [-0.14, near, 0.14],
      [wide, near, 0.14],
      [wide, far, -7.52],
      [-1.38, far, -7.5],
    ],
    hip: Point = [3.1, ridgeY, -3.7],
    end: Point = [wide, ridgeY, -3.7]
  slope(k, slate, a, b, end, hip)
  slope(k, slate, d, e, hip, end)
  slope(k, slate, e, a, hip)
  for (const q of [a, e])
    k.rod(q[0], q[1] + 0.02, q[2], hip[0], hip[1] + 0.02, hip[2], 0.08, 'slate:#5f6063', 6)
  k.rod(hip[0], ridgeY + 0.02, hip[2], end[0], ridgeY + 0.02, end[2], 0.08, 'slate:#5f6063', 6)
  gutter(k, 0, wide, 0, y + top)
  // Yard side, then the upper part of the wall that faces the yard beyond 18.
  brick(
    k,
    [wide, -7.42],
    [-1.25, -7.32],
    base,
    far + 0.02,
    gault,
    [opening(2.6, 0.9, y + 3.4, y + 4.7, 0.1), opening(5.6, 0.9, y + 3.4, y + 4.7, 0.1)],
    (o) => houseSash(k, o, { columns: 2, rows: 1, trim: white, sill: white })
  )
  gable(
    k,
    [wide, 0],
    [wide, -7.42],
    base,
    [
      [0, near - 0.03],
      [3.7, ridgeY - 0.03],
      [7.42, far - 0.03],
    ],
    gault
  )
  chimney(k, 3.7, 4.1, [0.62, 1.3], y + 6, y + 9.35, [red, red, red], gault)
  chimney(k, wide - 0.35, 3.2, [0.6, 1], y + 6.6, y + 9.95, [red, red], mixed, 0.6)
}

/** The Clarendon Street side, in the frame of its own wall. Its right end is the corner. */
export function shopSide(k: Kit, site: Feature, y: number) {
  onFront(k, site, 3, (w, own) => {
    const v = y,
      u = w - cut
    brick(
      k,
      [0, 0],
      [w, 0],
      v + 2.62,
      y + top,
      coat,
      [opening(1.75, 0.9, v + 3.55, v + 4.84, 0.11), opening(4.95, 0.92, v + 3.55, v + 4.84, 0.11)],
      shopSash(k),
      white
    )
    brick(k, [0, 0], [0.62, 0], own, v + 2.62, coat)
    windows(k, 0.62, u - 0.18, own, v, [
      { l: 0.7, r: 2.55, bar: true },
      { l: 2.62, r: 3.3, board: true },
      { l: 3.38, r: u - 0.24, bar: true },
    ])
    k.box(u - 0.09, v + 1.34, 0.015, 0.2, 2.68, 0.09, green)
    fascia(k, [0.55, 0], [u, 0], v, out, [0, bend])
    k.box(0.53, v + 2.98, 0.17, 0.12, 0.72, 0.34, white)
    streetPlate(k, 6.35, v + 3.62, 1.45, 'CLARENDON STREET', 0.03)
    gutter(k, 0, w, 0, y + top)
    downpipe(k, 0.12, 0, v + 0.03, y + top - 0.1, 'metal:#7d858a')
  })
}
