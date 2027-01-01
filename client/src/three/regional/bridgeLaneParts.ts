import type { Vec2 } from '../../geo'
import { sashWindow, type SashLights } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from './magdaleneRiver'
import { leaf, outline, paveWay, pierced, type Hole } from './quaysideParts'
import { along } from './wallFrame'

// Joinery and brickwork shared by 21–30 Bridge Street, 29–36 Thompson's Lane
// and the Old Vicarage. Painters work in the frame of a wall: X from its left
// end as seen from outside, Y above the foundation and +Z facing outdoors.
// Colours are read from photographs by Smb1001 on Wikimedia Commons, taken on
// 27 October 2021 and 14 August 2022, for example
// https://commons.wikimedia.org/wiki/File:21-24_Bridge_Street,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:30_Thompson%27s_Lane,_Cambridge.jpg
// Brick is tinted towards grey, because the scan itself is a warm yellow.
export const gault = 'stock:#dfddd2',
  gaultArch = 'stock:#ebe4d0',
  gaultDark = 'stock:#bdbeb9',
  brown = 'stock:#d8cbbd',
  redTrim = 'stock:#cb8d79',
  stone = 'stone:#d3c8b0',
  slate = 'slate:#8f959b',
  tileOld = 'slate:#c0a793',
  lead = 'metal:#7f878d',
  black = 'enamel:#20231f',
  shutter = 'matte:#1f2724',
  white = '#ece9df',
  dim = 'shopWindow:#7a7468'
export const sides = [-1, 1]
/** A point S metres along a wall, H above the foundation and D behind it. */
export const at = (s: number, h: number, d: number): Point => [s, h, -d]
export const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

/** Rubbed bricks on end between two lines of points, the lower one first. */
function onEnd(k: Kit, low: Vec2[], high: Vec2[], tint: string, z = 0.012) {
  let run = 0
  for (let i = 1; i < low.length; i++) {
    const [a, b, c, d] = [low[i - 1], low[i], high[i], high[i - 1]],
      next = run + Math.hypot(d[0] - c[0], d[1] - c[1]),
      rise = Math.hypot(d[0] - a[0], d[1] - a[1])
    // The courses run up the arch, so U and V change places.
    k.tri([...a, z], [...b, z], [...c, z], tint, [
      [0, run],
      [0, next],
      [rise, next],
    ])
    k.tri([...a, z], [...c, z], [...d, z], tint, [
      [0, run],
      [rise, next],
      [rise, run],
    ])
    run = next
  }
}

/** Gauged arch over an opening, level or segmental. */
export function gauged(k: Kit, o: Hole, tint = gaultArch, high = 0.27) {
  const { x, sill, w, h, arch = 0 } = o
  if (!arch) {
    const y = sill + h
    onEnd(
      k,
      [
        [x - w / 2, y],
        [x + w / 2, y],
      ],
      [
        [x - w / 2 - 0.13, y + high],
        [x + w / 2 + 0.13, y + high],
      ],
      tint
    )
    return
  }
  const line = outline(o).slice(2).reverse(),
    R = (w * w) / 8 / arch + arch / 2,
    c = sill + h - R
  onEnd(
    k,
    line,
    line.map(([u, v]) => [x + ((u - x) * (R + high)) / R, c + ((v - c) * (R + high)) / R]),
    tint
  )
}

/** Half-round arch of bricks on end, from the inner radius outwards. */
export function halfRound(k: Kit, x: number, y: number, r: number, high: number, tint: string, z = 0.012) {
  const n = 12
  const line = (q: number) =>
    Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const a = Math.PI * (1 - i / n)
      return [x + q * Math.cos(a), y + q * Math.sin(a)]
    })
  onEnd(k, line(r), line(r + high), tint, z)
}

