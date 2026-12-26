import type { Vec2 } from '../../geo'
import { plainSash, sashWindow } from '../blocks/sashWindow'
import { terrain, type Kit } from '../kit'
import { pitch, plate, rect, type Point } from './magdaleneRiver'
import { flights, railHigh, railings, treads, type Row } from './quaysideLanePlan'
import { lining, pane, sides } from './quaysideLaneParts'
import { along } from './wallFrame'

// The late Victorian terraces on both sides of Portugal Street: gault brick under slated
// mansards, stone bays with pierced parapets, raised doors and railed areas. Every painter
// works in the frame of the front: X from its left end, Y above the foundation, +Z outdoors.
// Eaves, the break of the roof and the ridge follow the 2022 lidar surface.
export const gault = 'stock:#e8e0ca',
  sooty = 'stock:#c8bfa9',
  stone = 'portland:#c6b69d',
  darkStone = 'portland:#8f826d',
  slate = 'slate:#9a9fa6',
  iron = 'enamel:#20231f',
  gutter = 'enamel:#26292a',
  white = '#ece9df'
export const eaves = 7.7,
  kink = 10,
  inset = 1.4

export type Roof = { depth: number; ridge: number }
/** Outline of a gable from the front eaves over the ridge to the rear eaves. */
export const gable = ({ depth, ridge }: Roof, low: number): Vec2[] => [
  [0, low],
  [depth, low],
  [depth, eaves],
  [depth - inset, kink],
  [depth / 2, ridge],
  [inset, kink],
  [0, eaves],
]
/** Mansard between two party walls. */
export function mansard(k: Kit, l: number, r: number, { depth, ridge }: Roof) {
  const o = 0.16
  const at = (x: number, y: number, d: number): Point => [x, y, -d]
  const line: Vec2[] = [
    [-o, eaves - o * 1.2],
    [inset, kink],
    [depth / 2, ridge],
    [depth - inset, kink],
    [depth + o, eaves - o * 1.2],
  ]
  for (let i = 0; i < 4; i++) {
    const [[d, y], [e, z]] = i < 2 ? [line[i], line[i + 1]] : [line[i + 1], line[i]]
    pitch(k, [at(l, y, d), at(r, y, d), at(r, z, e), at(l, z, e)], slate)
  }
  // Dark ridge tiles, and a lead roll where the slope breaks.
  k.box((l + r) / 2, ridge + 0.03, -depth / 2, r - l, 0.12, 0.24, '#4b4f54')
  k.box((l + r) / 2, kink + 0.02, -inset, r - l, 0.05, 0.1, 'metal:#80868b')
  for (const d of [-0.2, depth + 0.2]) k.box((l + r) / 2, eaves - 0.16, -d, r - l, 0.12, 0.13, gutter)
}

/** Sash in a brick reveal, below a flat stone lintel. */
export function sash(k: Kit, x: number, sill: number, w: number, h: number, lintel = true) {
  sashWindow(k, x, sill + h / 2, -0.13, w - 0.02, h - 0.02, 1, white)
  k.box(x, sill - 0.05, 0.03, w + 0.2, 0.11, 0.2, darkStone)
  if (lintel) k.box(x, sill + h + 0.13, 0.008, w + 0.28, 0.25, 0.04, stone)
}

