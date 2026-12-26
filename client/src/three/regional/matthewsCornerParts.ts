import type { Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { railHigh } from './matthewsCornerPlan'
import { ring } from './tenisonMasonry'

// Windows, doors, lead canopies, dormers, stacks and railings of the corner blocks
// of St Matthew's Gardens. Sizes are taken from the squared front of 74 to 80 in an
// estate agent's photograph of June 2025, where a course of bricks is 75 mm. The
// photographs are listed in matthewsCorner.ts.

export const white = '#ebe8df',
  black = 'enamel:#24272a',
  lead = '#8b9498'
export const both = [-1, 1]
const frame = '#f0efea',
  heads = coat('painted:#d8be98'),
  stackCream = coat('render:#dccfae')

// Openings. X runs along the wall and the face of the wall is at z = 0.
export type Opening = { x: number; w: number; low: number; top: number; rise?: number }
/** A brick arch over an opening, with its joints towards the centre. */
export function brickArch(k: Kit, { x, w, low, top, rise = 0 }: Opening, z = 0.014, deep = 0.225) {
  const hole = { x, w, sill: low, head: top, rise }
  const [a, b] = [ring(hole).slice(2), ring(hole, deep).slice(2)]
  let run = 0
  for (let i = 1; i < a.length; i++) {
    const l = Math.hypot(b[i][0] - b[i - 1][0], b[i][1] - b[i - 1][1])
    const at = ([u, v]: Vec2): Point => [u, v, z]
    face(k, [at(a[i - 1]), at(a[i]), at(b[i]), at(b[i - 1])], heads, [
      [0, run],
      [0, run + l],
      [deep, run + l],
      [deep, run],
    ])
    run += l
  }
}
/** A course of bricks on end over a flat head. */
export function soldiers(k: Kit, x: number, y: number, w: number, high = 0.215) {
  const [l, r] = [x - w / 2, x + w / 2]
  face(
    k,
    [
      [l, y, 0.012],
      [r, y, 0.012],
      [r, y + high, 0.012],
      [l, y + high, 0.012],
    ],
    heads,
    [
      [0, l],
      [0, r],
      [high, r],
      [high, l],
    ]
  )
}
const sill = (k: Kit, x: number, y: number, w: number) => k.box(x, y - 0.05, 0.035, w + 0.2, 0.1, 0.19, white)
export const deep = 0.09
/** White board which fills the arch over a sash. */
function headBoard(k: Kit, { x, w, top, rise = 0 }: Opening) {
  if (rise) sheet(k, x - w / 2, x + w / 2, top - rise - 0.02, top, -deep + 0.034, frame)
}
/** A sash with one pane or two across each half. */
export function sash(k: Kit, o: Opening, panes: 1 | 2) {
  const { x, w, low, top, rise = 0 } = o
  sashWindow(k, x, (low + top - rise) / 2, -deep, w, top - rise - low, panes, frame)
  headBoard(k, o)
  sill(k, x, low, w)
}
/** Sash between two narrow ones, with broad white boxes for their weights. */
export function triple(k: Kit, o: Opening) {
  const { x, w, low, top, rise = 0 } = o
  const y = (low + top - rise) / 2,
    h = top - rise - low
  const side = 0.37
  sashWindow(k, x, y, -deep, 0.84, h, 2, frame)
  for (const s of both) {
    sashWindow(k, x + s * (w / 2 - side / 2), y, -deep, side, h, 1, frame)
    const [a, b] = [0.42, w / 2 - side]
    k.box(x + (s * (a + b)) / 2, y, -deep + 0.036, b - a, h, 0.074, frame)
  }
  headBoard(k, o)
  sill(k, x, low, w)
}
/** Black bars in front of an opening down to the floor. */
export function bars(k: Kit, x: number, foot: number, w: number, high = 1.12) {
  for (const y of [foot + 0.05, foot + high]) k.box(x, y, 0.1, w, 0.035, 0.035, black)
  const n = Math.round(w / 0.115)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, foot + high / 2, 0.1, 0.016, high, 0.016, black)
  for (const s of both)
    for (const y of [foot + 0.05, foot + high]) k.box(x + (s * w) / 2, y, 0.045, 0.03, 0.03, 0.12, black)
}
export const leaf = 1.02
/** French window or garden door between two narrow sashes. */
export function french(k: Kit, { x, w, low, top, rise = 0 }: Opening, foot: number, railed: boolean) {
  const head = top - rise,
    side = (w - leaf) / 2 - 0.16
  for (const s of both) {
    const u = x + s * (w / 2 - side / 2)
    sashWindow(k, u, (low + head) / 2, -deep, side, head - low, 1, frame)
    k.box(u - s * 0.02, low - 0.05, 0.035, side + 0.14, 0.1, 0.19, white)
    k.box(x + s * (leaf / 2 + 0.08), (low + head) / 2, -deep + 0.036, 0.18, head - low, 0.078, frame)
  }
  const y = (foot + head) / 2,
    h = head - foot
  for (const s of both) k.box(x + s * (leaf / 2 - 0.07), y, -deep + 0.03, 0.14, h, 0.07, frame)
  for (const [at, t] of [
    [foot + 0.1, 0.2],
    [head - 0.06, 0.12],
  ])
    k.box(x, at, -deep + 0.03, leaf - 0.28, t, 0.066, frame)
  sheet(k, x - leaf / 2 + 0.13, x + leaf / 2 - 0.13, foot + 0.19, head - 0.11, -deep + 0.012, 'glass:#354153')
  k.box(x, foot - 0.03, 0.02, leaf + 0.06, 0.07, 0.2, railed ? '#5d6263' : white)
  if (railed) bars(k, x, foot, leaf + 0.14)
  if (rise) headBoard(k, { x, w, low, top, rise })
}

