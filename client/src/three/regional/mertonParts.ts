import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, face, panel, sheet, type Coat, type Point } from './homeFinish'
import { ring, type Hole } from './tenisonMasonry'
import { railIn, type Flight } from './mertonPlan'

// Joinery, arches and steps of Merton House and its outbuildings, drawn after the
// photographs named in blocks/w158932436.ts. Every piece is placed in the frame of a
// wall: x along it, y up and +z towards the viewer.
export const white = '#eceae3',
  iron = 'enamel:#1d1e1f',
  shutterGreen = 'enamel:#20332f',
  doorGreen = 'enamel:#1b3a35'
/** Louvres face the sky, so the gloss would turn them blue. */
const slat = 'matte:#1b2a26'
/** Brick and slate as they look in the photographs. */
export const gault = coat('gault:#b6a78c'),
  arched = coat('gault:#bdae93'),
  oldGault = coat('gault:#9d907c'),
  clean = coat('gault:#c0b08e'),
  slates = coat('slate:#7a736f')
const both = [-1, 1]
const panes = ['glass:#354153', 'glass:#2e3643']

export type Sash = {
  x: number
  w: number
  low: number
  top: number
  /** Panes across, then rows in the upper and in the lower sash. */
  cols: number
  rows: Vec2
  deep?: number
  /** White film over the lowest row, or net curtains at the sides. */
  inside?: 'film' | 'curtains'
}
/** A sash with thin bars. Its upper half stands a little further out. */
export function sashes(k: Kit, { x, w, low, top, cols, rows, deep = 0.1, inside }: Sash) {
  const t = 0.055,
    z = -deep,
    h = top - low,
    inner = w - 2 * t
  const rail = low + t + ((h - 2 * t) * rows[1]) / (rows[0] + rows[1])
  for (const s of both) k.box(x + (s * (w - t)) / 2, low + h / 2, z + 0.035, t, h, 0.08, white)
  k.box(x, top - t / 2, z + 0.03, inner, t, 0.07, white)
  k.box(x, low + t / 2 + 0.01, z + 0.025, inner, t + 0.02, 0.06, white)
  k.box(x, rail, z + 0.03, inner, 0.045, 0.06, white)
  for (const [i, count] of rows.entries()) {
    const [a, b] = i ? [low + t, rail] : [rail, top - t],
      out = z + (i ? 0.004 : 0.026)
    k.box(x, (a + b) / 2, out - 0.012, inner, b - a, 0.024, panes[i])
    if (inside === 'curtains')
      for (const s of both)
        sheet(
          k,
          x + s * inner * 0.39 - inner * 0.11,
          x + s * inner * 0.39 + inner * 0.11,
          a,
          b,
          out + 0.002,
          '#a9a79d'
        )
    if (inside === 'film' && i)
      sheet(k, x - inner / 2, x + inner / 2, a, a + (b - a) / count, out + 0.002, '#cfd3d6')
    for (let c = 1; c < cols; c++)
      k.box(x + (c / cols - 0.5) * inner, (a + b) / 2, out + 0.009, 0.022, b - a, 0.022, white)
    for (let r = 1; r < count; r++) k.box(x, a + ((b - a) * r) / count, out + 0.01, inner, 0.022, 0.02, white)
  }
}
/** Painted sill with a square nosing. */
export function sill(k: Kit, x: number, w: number, y: number, high = 0.11, deep = 0.1) {
  k.box(x, y - high / 2 + 0.01, 0.035 - deep / 2, w + 0.17, high, 0.09 + deep, white)
}