/** Canted stone bay with a pierced parapet, one or two storeys high. */
function stoneBay(k: Kit, x: number, { half, front, out }: Row['bay'], tall: boolean, base: number) {
  const plan: Vec2[] = [
    [x - half, 0],
    [x - front, out],
    [x + front, out],
    [x + half, 0],
  ]
  const storeys = tall ? [1.45, 4.85] : [1.45],
    top = tall ? 7.35 : 3.98
  plan.slice(1).forEach((b, i) => {
    const a = plan[i]
    along(k, a, b, (w) => {
      const lights = storeys.map((sill) => ({ sill, w: Math.min(0.92, w - 0.42), h: sill > 2 ? 1.95 : 2.1 }))
      // Brick up to the sill course, stone above it.
      pane(k, 0, base, w, 1.3, 0, gault)
      plate(
        k,
        rect(0, 1.3, w, top),
        lights.map((o) => rect(w / 2 - o.w / 2, o.sill, w / 2 + o.w / 2, o.sill + o.h)),
        stone
      )
      for (const { sill, w: g, h } of lights) {
        lining(k, w / 2 - g / 2, sill, w / 2 + g / 2, sill + h, 0, -0.13, stone)
        sashWindow(k, w / 2, sill + h / 2, -0.11, g - 0.02, h - 0.02, 1, white)
        k.box(w / 2, sill - 0.07, 0.04, w + 0.06, 0.13, 0.14, darkStone)
        k.box(w / 2, sill + h + 0.16, 0.03, w + 0.03, 0.08, 0.08, darkStone)
      }
      if (tall) k.box(w / 2, 4.05, 0.04, w + 0.06, 0.14, 0.14, darkStone)
      // Cornice, then the parapet with its row of rings.
      k.box(w / 2, top - 0.02, 0.07, w + 0.12, 0.14, 0.2, darkStone)
      k.box(w / 2, top + 0.27, 0, w, 0.44, 0.12, stone)
      k.box(w / 2, top + 0.52, 0.02, w + 0.06, 0.09, 0.2, darkStone)
      const n = i === 1 ? 5 : 3,
        run = Math.min(0.27 * n, w - 0.2)
      for (let j = 0; j < n; j++)
        k.cyl(
          w / 2 + ((j + 0.5) / n - 0.5) * run,
          top + 0.27,
          0.062,
          0.1,
          0.1,
          0.012,
          '#4d4335',
          10,
          Math.PI / 2
        )
      k.box(w / 2, 0.32, 0.012, Math.min(0.72, w - 0.3), 0.66, 0.03, white)
      k.box(w / 2, 0.32, 0.026, Math.min(0.6, w - 0.42), 0.55, 0.02, 'glass:#353f49')
    })
  })
  // Lead flat behind the parapet.
  const cap = plan.map(([u, v]): Point => [u, top + 0.08, v])
  k.tri(cap[0], cap[1], cap[2], 'metal:#8a9096')
  k.tri(cap[0], cap[2], cap[3], 'metal:#8a9096')
}

/** Brick dormer flush with the front, under a stone gablet or a flat stone cap. */
function dormer(k: Kit, x: number, flat: boolean, z = 0.02) {
  const w = 1.42,
    top = 9.95,
    deep = 2.3
  k.box(x, (eaves - 0.35 + top) / 2, z - deep / 2, w, top - eaves + 0.35, deep, sooty)
  k.box(x, 8.93, z + 0.004, 0.78, 1.34, 0.02, '#8f7f62')
  sashWindow(k, x, 8.93, z + 0.006, 0.74, 1.3, 1, white)
  k.box(x, 8.22, z + 0.04, 0.98, 0.09, 0.14, darkStone)
  k.box(x, 9.7, z + 0.01, 1.02, 0.16, 0.05, stone)
  if (flat) {
    k.box(x, top + 0.05, z - deep / 2 + 0.06, w + 0.16, 0.12, deep + 0.1, stone)
    k.box(x, top + 0.13, z - deep / 2, w - 0.1, 0.06, deep, 'metal:#8a9096')
    return
  }
  const rise = 0.42,
    e = w / 2 + 0.06
  plate(
    k,
    [
      [x - e, top],
      [x + e, top],
      [x, top + rise],
    ],
    [],
    stone,
    z + 0.02
  )
  for (const s of sides) {
    k.box(
      x + (s * e) / 2,
      top + rise / 2 + 0.03,
      z - 0.02,
      Math.hypot(e, rise) + 0.05,
      0.09,
      0.2,
      darkStone,
      0,
      0,
      -s * Math.atan2(rise, e)
    )
    pitch(
      k,
      [
        [x + s * e, top - 0.02, z],
        [x + s * e, top - 0.02, z - deep],
        [x, top + rise, z - deep],
        [x, top + rise, z],
      ],
      slate
    )
  }
}

function stack(k: Kit, x: number, z: number, foot: number, top: number) {
  k.box(x, (foot + top) / 2, z, 0.72, top - foot, 1.5, sooty)
  k.box(x, top - 0.25, z, 0.84, 0.13, 1.62, sooty)
  k.box(x, top + 0.02, z, 0.8, 0.1, 1.58, darkStone)
  for (let i = 0; i < 4; i++)
    k.cyl(x, top + 0.26, z - 0.54 + i * 0.36, 0.1, 0.13, 0.42, i % 3 ? '#b8774f' : '#cdb98f', 8)
}