export type Light = Hole & {
  lights?: SashLights
  /** Painted frame flush with the wall. */
  frame?: string
  /** A wide sash between two narrow ones. */
  triple?: boolean
  /** Bricked up. */
  blank?: string
  /** Low iron guard on the sill. */
  guard?: boolean
  shutters?: 'solid' | 'louvred'
  /** No gauged arch, for rendered walls. */
  plain?: boolean
  ledge?: string
}

export function shutters(k: Kit, o: Light) {
  const w = o.w / 2,
    { h, arch = 0 } = o,
    y = o.sill + h / 2
  for (const s of sides) {
    const x = o.x + s * (o.w / 2 + w / 2 + 0.03),
      high = h - arch * 0.5,
      c = y - arch * 0.25
    for (const t of sides) {
      k.box(x + t * (w / 2 - 0.035), c, 0.045, 0.07, high, 0.045, shutter)
      k.box(x, c + t * (high / 2 - 0.04), 0.045, w - 0.14, 0.08, 0.045, shutter)
    }
    k.box(x, c, 0.032, w - 0.12, high - 0.12, 0.018, shutter)
    if (o.shutters === 'solid')
      for (const t of sides)
        k.box(x, c + (t * high) / 4, 0.048, w - 0.24, high / 2 - 0.22, 0.025, 'matte:#26302c')
    k.box(x, c, 0.045, w - 0.14, 0.08, 0.045, shutter)
    if (o.shutters === 'louvred') {
      const n = Math.round((high - 0.2) / 0.085)
      for (let i = 0; i < n; i++)
        k.box(
          x,
          c + ((i + 0.5) / n - 0.5) * (high - 0.18),
          0.052,
          w - 0.15,
          0.062,
          0.012,
          'matte:#28312d',
          0.55
        )
    }
    // Stays that hold the leaf open.
    k.box(x + s * (w / 2 + 0.03), o.sill + 0.3, 0.05, 0.06, 0.02, 0.05, black)
  }
}

/** A sash window in an opening that `pierced` has cut 0.12 m deep. */
export function sash(k: Kit, o: Light, arch = gaultArch) {
  const { x, sill, w, h, arch: rise = 0, lights = 3, ledge = stone } = o,
    y = sill + (h - rise) / 2
  if (!o.plain) gauged(k, o, arch)
  if (o.blank) {
    plate(k, outline(o), [], o.blank, -0.06)
    k.box(x, sill - 0.04, 0.03, w + 0.2, 0.08, 0.16, ledge)
    return
  }
  if (o.triple) {
    const side = w * 0.2
    for (const s of sides) {
      sashWindow(k, x + (s * (w - side)) / 2, y, -0.115, side, h - rise, 1, white)
      k.box(x + s * (w / 2 - side), y, -0.06, 0.09, h - rise, 0.11, white)
    }
    sashWindow(k, x, y, -0.115, w - 2 * side - 0.06, h - rise, 3, white)
  } else sashWindow(k, x, y, -0.115, w, h - rise, lights, white)
  if (rise)
    plate(k, outline({ x, sill: sill + h - rise - 0.02, w, h: rise + 0.02, arch: rise }), [], white, -0.08)
  if (o.frame) {
    for (const s of sides) k.box(x + s * (w / 2 + 0.02), y, -0.02, 0.09, h - rise + 0.06, 0.09, o.frame)
    k.box(x, sill + h - rise + 0.01, -0.02, w, 0.09, 0.09, o.frame)
  }
  k.box(x, sill - 0.045, 0.02, w + 0.2, 0.09, 0.2, ledge)
  if (o.shutters) shutters(k, o)
  if (o.guard) guard(k, x, sill, w)
}

/** Low cast-iron guard for flower pots. */
export function guard(k: Kit, x: number, sill: number, w: number, high = 0.24, out = 0.16) {
  for (const y of [sill + 0.03, sill + high]) {
    k.box(x, y, out, w + 0.1, 0.022, 0.022, black)
    for (const s of sides) k.box(x + s * (w / 2 + 0.05), y, out / 2, 0.022, 0.022, out, black)
  }
  const n = Math.round(w / 0.11)
  for (let i = 0; i <= n; i++)
    k.box(x + (i / n - 0.5) * (w + 0.06), sill + high / 2, out, 0.014, high, 0.014, black)
}