/** A pair of louvred leaves folded back on both sides of an opening. */
export function shutters(k: Kit, x: number, w: number, low: number, top: number, leaf = 0.52) {
  const h = top - low,
    y = (low + top) / 2
  const parts: Vec2[] = [
    [low + 0.2, low + h * 0.53 - 0.04],
    [low + h * 0.53 + 0.04, top - 0.08],
  ]
  for (const s of both) {
    const u = x + s * (w / 2 + 0.035 + leaf / 2)
    k.box(u, y, 0.022, leaf - 0.03, h - 0.02, 0.012, 'matte:#10191a')
    for (const e of both) k.box(u + e * (leaf / 2 - 0.03), y, 0.04, 0.06, h, 0.045, shutterGreen)
    k.box(u, low + 0.1, 0.04, leaf - 0.1, 0.2, 0.044, shutterGreen)
    k.box(u, low + h * 0.53, 0.04, leaf - 0.1, 0.08, 0.044, shutterGreen)
    k.box(u, top - 0.04, 0.04, leaf - 0.1, 0.08, 0.044, shutterGreen)
    for (const [a, b] of parts) {
      const n = Math.round((b - a) / 0.062)
      const [l, r] = [u - leaf / 2 + 0.055, u + leaf / 2 - 0.055]
      for (let i = 0; i < n; i++) {
        const v = a + ((b - a) * (i + 0.5)) / n
        const [lip, back, out] = [v - 0.021, 0.032, 0.058]
        const louvre = (p: Point, q: Point, up: number, z: number) => {
          k.tri(p, q, [r, up, z], slat)
          k.tri(p, [r, up, z], [l, up, z], slat)
        }
        louvre([l, lip, out], [r, lip, out], v + 0.022, back)
        louvre([l, lip - 0.009, out - 0.002], [r, lip - 0.009, out - 0.002], lip, out)
      }
    }
    // Pintles in the brickwork.
    for (const v of [low + 0.12, top - 0.12]) k.box(u - s * (leaf / 2 - 0.02), v, 0.05, 0.05, 0.05, 0.06, iron)
  }
}

/** Bricks on end round a circular head, their joints pointing to its centre. */
export function voussoirs(k: Kit, hole: Hole, wide: number, paint: Coat, z = 0.006) {
  const inner = ring(hole).slice(2),
    outer = ring(hole, wide).slice(2)
  let run = 0
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    const next = run + Math.hypot(c[0] - d[0], c[1] - d[1])
    face(
      k,
      [d, c, b, a].map(([x, y]): Point => [x, y, z]),
      paint,
      [
        [wide, run],
        [wide, next],
        [0, next],
        [0, run],
      ]
    )
    run = next
  }
}
/** Flat arch of bricks on end which lean outwards from the middle. */
export function flatArch(k: Kit, x: number, y: number, w: number, paint: Coat, high = 0.29, lean = 0.13) {
  const n = 6
  const at = (t: number, up: number): Point => [x + t * (w / 2 + up * lean), y + up * high, 0.006]
  for (let i = 0; i < n; i++) {
    const [t, u] = [(2 * i) / n - 1, (2 * (i + 1)) / n - 1],
      [r, s] = [(t * w) / 2, (u * w) / 2]
    face(k, [at(t, 0), at(u, 0), at(u, 1), at(t, 1)], paint, [
      [0, r],
      [0, s],
      [high, s],
      [high, r],
    ])
  }
}