function door(k: Kit, x: number, floor: number, tint: string) {
  const w = 0.92,
    h = 2.05,
    z = -0.2
  k.box(x, floor + h / 2, z, w - 0.1, h, 0.06, tint)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.03), floor + 1.26, z + 0.05, 0.06, 2.52, 0.12, white)
    for (const [y, high] of [
      [0.5, 0.62],
      [1.42, 0.95],
    ])
      k.box(x + s * 0.19, floor + y, z + 0.036, 0.27, high, 0.022, tint)
  }
  k.box(x, floor + h + 0.03, z + 0.05, w - 0.1, 0.07, 0.12, white)
  k.box(x, floor + h + 0.26, z + 0.01, w - 0.1, 0.4, 0.03, 'glass:#3b4650')
  k.box(x, floor + 2.5, z + 0.05, w, 0.05, 0.12, white)
  k.box(x, floor + 1.02, z + 0.045, 0.22, 0.045, 0.02, 'metal:#b9a25e')
  k.ball(x + 0.32, floor + 0.98, z + 0.07, 0.035, 0.035, 0.035, 'metal:#b9a25e')
}

/** Hooped iron railing along a line of the front, each pair of bars bent over into the next. */
function hoops(k: Kit, a: Vec2, b: Vec2, low: number) {
  along(k, [a[0], a[1]], [b[0], b[1]], (w) => {
    const n = Math.max(1, Math.round(w / 0.24)),
      each = w / n,
      top = railHigh - 0.09
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * each
      for (const s of sides) {
        k.box(x + s * each * 0.25, (low + top) / 2, 0, 0.016, top - low, 0.016, iron)
        k.box(x + s * each * 0.13, top + 0.035, 0, 0.078, 0.016, 0.016, iron, 0, 0, -s * 0.85)
      }
    }
    for (const y of [low + 0.12, top - 0.2]) k.box(w / 2, y, 0, w, 0.03, 0.012, iron)
  })
}

export type Look = {
  roofs: { l: number; r: number; roof: Roof }[]
  doors: string[]
  flatDormers?: boolean
  /** Small enamelled street name near the left end, or none. */
  plate?: number
}

