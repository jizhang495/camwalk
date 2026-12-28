import type { Vec2 } from '../../geo'
import { spray } from '../blocks/planting'
import { sashWindow, type SashLights } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { gauged, halfRound, lining, planes, rect, roundRing, sides } from './bridgeLaneParts'
import { panel, type Coat } from './homeFinish'
import { plate, type Point } from './magdaleneRiver'
import type { Bay, Cage, Stoop } from './portugalPlan'
import { leaf, outline, type Hole } from './quaysideParts'
import { along } from './wallFrame'

// Doors, steps, ironwork and painted sashes of the small houses of 9 to 29
// Portugal Place. Painters work in the frame of a wall: X from its left end as
// seen from outside, Y above the foundation and +Z facing outdoors.
// https://commons.wikimedia.org/wiki/File:23-27_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://commons.wikimedia.org/wiki/File:28-29_Portugal_Place,_Cambridge.jpg (31 October 2021)
// Brick is tinted towards grey, because the scan itself is a warm yellow.
export const gault = 'stock:#d3dad0',
  gaultArch = 'stock:#fbf3dd',
  yellow = 'stock:#fffbea',
  white = 'paintedStock:#f1efe9',
  cream = 'paintedStock:#f0e9dc',
  mint = 'paintedStock:#e8efe8',
  pink = 'paintedStock:#e6cdc4',
  reveal = 'paintedStock:#f1f0ec',
  slate = 'slate:#8f959b',
  black = 'enamel:#1c1e1d',
  trim = '#ebe9e2',
  york = 'stone:#a9a08e',
  brass = 'metal:#b3935a'
const rust = 'matte:#8a5b3d',
  dark = 'glass:#2e3643'

export type Sash = Hole & {
  lights?: SashLights
  /** Rubbed brick over the opening. */
  arch?: number
  /** Painted sill and frame. */
  paint?: string
  box?: 'flowers' | 'iron'
}
export type Door = {
  x: number
  floor: number
  spring: number
  w?: number
  paint: string
  /** The square shoulders under the arch are white on every front. */
  plain?: true
}
/** A length of front in one finish. */
export type Zone = { l: number; r: number; tint: string; head?: string; top?: number }

export const doorRing = ({ x, floor, spring, w = 0.96 }: Door) => roundRing(x, floor, w, spring)

/** Sash window in white painted reveals with a stone sill. */
export function sash(k: Kit, o: Sash, head: string) {
  const { x, sill, w, h, lights = 3, paint = trim } = o
  gauged(k, { x, sill, w, h }, head)
  lining(k, outline({ x, sill, w, h }), 0, -0.13, reveal)
  sashWindow(k, x, sill + h / 2, -0.135, w, h, lights, paint)
  k.box(x, sill - 0.04, 0.02, w + 0.2, 0.09, 0.2, '#e6e4dd')
  if (o.box) planter(k, x, sill, w - 0.1, o.box === 'iron')
}

/** Trough of plants on a sill, black iron or green box. */
export function planter(k: Kit, x: number, sill: number, w: number, iron: boolean) {
  k.box(x, sill + 0.1, 0.2, w, 0.17, 0.18, iron ? '#2a2c2b' : '#26463a')
  if (iron)
    for (const y of [0.03, 0.2]) {
      k.box(x, sill + y, 0.31, w + 0.12, 0.02, 0.02, black)
      for (const s of sides) k.box(x + s * (w / 2 + 0.06), sill + y, 0.16, 0.02, 0.02, 0.3, black)
    }
  const n = Math.max(3, Math.round(w / 0.3))
  for (let i = 0; i < n; i++)
    spray(
      k,
      x + ((i + 0.5) / n - 0.5) * (w - 0.1),
      sill + 0.2,
      0.2,
      0.2 + (i % 2) * 0.04,
      i % 2 ? '#c6414f' : undefined
    )
}