/** A brick or rendered wall with sashes, its courses cut round every opening. */
export function front(
  k: Kit,
  w: number,
  base: number,
  top: number,
  tint: string,
  lights: Light[],
  arch = gaultArch,
  /** Further openings, which the caller lines and fills. */
  rings: Vec2[][] = []
) {
  const cuts = lights.map(outline)
  plate(k, rect(0, base, w, top), [...cuts, ...rings], tint)
  for (const cut of cuts) lining(k, cut, 0, -0.12, tint)
  for (const o of lights) sash(k, o, arch)
}

/** Plain wall of one height between two map points. */
export function wall(k: Kit, a: Vec2, b: Vec2, base: number, top: number, tint: string, lights: Light[] = []) {
  along(k, a, b, (w) => front(k, w, base, top, tint, lights))
}

/** Roof planes given as rings of points. */
export function planes(k: Kit, rings: Point[][], tint: string) {
  for (const ring of rings) pitch(k, ring, tint)
}

/** Every triangle of a fan between an eaves line and one ridge point. */
export function fan(k: Kit, line: Point[], top: Point, tint: string) {
  for (let i = 1; i < line.length; i++) pitch(k, [line[i - 1], line[i], top], tint)
}

/** A flat-topped dormer. X and Z are its front middle, Y its foot. */
export function flatDormer(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  deep: number,
  paint = lead,
  lights: SashLights = 3
) {
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, paint)
  k.box(x, y + h / 2, z + 0.01, w - 0.16, h - 0.14, 0.05, white)
  sashWindow(k, x, y + h / 2, z + 0.02, w - 0.28, h - 0.26, lights, white)
  k.box(x, y + h + 0.05, z - deep / 2 + 0.09, w + 0.3, 0.1, deep + 0.22, paint)
  k.box(x, y + h + 0.115, z - deep / 2 + 0.09, w + 0.2, 0.03, deep + 0.14, lead)
}

/** A tiled dormer with a small gable or hip over a casement. */
export function tiledDormer(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  deep: number,
  { roof = tileOld, paint = '#e4e0d4', rise = 0.6, hip = 0.6, lights = 2 } = {}
) {
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, paint)
  const each = (w - 0.16) / lights
  for (let i = 0; i < lights; i++)
    leaf(k, x + (i - (lights - 1) / 2) * each, y + h / 2, z + 0.015, each - 0.03, h - 0.16, 2, 3, paint, 0.05)
  k.box(x, y - 0.03, z + 0.05, w + 0.12, 0.06, 0.14, paint)
  const e = w / 2 + 0.16,
    [f, b] = [z + 0.18, z - deep],
    [low, top] = [y + h - 0.03, y + h + rise]
  const r: Point = [x, top, f - hip],
    q: Point = [x, top, b]
  planes(
    k,
    [
      [[x - e, low, f], [x + e, low, f], r],
      [[x + e, low, f], [x + e, low, b], q, r],
      [[x - e, low, b], [x - e, low, f], r, q],
    ],
    roof
  )
  k.box(x, low - 0.02, z - deep / 2 + 0.09, w + 0.28, 0.05, deep + 0.18, paint)
}