/** The street front with its bays, dormers, roofs, steps and railings. */
export function terraceFront(k: Kit, row: Row, look: Look, base: number) {
  const { bays, doors, dormers, stacks, floor, bay } = row,
    w = row.front.w
  const upper = [...bays.filter((b) => !b.tall).map((b) => b.x), ...doors].map((x) => ({
    x,
    sill: 4.95,
    w: 0.95,
    h: 1.85,
  }))
  plate(
    k,
    rect(0, base, w, eaves),
    [
      ...upper.map((o) => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)),
      ...doors.map((x) => rect(x - 0.46, floor, x + 0.46, floor + 2.52)),
    ],
    gault
  )
  for (const o of upper) {
    lining(k, o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h, 0, -0.14, gault)
    sash(k, o.x, o.sill, o.w, o.h)
  }
  doors.forEach((x, i) => {
    lining(k, x - 0.46, floor, x + 0.46, floor + 2.52, 0, -0.22, stone)
    door(k, x, floor, look.doors[i % look.doors.length])
    k.box(x, floor + 2.68, 0.02, 1.2, 0.26, 0.09, stone)
    k.box(x, floor + 2.85, 0.05, 1.26, 0.08, 0.16, darkStone)
  })
  for (const { x, tall } of bays) stoneBay(k, x, bay, !!tall, base)
  // String course at the first floor, and the brick cornice.
  k.box(w / 2, 4.3, 0.02, w, 0.09, 0.05, sooty)
  k.box(w / 2, eaves - 0.42, 0.03, w, 0.1, 0.08, sooty)
  k.box(w / 2, eaves - 0.28, 0.06, w, 0.12, 0.14, sooty)
  for (const { l, r, roof } of look.roofs) mansard(k, l, r, roof)
  for (const x of dormers) dormer(k, x, !!look.flatDormers)
  for (const x of stacks) {
    const { roof } = look.roofs.find((o) => x >= o.l && x <= o.r)!
    stack(k, x, -roof.depth / 2 - 0.2, kink - 0.4, roof.ridge + 1.25)
  }
  for (const x of [0.15, ...stacks.slice(0, 3)]) {
    k.cyl(x, eaves / 2 + base / 2, 0.08, 0.045, 0.045, eaves - base - 0.3, gutter, 7)
    k.box(x, eaves - 0.45, 0.12, 0.22, 0.24, 0.18, gutter)
  }

  if (k.scope === 'building') return
  for (const flight of flights(row)) {
    const { l, r } = flight,
      steps = treads(row, flight),
      x = (l + r) / 2
    for (const { from, to, y } of steps) {
      k.box(x, y / 2 + base / 2, (from + to) / 2, r - l - 0.02, y - base, to - from, 'portland:#a69d8d')
      k.box(x, y - 0.025, to + 0.012, r - l + 0.02, 0.05, 0.05, 'portland:#b5ab99')
    }
    const last = steps[steps.length - 1]
    for (const s of [l + 0.05, r - 0.05]) {
      k.rod(s, floor + 0.92, 0.12, s, last.y + 0.92, last.to - 0.06, 0.022, iron, 6)
      k.rod(s, last.y - 0.1, last.to - 0.06, s, last.y + 0.94, last.to - 0.06, 0.022, iron, 6)
    }
  }
  terrain(k, () => {
    const lines = railings(row)
    for (const line of lines)
      for (let i = 0; i + 1 < line.length; i++) {
        const [a, b] = [line[i], line[i + 1]]
        if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.2) continue
        // A low stone kerb carries the bars.
        along(k, a, b, (w) => k.box(w / 2, 0.05, 0, w + 0.08, 0.14, 0.16, 'portland:#9d9485'))
        hoops(k, a, b, 0.1)
      }
    // The paved area below the pavement, seen between the bars.
    const n = Math.ceil(w / 5)
    for (let i = 0; i < n; i++)
      k.convexGround(
        [
          [(w * i) / n, 0],
          [(w * i) / n, row.rail],
          [(w * (i + 1)) / n, row.rail],
          [(w * (i + 1)) / n, 0],
        ],
        0.03,
        'flags:#8f8a80'
      )
  })
}

/** Plain rear wing of two storeys with a slate roof that leans on the main wall. */
export function rearWing(k: Kit, l: number, r: number, from: number, to: number, base: number, high = 6.4) {
  along(k, [r, -to], [l, -to], (w) => {
    pane(k, 0, base, w, high, 0, gault)
    for (const [x, y] of [
      [w * 0.3, 1.2],
      [w * 0.7, 4],
    ])
      plainSash(k, x, y + 0.7, 0.02, 0.9, 1.4)
  })
  const rise = 1.2
  for (const s of sides) {
    const x = s < 0 ? l : r
    along(k, s < 0 ? [x, -to] : [x, -from], s < 0 ? [x, -from] : [x, -to], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, s < 0 ? high + rise : high],
          [0, s < 0 ? high : high + rise],
        ],
        [],
        gault
      )
    )
  }
  pitch(
    k,
    [
      [r + 0.1, high - 0.05, -to - 0.12],
      [l - 0.1, high - 0.05, -to - 0.12],
      [l - 0.1, high + rise, -from],
      [r + 0.1, high + rise, -from],
    ],
    slate
  )
  k.box((l + r) / 2, high - 0.1, -to - 0.14, r - l + 0.2, 0.11, 0.12, gutter)
}

/** Rear wall between two points, with plain sashes at the middles given. */
export function rearWall(k: Kit, l: number, r: number, depth: number, base: number, xs: number[]) {
  along(k, [r, -depth], [l, -depth], (w) => {
    pane(k, 0, base, w, eaves, 0, gault)
    for (const x of xs)
      for (const y of [1.3, 4.6]) {
        if (r - x < 0.6 || x - l < 0.6) continue
        plainSash(k, r - x, y + 0.8, 0.02, 0.95, 1.6)
        k.box(r - x, y - 0.05, 0.05, 1.12, 0.1, 0.14, darkStone)
      }
  })
}