/** Lead canopy with a hollow curve on all three sides. */
export function hood(k: Kit, x: number, y: number) {
  const metal = { ...coat('zinc:#8d979b') }
  // Part of the reach left at each height.
  const line: Vec2[] = [
    [1, 0],
    [0.77, 0.07],
    [0.55, 0.17],
    [0.36, 0.31],
    [0.2, 0.5],
    [0.09, 0.66],
    [0, 0.76],
  ]
  const at = (s: number, [f, h]: Vec2, front: boolean): Point => [
    x + s * (0.31 + 0.6 * f),
    y + 0.13 + h,
    front ? 0.02 + 0.88 * f : 0,
  ]
  const tone = [0.86, 0.92, 0.98, 1, 0.94, 0.88]
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    const paint = { ...metal, gain: metal.gain * tone[i - 1] }
    const quads: Point[][] = [
      [at(-1, p, true), at(1, p, true), at(1, q, true), at(-1, q, true)],
      [at(-1, p, false), at(-1, p, true), at(-1, q, true), at(-1, q, false)],
      [at(1, p, true), at(1, p, false), at(1, q, false), at(1, q, true)],
    ]
    for (const quad of quads)
      face(
        k,
        quad,
        paint,
        quad.map(([u, v, z]): Vec2 => [u + z, v])
      )
  }
  // Moulded white edge, its underside, and the lead dressed up the wall.
  k.box(x, y + 0.095, 0.455, 1.84, 0.07, 0.93, white)
  k.box(x, y + 0.03, 0.43, 1.74, 0.08, 0.86, white)
  for (const s of both)
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]].map((m) => at(s, m, false))
      k.box(
        (p[0] + q[0]) / 2 + s * 0.03,
        (p[1] + q[1]) / 2 + 0.03,
        0.012,
        0.16,
        q[1] - p[1] + 0.05,
        0.024,
        lead
      )
    }
  k.box(x, y + 0.92, 0.012, 0.68, 0.1, 0.03, lead)
}
/** Blue street door with two glazed panels, under its canopy. */
export function streetDoor(k: Kit, x: number, step: number, head: number, lampTo: number) {
  const w = 0.92,
    z = -0.12
  k.box(x, step - 0.06, 0.1, w + 0.12, 0.12, 0.42, 'concrete:#b9b3a6')
  for (const s of both)
    k.box(x + s * (w / 2 - 0.035), (step + head) / 2, z + 0.05, 0.07, head - step, 0.1, frame)
  k.box(x, head - 0.035, z + 0.05, w - 0.14, 0.07, 0.1, frame)
  const top = Math.min(head - 0.07, step + 1.98)
  if (head - 0.07 - top > 0.02)
    k.box(x, (top + head - 0.07) / 2, z + 0.035, w - 0.14, head - 0.07 - top, 0.07, frame)
  const blue = '#1f2f7a'
  k.box(x, (step + top) / 2, z + 0.02, w - 0.14, top - step, 0.05, blue)
  for (const s of both) {
    const u = x + s * 0.175
    sheet(k, u - 0.135, u + 0.135, step + 0.98, top - 0.14, z + 0.047, dim(blue, 0.7))
    sheet(k, u - 0.115, u + 0.115, step + 1, top - 0.16, z + 0.05, 'glass:#4b5a66')
    sheet(k, u - 0.13, u + 0.13, step + 0.16, step + 0.82, z + 0.047, dim(blue, 0.82))
  }
  k.box(x - lampTo * 0.3, step + 1.05, z + 0.075, 0.03, 0.36, 0.05, 'metal:#c4c2ba')
  // Round light and entry panel towards the triple window.
  const u = x + lampTo * (w / 2 + 0.26)
  k.ball(u, step + 1.78, 0.03, 0.165, 0.165, 0.07, black)
  k.ball(u, step + 1.78, 0.05, 0.125, 0.125, 0.075, '#e9e6d8')
  k.box(u - lampTo * 0.06, step + 1.32, 0.02, 0.14, 0.36, 0.04, 'metal:#8e8c86')
}