/** Panelled door under a half-round fanlight. The opening is cut 0.12 m deep or more. */
export function archedDoor(
  k: Kit,
  x: number,
  foot: number,
  w: number,
  spring: number,
  z: number,
  paint = black
) {
  const r = w / 2,
    y = (foot + spring) / 2,
    h = spring - foot
  k.box(x, y, z, w, h, 0.06, paint)
  for (const s of sides)
    for (const [c, high] of [
      [foot + h * 0.17, h * 0.2],
      [foot + h * 0.47, h * 0.28],
      [foot + h * 0.8, h * 0.24],
    ]) {
      k.box(x + s * w * 0.21, c, z + 0.035, w * 0.32, high, 0.02, paint)
      k.box(x + s * w * 0.21, c, z + 0.05, w * 0.24, high - 0.08, 0.018, 'enamel:#2b2f2a')
    }
  k.box(x, spring + 0.02, z + 0.04, w, 0.08, 0.1, white)
  const n = 10
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (Math.PI * j) / n)
    k.tri(
      [x, spring, z + 0.01],
      [x + r * Math.cos(a), spring + r * Math.sin(a), z + 0.01],
      [x + r * Math.cos(b), spring + r * Math.sin(b), z + 0.01],
      'glass:#3d4a5a'
    )
  }
  for (let i = 1; i < 7; i++) {
    const a = (Math.PI * i) / 7
    k.rod(
      x + 0.14 * Math.cos(a),
      spring + 0.14 * Math.sin(a),
      z + 0.03,
      x + (r - 0.03) * Math.cos(a),
      spring + (r - 0.03) * Math.sin(a),
      z + 0.03,
      0.012,
      white,
      4
    )
  }
  k.box(x, foot + h * 0.4, z + 0.065, 0.26, 0.05, 0.02, 'metal:#b3935a')
  k.ball(x + w * 0.4, foot + h * 0.46, z + 0.07, 0.035, 0.035, 0.035, 'metal:#b3935a')
}

/** Opening with a half-round head as a ring for `plate`. */
export function roundRing(x: number, foot: number, w: number, spring: number): Vec2[] {
  const r = w / 2
  return [
    [x - r, foot],
    [x + r, foot],
    ...Array.from({ length: 11 }, (_, i): Vec2 => {
      const a = (Math.PI * i) / 10
      return [x + r * Math.cos(a), spring + r * Math.sin(a)]
    }),
  ]
}