/** Six-panel door under a plain half-round light, deep in white painted reveals with square imposts. */
export function doorway(k: Kit, d: Door, head: string) {
  const { x, floor, spring, w = 0.96, paint } = d,
    r = w / 2,
    z = -0.34,
    h = spring - floor
  lining(k, doorRing(d), 0, z, reveal)
  halfRound(k, x, spring, r, 0.24, head)
  for (const s of sides) k.box(x + s * (r + 0.09), spring - 0.02, 0.025, 0.24, 0.13, 0.09, '#eeece6')
  k.box(x, floor + h / 2, z - 0.01, w, h, 0.05, paint)
  // Frame and transom.
  for (const s of sides) k.box(x + s * (r - 0.04), floor + h / 2, z + 0.03, 0.07, h, 0.08, trim)
  k.box(x, spring - 0.02, z + 0.035, w - 0.14, 0.1, 0.1, trim)
  const leaf = w - 0.16
  for (const s of sides)
    for (const [c, high] of [
      [0.27, 0.46],
      [1.2, 1.05],
    ]) {
      if (floor + c + high / 2 > spring - 0.1) continue
      k.box(x + s * leaf * 0.24, floor + c, z + 0.02, leaf * 0.36, high, 0.02, paint)
      k.box(x + s * leaf * 0.24, floor + c, z + 0.031, leaf * 0.25, high - 0.12, 0.014, paint)
    }
  k.box(x, floor + 0.74, z + 0.025, 0.26, 0.055, 0.025, brass)
  k.ball(x, floor + 0.95, z + 0.05, 0.035, 0.035, 0.035, brass)
  k.box(x, floor + 0.05, z + 0.03, leaf, 0.1, 0.03, '#4b3526')
  // Half-round light with a white rim.
  const n = 10
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j): Vec2 => [Math.cos((Math.PI * j) / n), Math.sin((Math.PI * j) / n)])
    k.tri([x, spring, z], [x + r * a[0], spring + r * a[1], z], [x + r * b[0], spring + r * b[1], z], dark)
    const p = (q: Vec2, t: number): [number, number, number] => [x + t * q[0], spring + t * q[1], z + 0.05]
    k.tri(p(a, r), p(b, r), p(b, r - 0.06), trim)
    k.tri(p(a, r), p(b, r - 0.06), p(a, r - 0.06), trim)
  }
}

/** Stone steps on brick between two iron handrails. FOOT is the ground at their front. */
export function stoop(k: Kit, s: Stoop, foot: number, brick = gault) {
  const { x, w, out, floor, side = 0 } = s,
    rise = floor - foot,
    n = Math.max(1, Math.round(rise / 0.2)),
    step = rise / n,
    low = foot - 0.35
  if (side) {
    // Landing before the door, with the flight along the wall from the left.
    k.box(x, (low + floor - 0.07) / 2, out / 2 - 0.01, w, floor - 0.07 - low, out - 0.02, brick)
    k.box(x, floor - 0.035, out / 2, w + 0.04, 0.07, out + 0.03, york)
    for (let i = 1; i < n; i++) {
      const top = floor - i * step,
        tread = side / (n - 1),
        r = x - w / 2 - (i - 1) * tread
      k.box(r - tread / 2, (low + top - 0.07) / 2, out / 2 - 0.02, tread, top - 0.07 - low, out - 0.04, brick)
      k.box(r - tread / 2 - 0.01, top - 0.035, out / 2, tread + 0.04, 0.07, out, york)
    }
  } else
    for (let i = 0; i < n; i++) {
      const top = floor - i * step,
        deep = out * ((i + 1) / n),
        back = out * (i / n)
      k.box(x, (low + top - 0.07) / 2, (deep + back) / 2 - 0.02, w - 0.06, top - 0.07 - low, deep - back, brick)
      k.box(x, top - 0.035, (deep + back) / 2, w, 0.07, deep - back + 0.04, york)
    }
  const bar = (u: number, z: number, y: number, Y: number, t = 0.02) =>
    k.box(u, (y + Y) / 2, z, t, Y - y, t, black)
  if (s.rail === 'bars') {
    // Close bars round the outer side and the far end of the landing.
    const z = out - 0.05,
      [l, r] = [x - w / 2 + 0.03, x + w / 2 - 0.03],
      top = floor + 0.92
    const m = 11
    for (let i = 0; i <= m; i++) bar(l + ((r - l) * i) / m, z, floor, top, i % m ? 0.016 : 0.03)
    for (let i = 1; i < 6; i++) bar(r, 0.05 + ((z - 0.05) * i) / 6, floor, top, 0.016)
    k.box(x, top, z, w, 0.03, 0.04, black)
    k.box(r, top, z / 2, 0.04, 0.03, z, black)
    k.rod(l, top, z, l - side + 0.05, foot + step + 0.88, z, 0.018, black, 5)
    bar(l - side + 0.05, z, foot, foot + step + 0.9, 0.03)
    return
  }
  const up = 0.86,
    [high, end] = [floor + up, foot + step + up],
    [z0, z1] = [0.03, out - 0.07],
    level = (z: number) => high + ((end - high) * (z - z0)) / (z1 - z0),
    tread = (z: number) => floor - Math.min(n - 1, Math.floor((z / out) * n)) * step
  for (const t of sides) {
    const u = x + t * (w / 2 - 0.05)
    k.rod(u, high, z0 - 0.05, u, end, z1, 0.017, black, 5)
    // The end of the handrail curls under.
    k.rod(u, end, z1, u, end - 0.09, z1 + 0.055, 0.017, black, 5)
    k.rod(u, end - 0.09, z1 + 0.055, u, end - 0.12, z1 + 0.01, 0.015, black, 5)
    bar(u, z1, tread(z1), end, 0.028)
    if (s.rail === 'plain') {
      for (let i = 1; i < 3; i++) {
        const z = z0 + ((z1 - z0) * i) / 3
        bar(u, z, tread(z), level(z))
      }
      continue
    }
    // A cast panel with crossed bars between two uprights.
    const [a, b] = [z0 + (z1 - z0) * 0.32, z0 + (z1 - z0) * 0.72]
    for (const z of [a, b]) bar(u, z, tread(z), level(z))
    bar(u, z0 + 0.02, floor, high)
    const foot2 = tread(a) + 0.1,
      m = (a + b) / 2,
      d = (b - a) / 2
    for (const y of [foot2, foot2 + 0.17, level(b) - 0.24, level(b) - 0.07])
      k.box(u, y, m, 0.014, 0.016, b - a, black)
    bar(u, m, foot2 + 0.17, level(b) - 0.24, 0.014)
    for (const y of [foot2 + 0.085, level(b) - 0.155])
      for (const q of sides) k.rod(u, y - 0.075, m - q * d * 0.8, u, y + 0.075, m + q * d * 0.8, 0.008, black, 4)
    for (const q of sides) k.rod(u, level(b) - 0.24, m, u, level(b) - 0.42, m + q * d, 0.008, black, 4)
  }
}