/** A bent bar from one angle to another, measured from +x. */
export function bow(
  k: Kit,
  [x, y]: Vec2,
  r: number,
  [from, to]: Vec2,
  z: number,
  [wide, deep]: Vec2,
  tint: string,
  n = 10
) {
  for (let i = 0; i < n; i++) {
    const t = from + ((to - from) * (i + 0.5)) / n,
      l = 2 * (r + wide / 2) * Math.tan(Math.abs(to - from) / n / 2)
    k.box(x + r * Math.cos(t), y + r * Math.sin(t), z, l + 0.004, wide, deep, tint, 0, 0, t + Math.PI / 2)
  }
}
/** Half a disc of dark glass. */
function halfPane(k: Kit, [x, y]: Vec2, r: number, z: number, tint: string) {
  const n = 14
  const at = (i: number): Point => [x + r * Math.cos((i * Math.PI) / n), y + r * Math.sin((i * Math.PI) / n), z]
  for (let i = 0; i < n; i++) k.tri([x, y, z], at(i), at(i + 1), tint)
}
/** Bars like those over the door and at the top of the hall window: a small arch and two spokes. */
function spokes(k: Kit, at: Vec2, small: number, r: number, z: number, bar: number) {
  bow(k, at, small, [0, Math.PI], z, [bar, 0.03], white, 8)
  for (const t of [Math.PI / 3, (Math.PI * 2) / 3]) {
    const [a, b] = [small + 0.01, r]
    k.box(
      at[0] + ((a + b) / 2) * Math.cos(t),
      at[1] + ((a + b) / 2) * Math.sin(t),
      z,
      b - a,
      bar,
      0.03,
      white,
      0,
      0,
      t
    )
  }
}
/** Tall window of the staircase hall. The middle light has its own round head. */
export function hallWindow(k: Kit, { x, w, low, top }: { x: number; w: number; low: number; top: number }) {
  const z = -0.09,
    t = 0.06,
    r = w / 2 - t,
    spring = top - w / 2,
    rail = low + (spring - low) * 0.49
  halfPane(k, [x, spring], w / 2 - 0.02, z + 0.012, panes[0])
  bow(k, [x, spring], w / 2 - t / 2, [0, Math.PI], z + 0.035, [t, 0.08], white, 14)
  for (const s of both)
    k.box(x + s * (w / 2 - t / 2), (low + spring) / 2, z + 0.035, t, spring - low, 0.08, white)
  k.box(x, low + t / 2 + 0.01, z + 0.025, 2 * r, t + 0.03, 0.06, white)
  k.box(x, (rail + spring) / 2, z + 0.006, 2 * r, spring - rail, 0.024, panes[0])
  k.box(x, (low + rail) / 2, z - 0.012, 2 * r, rail - low, 0.024, panes[1])
  k.box(x, rail, z + 0.032, 2 * r, 0.05, 0.06, white)
  const third = (2 * r) / 3
  for (const s of both) {
    const u = x + (s * third) / 2
    k.box(u, (rail + spring) / 2, z + 0.027, 0.026, spring - rail, 0.03, white)
    k.box(u, (low + t + rail) / 2, z + 0.008, 0.024, rail - low - t, 0.026, white)
    // The outer lights are closed by a bar at the springing.
    k.box(x + s * third, spring, z + 0.027, third, 0.026, 0.03, white)
  }
  k.box(x, (rail + spring) / 2, z + 0.027, 2 * r, 0.026, 0.028, white)
  k.box(x, (low + t + rail) / 2, z + 0.008, 2 * r, 0.024, 0.026, white)
  spokes(k, [x, spring], third / 2, r, z + 0.027, 0.026)
}
/** Fanlight over the front door. */
export function fan(k: Kit, x: number, y: number, r: number, z: number) {
  halfPane(k, [x, y], r - 0.02, z, 'glass:#262d33')
  bow(k, [x, y], r - 0.03, [0, Math.PI], z + 0.03, [0.06, 0.08], white, 14)
  spokes(k, [x, y], 0.17, r - 0.05, z + 0.018, 0.034)
}

const tread = 'portland:#9b927f',
  nose = 'portland:#c2baa8'