export const frenchHoles = (x: number, w: number, low: number, top: number, foot: number): Opening[] => [
  { x: x - (w + leaf) / 4, w: (w - leaf) / 2, low, top },
  { x, w: leaf, low: foot, top },
  { x: x + (w + leaf) / 4, w: (w - leaf) / 2, low, top },
]
/** Thin round moulding on the render over the first-floor window. */
export function reliefArch(k: Kit, x: number, y: number, w: number) {
  const n = 12,
    r = w / 2
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * (i + 0.5)) / n
    k.box(
      x + r * Math.cos(t),
      y + r * Math.sin(t),
      0.03,
      (Math.PI * r) / n + 0.02,
      0.085,
      0.09,
      '#ddcfa4',
      0,
      0,
      t + Math.PI / 2
    )
  }
}

/** White dormer with a flat top. X and y are its middle on the wall and the foot of its window. */
export function dormer(k: Kit, x: number, y: number) {
  k.box(x, y + 0.4, -0.55, 0.76, 0.86, 0.9, white)
  k.box(x, y + 0.86, -0.5, 0.92, 0.08, 1.1, white)
  k.box(x, y + 0.915, -0.5, 0.9, 0.035, 1.08, lead)
  const z = -0.095
  sheet(k, x - 0.28, x + 0.28, y + 0.13, y + 0.69, z, frame)
  sheet(k, x - 0.235, x + 0.235, y + 0.175, y + 0.645, z + 0.004, 'glass:#354153')
  k.box(x, y + 0.41, z + 0.012, 0.03, 0.5, 0.02, frame)
  k.box(x, y + 0.41, z + 0.012, 0.5, 0.03, 0.02, frame)
}
/** Cream stack with a stepped cap and two pots. Its long side runs north and south. */
export function stack(k: Kit, [x, y]: Vec2, foot: number, top: number, d: Vec2) {
  k.at(x, 0, -y, Math.atan2(d[1], d[0]), () => {
    const { tint } = stackCream
    const steps: [number, number, number, number][] = [
      [0.94, 0.62, foot, top - 0.36],
      [1.02, 0.7, top - 0.36, top - 0.29],
      [0.96, 0.64, top - 0.29, top - 0.2],
      [1.08, 0.76, top - 0.2, top - 0.14],
      [1.2, 0.88, top - 0.14, top - 0.05],
      [1.06, 0.74, top - 0.05, top],
    ]
    for (const [w, dd, a, b] of steps) k.box(0, (a + b) / 2, 0, w, b - a, dd, tint)
    k.box(0, foot + 0.36, 0, 1, 0.34, 0.68, lead)
    for (const s of both) {
      k.cyl(s * 0.24, top + 0.18, 0, 0.1, 0.115, 0.38, '#96573f', 10)
      k.cyl(s * 0.24, top + 0.36, 0, 0.122, 0.122, 0.05, '#a26249', 10)
      k.cyl(s * 0.24, top + 0.386, 0, 0.08, 0.08, 0.004, '#1d1a19', 10)
    }
  })
}

/** A length of railing on its kerb of dark bricks. */
export function rail(k: Kit, w: number, closed: boolean) {
  k.box(0, 0.02, 0, w, 0.2, 0.2, 'brick:#5a616b')
  for (const y of [0.2, railHigh - 0.13]) k.box(0, y, 0, w, 0.028, 0.034, black)
  const n = Math.max(1, Math.round(w / 0.115))
  for (let i = 1; i < n; i++)
    k.box((i / n - 0.5) * w, railHigh / 2 + 0.05, 0, 0.015, railHigh - 0.12, 0.015, black)
  for (const s of closed ? both : [-1]) {
    k.box((s * w) / 2, railHigh / 2, 0, 0.042, railHigh + 0.06, 0.042, black)
    k.ball((s * w) / 2, railHigh + 0.05, 0, 0.032, 0.04, 0.032, black)
  }
}