/** Bars bent like a bow from the wall down to the paving, with a white cellar light behind them. */
export function cage(k: Kit, c: Cage, foot: number) {
  const { x, w, out, high } = c,
    paint = c.rust ? rust : black,
    n = Math.round(w / 0.12)
  const curve: Vec2[] = [
    [0.02, high],
    [out * 0.42, high * 0.97],
    [out * 0.8, high * 0.68],
    [out, high * 0.3],
    [out * 0.96, 0.02],
  ]
  for (let i = 0; i <= n; i++) {
    const u = x + (i / n - 0.5) * w
    for (let j = 1; j < curve.length; j++)
      k.rod(u, foot + curve[j - 1][1], curve[j - 1][0], u, foot + curve[j][1], curve[j][0], 0.01, paint, 4)
  }
  for (const [z, y] of [
    [out * 0.96, 0.03],
    [out * 0.8, high * 0.68],
    [0.03, high],
  ])
    k.box(x, foot + y, z, w + 0.03, 0.024, 0.024, paint)
  const top = foot + high - 0.1
  k.box(x, top / 2 + foot / 2, 0.017, w - 0.12, top - foot, 0.024, '#e9e7e0')
  k.box(x, top / 2 + foot / 2 - 0.02, 0.028, w - 0.24, top - foot - 0.12, 0.016, dark)
  k.box(x, top / 2 + foot / 2, 0.04, 0.03, top - foot - 0.1, 0.014, '#e9e7e0')
  k.box(x, foot + 0.02, out / 2 + 0.05, w + 0.16, 0.05, out + 0.16, york)
}

/** One front of several houses, each length in its own finish, cut round every opening. */
export function fronts(k: Kit, base: number, top: number, zones: Zone[], lights: Sash[], doors: Door[] = []) {
  for (const { l, r, tint, head = tint, top: high = top } of zones) {
    const own = lights.filter(({ x }) => x > l && x < r),
      entries = doors.filter(({ x }) => x > l && x < r)
    plate(
      k,
      rect(l, base, r, high),
      [...own.map(({ x, sill, w, h }) => outline({ x, sill, w, h })), ...entries.map(doorRing)],
      tint
    )
    for (const o of own) sash(k, o, head)
    for (const d of entries) doorway(k, d, head)
  }
}