/** Steps in front of a wall at z = 0. X is measured from their middle. */
export function flight(k: Kit, f: Flight, top: number, foot: number, rail = 0.92) {
  const { half, sides, landing, treads, run } = f
  const rise = (top - foot) / (treads + 1),
    low = foot - 0.3
  const [l, r] = [-sides[0], sides[1]]
  const slab = (a: number, b: number, y: number, h: number, z: number, d: number, tint: string) =>
    k.box((a + b) / 2, y - h / 2, z + d / 2, b - a, h, d, tint)
  slab(l, r, top, 0.13, 0, landing, tread)
  slab(l, r, top + 0.002, 0.028, landing - 0.03, 0.036, nose)
  for (let i = 1; i <= treads; i++) {
    const y = top - i * rise,
      z = landing + (i - 1) * run
    slab(-half, half, y, y - low, z, run, tread)
    slab(-half - 0.004, half + 0.004, y + 0.002, 0.026, z + run - 0.028, 0.034, nose)
  }
  // Iron rails: level round the landing, then down both sides.
  const post = (x: number, z: number, y: number, high: number, w = 0.016) =>
    k.box(x, y + high / 2, z, w, high, w, iron)
  const end = landing + treads * run - 0.05
  for (const [i, side] of [l, r].entries()) {
    const s = both[i],
      u = side - s * railIn,
      inner = s * (half - railIn)
    k.box(u, top + rail, landing / 2, 0.045, 0.02, landing - 0.02, iron)
    const n = Math.round(landing / 0.13)
    for (let j = 0; j <= n; j++) post(u, 0.02 + ((landing - 0.05) * j) / n, top, rail, j === n ? 0.03 : 0.016)
    if (Math.abs(u - inner) > 0.05)
      k.box((u + inner) / 2, top + rail, landing - 0.03, Math.abs(u - inner), 0.02, 0.045, iron)
    post(inner, landing - 0.03, top, rail, 0.03)
    const drop = treads * rise,
      fall = end - landing + 0.03
    k.box(
      inner,
      top + rail - drop / 2,
      (landing - 0.03 + end) / 2,
      0.05,
      0.022,
      Math.hypot(drop, fall),
      iron,
      Math.atan2(drop, fall)
    )
    for (let j = 1; j <= treads * 2; j++) {
      const z = landing - 0.03 + (fall * j) / (treads * 2),
        y = top - Math.ceil(j / 2) * rise,
        high = top + rail - (drop * j) / (treads * 2) - y
      post(inner, z, y, high, j === treads * 2 ? 0.03 : 0.016)
    }
  }
}

/** White fascia, black gutter and pipes are all the outbuildings have for ornament. */
export function pipe(k: Kit, x: number, top: number, foot: number, z = 0.075, wide = 0.05) {
  k.cyl(x, (top + foot) / 2, z, wide, wide, top - foot, iron, 8)
  for (let y = top - 0.4; y > foot + 0.3; y -= 1.75) k.cyl(x, y, z, wide * 1.35, wide * 1.35, 0.09, iron, 8)
}
/** Upright boards with dark joints. */
export function boards(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  z: number,
  tint: string,
  pitch = 0.16
) {
  sheet(k, l, r, low, top, z, tint)
  const n = Math.max(1, Math.round((r - l) / pitch))
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n
    sheet(k, x - 0.006, x + 0.006, low, top, z + 0.003, dim(tint, 0.62))
  }
}
/** Plain brick shaft with a slightly wider head and one row of cream pots for every line given. */
export function shaft(k: Kit, u: Vec2, v: Vec2, foot: number, top: number, rows: Vec2[], paint = oldGault) {
  const block = (by: number, low: number, high: number, tint: Coat) => {
    const ring: Vec2[] = [
      [u[0] - by, v[0] - by],
      [u[1] + by, v[0] - by],
      [u[1] + by, v[1] + by],
      [u[0] - by, v[1] + by],
    ]
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 4]
      k.at(a[0], 0, -a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), () =>
        panel(k, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), low, high, 0, tint, a[0] + a[1])
      )
    })
  }
  const head = top - 0.32
  block(0, foot, head, paint)
  block(0.05, head, top - 0.05, paint)
  k.box(
    (u[0] + u[1]) / 2,
    head + 0.004,
    -(v[0] + v[1]) / 2,
    u[1] - u[0] + 0.1,
    0.012,
    v[1] - v[0] + 0.1,
    '#6f675a'
  )
  k.box(
    (u[0] + u[1]) / 2,
    top - 0.03,
    -(v[0] + v[1]) / 2,
    u[1] - u[0] + 0.05,
    0.07,
    v[1] - v[0] + 0.05,
    'portland:#918b7d'
  )
  rows.forEach(([x, z], i) => {
    const h = 0.62 * (i % 3 === 1 ? 1.07 : 1)
    k.cyl(x, top + h / 2, -z, 0.105, 0.125, h, '#cdb491', 10)
    k.cyl(x, top + h - 0.03, -z, 0.125, 0.125, 0.06, '#cdb491', 10)
    k.cyl(x, top + h + 0.002, -z, 0.082, 0.082, 0.006, '#2a2522', 10)
  })
}