/** Line an opening from Z0 back to Z1. */
export function lining(k: Kit, ring: Vec2[], z0: number, z1: number, tint: string) {
  ring.forEach(([x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    k.tri([x, y, z0], [u, v, z0], [u, v, z1], tint)
    k.tri([x, y, z0], [u, v, z1], [x, y, z1], tint)
  })
}

/** Cast-iron cellar grating under a segmental brick arch, low in the wall. */
export function grating(k: Kit, x: number, y: number, w: number, h: number, arch = gaultArch) {
  const o = { x, sill: y, w, h, arch: 0.09 }
  gauged(k, o, arch, 0.22)
  plate(k, outline(o), [], '#1d1f1d', 0.013)
  for (let i = 1; i < Math.round(w / 0.09); i++)
    k.box(x - w / 2 + i * 0.09, y + (h - 0.06) / 2, 0.025, 0.018, h - 0.06, 0.018, black)
}

/** Folding awning in stripes with a scalloped edge, half out over a shop window. */
export function stripedAwning(
  k: Kit,
  l: number,
  r: number,
  top: number,
  out: number,
  drop: number,
  stripe = 'matte:#8b9094',
  pinstripe = false
) {
  const n = pinstripe ? 2 * Math.round((r - l) / 0.166) : Math.round((r - l) / 0.2),
    step = (r - l) / n
  const edge = (i: number) => l + (i + (pinstripe && i % 2 ? 0.835 : 0)) * step
  for (let i = 0; i < n; i++) {
    const [a, b] = [edge(i), edge(i + 1)],
      tint = i % 2 ? 'matte:#f0eee8' : stripe
    const q: Point[] = [
      [a, top - drop, out],
      [b, top - drop, out],
      [b, top, 0.1],
      [a, top, 0.1],
    ]
    k.tri(q[0], q[1], q[2], tint)
    k.tri(q[0], q[2], q[3], tint)
    k.tri(q[0], q[2], q[1], tint)
    k.tri(q[0], q[3], q[2], tint)
    if (!pinstripe) k.box((a + b) / 2, top - drop - 0.09, out, step, 0.18, 0.012, tint)
  }
  if (pinstripe) k.box((l + r) / 2, top - drop - 0.017, out, r - l + 0.03, 0.044, 0.046, stripe)
  k.box((l + r) / 2, top + 0.02, 0.08, r - l + 0.06, 0.14, 0.16, 'enamel:#2b3138')
  for (const x of [l + 0.08, r - 0.08]) k.rod(x, top - 0.55, 0.04, x, top - drop, out - 0.03, 0.016, black, 5)
}

/** A dim dining room behind an opening: panelled walls, a red bench and low lamps. */
export function diningRoom(k: Kit, l: number, r: number, sill: number, head: number, lamps = true) {
  const w = r - l,
    x = (l + r) / 2,
    [low, high, back] = [sill - 0.25, head + 0.1, -1.5],
    y = (low + high) / 2,
    h = high - low,
    mid = (back - 0.42) / 2,
    deep = -0.42 - back
  k.box(x, y, back, w + 0.4, h, 0.04, 'matte:#4a3d31')
  k.box(x, low, mid, w + 0.4, 0.04, deep, 'matte:#3a2f27')
  k.box(x, high, mid, w + 0.4, 0.04, deep, 'matte:#57493b')
  for (const s of sides) k.box(x + s * (w / 2 + 0.2), y, mid, 0.04, h, deep, 'matte:#43372d')
  k.box(x, sill + 0.12, -0.62, w, 0.5, 0.1, 'matte:#6b2b28')
  k.box(x, sill + 1.5, back + 0.03, w * 0.8, 0.9, 0.02, 'matte:#6d5a46')
  const n = Math.max(1, Math.round(w / 1.1))
  for (let i = 0; i < n; i++) {
    const c = l + (w * (i + 0.5)) / n
    k.box(c, sill + 0.3, -1.02, 0.62, 0.04, 0.5, '#8a6a4a')
    k.box(c + 0.1, sill + 0.4, -1, 0.05, 0.16, 0.05, '#d9d6cc')
    if (!lamps) continue
    k.rod(c, head, -0.85, c, head - 0.5, -0.85, 0.008, black, 4)
    k.cyl(c, head - 0.58, -0.85, 0.05, 0.14, 0.16, '#b98a4a', 10)
    k.ball(c, head - 0.67, -0.85, 0.05, 0.05, 0.05, '!#ffe2b0')
  }
}

export type Pane = { l: number; r: number; bays: number; sill?: number; door?: boolean }
/** Painted timber shopfront with windows set back a hand's breadth. */
export function shopfront(
  k: Kit,
  l: number,
  r: number,
  base: number,
  paint: string,
  parts: Pane[],
  {
    foot = 0,
    head = 2.95,
    low = 3.1,
    high = 3.7,
    panel = paint,
    cornice = 0.22,
    bar = 0,
    dining = false,
    clear = false,
  } = {}
) {
  const holes = parts.map((p): Hole => {
    const sill = p.door ? foot + 0.02 : foot + (p.sill ?? 0.6)
    return { x: (p.l + p.r) / 2, sill, w: p.r - p.l, h: head - sill }
  })
  pierced(k, rect(l, base, r, high), holes, paint, 0.42)
  parts.forEach((p, i) => {
    const { x, sill, w, h } = holes[i],
      y = sill + h / 2,
      z = p.door ? -0.36 : -0.1
    // A continuous room behind the whole row can supply its own fittings.
    if (clear) plate(k, rect(p.l, sill, p.r, head), [], 'plateGlass:#849ca3', z - 0.033)
    else if (!dining) k.box(x, y, -0.4, w, h, 0.02, dim)
    else if (p.door) k.box(x, y, -0.4, w, h, 0.02, 'matte:#2b2622')
    else {
      diningRoom(k, p.l, p.r, sill, head)
      k.box(x, y, -0.11, w, h, 0.012, 'plateGlass:#a1b7be')
    }
    if (p.door) {
      const n = p.bays,
        each = w / n
      for (let j = 0; j < n; j++) {
        const c = x + (j - (n - 1) / 2) * each
        for (const s of sides) k.box(c + s * (each / 2 - 0.05), y, z, 0.1, h, 0.06, paint)
        k.box(c, sill + 0.35, z, each - 0.2, 0.66, 0.05, paint)
        k.box(c, sill + 0.35, z + 0.03, each - 0.32, 0.46, 0.02, panel)
        k.box(c, sill + 2.1, z, each - 0.2, 0.1, 0.06, paint)
        k.box(c, head - 0.05, z, each - 0.2, 0.1, 0.06, paint)
        if (!clear) k.box(c, sill + 1.36, z - 0.015, each - 0.2, 1.4, 0.02, 'glass:#39434d')
        k.box(c + each / 2 - 0.16, sill + 1.05, z + 0.06, 0.03, 0.3, 0.04, 'metal:#b89a5e')
      }
      k.box(x, sill - 0.03, -0.18, w, 0.1, 0.44, 'stone:#bfb6a6')
      return
    }
    for (let j = 0; j <= p.bays; j++) k.box(p.l + (w * j) / p.bays, y, z, 0.07, h, 0.1, paint)
    for (const s of [sill + 0.04, head - 0.04]) k.box(x, s, z, w, 0.08, 0.1, paint)
    if (bar) k.box(x, bar, z, w, 0.05, 0.08, paint)
    k.box(x, sill - 0.03, 0.03, w + 0.08, 0.07, 0.14, paint)
    // Panels under the window.
    const n = Math.max(1, Math.round(w / 1.3)),
      tall = sill - foot - 0.28
    for (let j = 0; j < n && tall > 0.12; j++) {
      const c = p.l + (w * (j + 0.5)) / n
      k.box(c, foot + 0.12 + tall / 2, 0.012, w / n - 0.16, tall, 0.03, panel)
    }
  })
  // Board and cornice over the whole front.
  k.box((l + r) / 2, (low + high) / 2, 0.06, r - l, high - low, 0.14, paint)
  k.box((l + r) / 2, high + 0.03, cornice / 2, r - l + 0.06, 0.09, cornice, paint)
  k.box((l + r) / 2, low - 0.03, 0.08, r - l, 0.06, 0.16, paint)
}

/** Flags between a house and the lane, over the verge of the map. */
export const footway = (k: Kit, w: number, out = 1.35) => paveWay(k, 0, w, 0, 'flags:#c4bdb0', out)

/** White moulded eaves cornice with a gutter. */
export function cornice(k: Kit, w: number, y: number) {
  k.box(w / 2, y - 0.3, 0.04, w, 0.1, 0.1, '#e9e7e0')
  k.box(w / 2, y - 0.19, 0.09, w, 0.13, 0.2, '#efede6')
  k.box(w / 2, y - 0.08, 0.15, w, 0.1, 0.32, '#efede6')
  k.box(w / 2, y, 0.19, w, 0.08, 0.4, 'metal:#767d82')
}

/** Round-headed doorway in stepped orders of brick, given from the outer to the inner half width. */
export function doorOrders(
  k: Kit,
  x: number,
  foot: number,
  spring: number,
  halves: number[],
  tint: string,
  arch: string
) {
  halves.forEach((r, i) => {
    const z = -0.12 * i
    lining(k, roundRing(x, foot, r * 2, spring), z, z - (i === halves.length - 1 ? 0.24 : 0.12), tint)
    k.at(0, 0, z, 0, () => halfRound(k, x, spring, r, i ? halves[i - 1] - r : 0.24, arch))
    if (!i) return
    const out = halves[i - 1]
    plate(k, roundRing(x, foot, out * 2, spring), [roundRing(x, foot + 0.001, r * 2, spring)], tint, z)
  })
}