export type Storey = {
  sill: number
  h: number
  cheek: number
  pane: number
  lights?: SashLights
  side?: SashLights
  /** Casements under a transom, this many in front and one in each cheek. */
  casement?: number
}
/** Canted bay with a sash in each face. A FRAME stands proud of the wall, in dark paint. */
export function bay(
  k: Kit,
  b: Bay,
  [foot, head]: [number, number],
  storeys: Storey[],
  { tint, frame, cap = 'metal:#7f878d', under }: { tint: string | Coat; frame?: string; cap?: string; under?: string }
) {
  const { x, half, front, out } = b
  const plan: Vec2[] = [
    [x - half, 0],
    [x - front, out],
    [x + front, out],
    [x + half, 0],
  ]
  let distance = 0
  for (let i = 0; i < 3; i++) {
    const [p, q] = [plan[i], plan[i + 1]],
      run = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
      const lights = storeys.map(
        ({ sill, h, cheek, pane, casement, lights = 2, side = 1 }): Sash & { casement?: number } => ({
          x: 0,
          casement: casement && (i === 1 ? casement : 1),
          sill,
          h,
          w: i === 1 ? pane : cheek,
          lights: i === 1 ? lights : side,
        })
      )
      if (typeof tint === 'string') plate(k, rect(-run / 2, foot, run / 2, head), lights.map(outline), tint)
      else {
        // Keep the grain continuous round both corners and across the window openings.
        const edge = run / 2,
          phase = distance + edge
        let low = foot
        for (const { sill, h, w } of lights) {
          panel(k, -edge, edge, low, sill, 0, tint, phase)
          panel(k, -edge, -w / 2, sill, sill + h, 0, tint, phase)
          panel(k, w / 2, edge, sill, sill + h, 0, tint, phase)
          low = sill + h
        }
        panel(k, -edge, edge, low, head, 0, tint, phase)
      }
      for (const o of lights) {
        const { sill, w, h, lights: n = 1 } = o,
          y = sill + h / 2
        lining(k, outline(o), 0, -0.1, frame ?? reveal)
        if (o.casement) casements(k, 0, sill, w, h, o.casement, -0.07)
        else sashWindow(k, 0, y, -0.105, w, h, n, trim)
        if (frame) {
          for (const s of sides) k.box(s * (w / 2 + 0.055), y, 0.018, 0.11, h + 0.22, 0.05, frame)
          k.box(0, sill + h + 0.06, 0.019, w, 0.12, 0.05, frame)
          k.box(0, sill - 0.05, 0.045, Math.min(run, w + 0.3), 0.1, 0.12, frame)
        } else k.box(0, sill - 0.04, 0.03, w + 0.12, 0.08, 0.14, '#e9e7e0')
      }
    })
    distance += run
  }
  const flat = (y: number, paint: string, grow = 0) => {
    const [a, q, c, d] = plan.map(([u, v]): [number, number, number] => [
      x + (u - x) * (1 + grow),
      y,
      v ? v + grow : 0,
    ])
    k.tri(a, q, c, paint)
    k.tri(a, c, d, paint)
  }
  if (foot > 0.5) flat(foot, under ?? (typeof tint === 'string' ? tint : trim))
  // Lead or felt over the head, with a thin edge.
  flat(head + 0.07, cap, 0.07)
  flat(head - 0.005, frame ?? trim, 0.07)
  for (let i = 0; i < 3; i++) {
    const [p, q] = [plan[i], plan[i + 1]].map(([u, v]): Vec2 => [x + (u - x) * 1.07, v ? v + 0.07 : 0])
    k.tri([p[0], head - 0.01, p[1]], [q[0], head - 0.01, q[1]], [q[0], head + 0.07, q[1]], frame ?? trim)
    k.tri([p[0], head - 0.01, p[1]], [q[0], head + 0.07, q[1]], [p[0], head + 0.07, p[1]], frame ?? trim)
  }
}

/** Black gutter on a board under the slates. */
export function gutter(k: Kit, l: number, r: number, y: number, out = 0.17) {
  k.box((l + r) / 2, y - 0.1, 0.036, r - l, 0.16, 0.06, black)
  k.box((l + r) / 2, y - 0.02, out - 0.06, r - l, 0.09, 0.13, black)
}

/** Cast-iron spears between two points in front of a wall, at Z from it. */
export function spears(k: Kit, l: number, r: number, z: number, foot: number, high = 1.12, hoops = false) {
  const n = Math.max(1, Math.round((r - l) / (hoops ? 0.13 : 0.12)))
  for (const y of [0.12, high - 0.14]) k.box((l + r) / 2, foot + y, z, r - l, 0.035, 0.02, black)
  for (let i = 0; i <= n; i++) {
    const u = l + ((r - l) * i) / n
    k.box(u, foot + high / 2, z, 0.017, high, 0.017, black)
    if (!hoops) k.cyl(u, foot + high + 0.05, z, 0, 0.022, 0.12, black, 4)
    else if (i < n && i % 2 === 0) {
      const v = l + ((r - l) * (i + 1)) / n,
        m = (u + v) / 2,
        d = (v - u) / 2,
        top = foot + high
      k.rod(u, top, z, m - d * 0.6, top + 0.07, z, 0.009, black, 4)
      k.rod(m - d * 0.6, top + 0.07, z, m + d * 0.6, top + 0.07, z, 0.009, black, 4)
      k.rod(m + d * 0.6, top + 0.07, z, v, top, z, 0.009, black, 4)
    }
  }
}

/** Area railing with short returns to the wall. */
export function area(k: Kit, l: number, r: number, out: number, foot: number, hoops = false) {
  k.box((l + r) / 2, foot + 0.02, out, r - l + 0.16, 0.14, 0.2, york)
  spears(k, l, r, out, foot + 0.06, 1.05, hoops)
  for (const u of [l, r])
    k.at(u, 0, out / 2, Math.PI / 2, () => spears(k, -out / 2 + 0.06, out / 2 - 0.06, 0, foot + 0.06, 1.05, hoops))
}

/** Enamelled street name with raised black letters on white. */
export function streetName(k: Kit, x: number, y: number, w = 1.45) {
  k.box(x, y, 0.02, w, 0.19, 0.03, '#2a2b2c')
  k.sign(x, y, 0.037, w - 0.04, 0.15, 'PORTUGAL PLACE', '#eeeee9', '#1f2123', 0, {
    border: false,
    height: 0.78,
    font: 'Georgia, serif',
    pixelsPerMetre: 500,
  })
}

/** Clay pot or tub with a clipped shrub, standing on the paving beside a door. */
export function tub(k: Kit, x: number, z: number, foot: number, size = 0.34, tint = '#3c3e3d') {
  k.cyl(x, foot + size * 0.45, z, size * 0.52, size * 0.4, size * 0.9, tint, 10)
  for (const [u, v, y] of [
    [0, 0, 1.25],
    [0.2, 0.1, 1.05],
    [-0.18, -0.08, 1.1],
  ])
    k.ball(x + u * size, foot + size * y, z + v * size, size * 0.5, size * 0.5, size * 0.5, 'foliage:#4f7040')
}

/** Corners of a house in map metres: front left, front right, rear right, rear left. */
export type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Roof over four walls from its section: metres behind the front as a share of the depth, then height. */
export function sectionRoof(k: Kit, [fl, fr, rr, rl]: Quad, line: Vec2[], tint: string | string[]) {
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const at = (a: Vec2, b: Vec2, [t, h]: Vec2): Point => {
    const [x, z] = mix(a, b, t)
    return [x, h, z]
  }
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    if (q[0] - p[0] < 0.001) continue
    planes(k, [[at(fl, rl, p), at(fr, rr, p), at(fr, rr, q), at(fl, rl, q)]], Array.isArray(tint) ? tint[i - 1] : tint)
  }
}
/** End wall under the same section. RIGHT is the end on the right hand of the front. */
export function sectionEnd(k: Kit, front: Vec2, rear: Vec2, line: Vec2[], base: number, tint: string, right: boolean) {
  along(k, right ? front : rear, right ? rear : front, (w) => {
    const top = line.map(([t, h]): Vec2 => [(right ? t : 1 - t) * w, h])
    if (right) top.reverse()
    plate(k, [[0, base], [w, base], ...top], [], tint)
  })
}

/** White casements with a transom over them. */
export function casements(k: Kit, x: number, sill: number, w: number, h: number, lights: number, z = -0.1, rows = 2) {
  const each = w / lights,
    low = h * 0.68
  for (let i = 0; i < lights; i++) {
    const u = x + (i - (lights - 1) / 2) * each
    leaf(k, u, sill + low / 2, z, each, low, 1, 1, trim, 0.05)
    leaf(k, u, sill + low + (h - low) / 2, z, each, h - low, 1, rows > 1 ? 1 : 2, trim, 0.045)
  }
}
