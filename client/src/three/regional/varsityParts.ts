import type { Vec2 } from '../../geo'
import { spray } from '../blocks/planting'
import type { Kit } from '../kit'
import { plate, rect } from './magdaleneRiver'
import { outline, pierced, type Hole } from './quaysideParts'
import { along } from './wallFrame'

// Joinery, zinc and glass of the Varsity Hotel, and the iron windows of the warehouse behind it.
// Everything works in the frame of a wall: X from its left end as seen from outside, Y above
// the foundation and +Z facing outdoors.
// https://cambridge2000.com/cambridge2000/html/2010/PA3046839e.html (30 October 2010)
// https://www.geograph.org.uk/photo/6297012 (15 October 2019)
export const buff = 'stock:#faf1e4',
  gault = 'stock:#9d9587',
  newer = 'stock:#fffaf0',
  zinc = 'metal:#7a7974',
  seam = 'metal:#8c8a85',
  graphite = 'enamel:#34393e',
  steel = 'metal:#b9bfc2',
  black = 'enamel:#1f2123',
  clear = 'glass:#3d4d58',
  sheet = 'plateGlass:#a9c4c8'
const boards = ['matte:#7b4a35', 'matte:#83503a', 'matte:#734431', 'matte:#7f4d36']
const sides = [-1, 1]

/** Brick wall with square openings, whose sides keep the scale of the courses. */
export function brickwork(k: Kit, ring: Vec2[], holes: Hole[], tint: string, depth: number, lining = tint) {
  plate(
    k,
    ring,
    holes.map(({ x, sill, w, h }) => rect(x - w / 2, sill, x + w / 2, sill + h)),
    tint
  )
  for (const { x, sill, w, h } of holes) {
    const top = sill + h
    for (const s of sides)
      k.at(x + (s * w) / 2, 0, 0, (-s * Math.PI) / 2, () =>
        plate(k, s < 0 ? rect(0, sill, depth, top) : rect(-depth, sill, 0, top), [], lining)
      )
    for (const [y, s] of [
      [top, 1],
      [sill, -1],
    ]) {
      const [a, b] = [x - (s * w) / 2, x + (s * w) / 2]
      const c: [number, number][] = [
        [0, 0],
        [w, 0],
        [w, depth],
        [0, depth],
      ]
      k.tri([a, y, 0], [b, y, -depth], [b, y, 0], lining, [c[0], c[2], c[1]])
      k.tri([a, y, 0], [a, y, -depth], [b, y, -depth], lining, [c[0], c[3], c[2]])
    }
  }
}

/** Metal window with a glass pane, and a solid panel below it on request. */
export function metalWindow(
  k: Kit,
  { x, sill, w, h }: Hole,
  {
    lights = 1,
    z = -0.12,
    panel = 0,
    transom = 0,
  }: { lights?: number; z?: number; panel?: number; transom?: number } = {}
) {
  const t = 0.06,
    y = sill + h / 2
  for (const s of sides) {
    k.box(x + s * (w / 2 - t / 2), y, z, t, h, 0.1, graphite)
    k.box(x, y + s * (h / 2 - t / 2), z, w - 2 * t, t, 0.1, graphite)
  }
  k.box(x, y + panel / 2, z - 0.02, w - 2 * t, h - 2 * t - panel, 0.02, clear)
  for (let i = 1; i < lights; i++)
    k.box(x + (i / lights - 0.5) * w, y + panel / 2, z, 0.075, h - 2 * t - panel, 0.09, graphite)
  if (panel) {
    k.box(x, sill + t + panel / 2, z + 0.005, w - 2 * t, panel, 0.03, 'enamel:#454d57')
    k.box(x, sill + t + panel, z, w - 2 * t, 0.05, 0.09, graphite)
  }
  if (transom) k.box(x, sill + h * transom, z, w - 2 * t, 0.05, 0.085, graphite)
}

/** Horizontal cedar boards. */
export function cedar(k: Kit, l: number, r: number, low: number, top: number, z: number) {
  const n = Math.max(1, Math.round((top - low) / 0.15)),
    each = (top - low) / n
  k.box((l + r) / 2, (low + top) / 2, z - 0.03, r - l, top - low, 0.03, 'matte:#33201a')
  for (let i = 0; i < n; i++)
    k.box((l + r) / 2, low + (i + 0.5) * each, z, r - l, each - 0.012, 0.032, boards[(i * 7) % 4])
}

/** One opening of the front: glazed doors between cedar panels, with a sheet of glass before them. */
export function frenchBay(k: Kit, o: Hole, from: number, to: number, lights: number) {
  const { x, sill, w, h } = o,
    l = x - w / 2,
    r = x + w / 2,
    a = l + w * from,
    b = l + w * to,
    top = sill + h
  metalWindow(k, { x: (a + b) / 2, sill, w: b - a, h }, { lights, z: -0.24 })
  if (from > 0) cedar(k, l, a, sill, top, -0.045)
  if (to < 1) cedar(k, b, r, sill, top, -0.045)
  // The boards return to the glass.
  for (const [e, s] of [
    [a, -1],
    [b, 1],
  ])
    if (e > l + 0.01 && e < r - 0.01) k.box(e + s * 0.012, sill + h / 2, -0.14, 0.024, h, 0.16, 'matte:#96603f')
  k.box(x, sill + 0.02, -0.12, w, 0.04, 0.24, graphite)
  // Balcony glass on studs.
  const [u, v] = [a - 0.12, b + 0.28]
  k.box((u + v) / 2, sill + 0.5, 0.13, v - u, 1.12, 0.018, sheet)
  k.rod(u - 0.06, sill + 1.08, 0.13, v + 0.06, sill + 1.08, 0.13, 0.024, steel, 7)
  for (const e of [u + 0.04, v - 0.04]) k.rod(e, sill + 1.02, 0.02, e, sill + 1.02, 0.14, 0.018, steel, 6)
  const n = lights > 1 ? 4 : 3
  for (let i = 0; i < n; i++)
    k.rod(
      u + 0.15 + ((v - u - 0.3) * i) / (n - 1),
      sill + 0.04,
      -0.02,
      u + 0.15 + ((v - u - 0.3) * i) / (n - 1),
      sill + 0.04,
      0.15,
      0.024,
      steel,
      6
    )
}

export type Pane = Hole & { lights?: number; panel?: number }
/** Standing-seam zinc between two points of the plan, with windows. The profile may step. */
export function zincWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  profile: (w: number) => Vec2[],
  panes: (w: number) => Pane[]
) {
  along(k, a, b, (w) => {
    const ring = profile(w),
      open = panes(w)
    pierced(k, ring, open, zinc, 0.12)
    for (const o of open) metalWindow(k, o, { lights: o.lights, panel: o.panel, z: -0.08 })
    const n = Math.max(1, Math.round(w / 0.56))
    for (let i = 0; i <= n; i++) {
      const x = Math.min(w - 0.015, Math.max(0.015, (w * i) / n))
      // Where the seam runs: inside the profile, but not across a window.
      const ys = ring
        .flatMap(([u, v], j) => {
          const [s, t] = ring[(j + 1) % ring.length]
          return Math.min(u, s) <= x && Math.max(u, s) > x ? [v + ((t - v) * (x - u)) / (s - u)] : []
        })
        .sort((p, q) => p - q)
      for (let j = 0; j + 1 < ys.length; j += 2) {
        let low = ys[j]
        const cuts = open.filter((o) => Math.abs(o.x - x) < o.w / 2 + 0.02).sort((p, q) => p.sill - q.sill)
        for (const o of [...cuts, { sill: ys[j + 1], h: 0 }]) {
          if (o.sill - low > 0.08) k.box(x, (low + o.sill) / 2, 0.012, 0.022, o.sill - low, 0.034, seam)
          low = o.sill + o.h
        }
      }
    }
    // Flat caps over the head of each length.
    ring.forEach(([u, v], j) => {
      const [s, t] = ring[(j + 1) % ring.length]
      if (u > s && Math.abs(v - t) < 0.01)
        k.box((u + s) / 2, v - 0.05, 0.02, u - s + 0.05, 0.13, 0.09, graphite)
    })
  })
}

/** Frameless glass balustrade along a line of the plan, standing on a level roof. */
export function rail(k: Kit, line: Vec2[], y: number, high = 1.08) {
  for (let i = 0; i + 1 < line.length; i++)
    along(k, line[i], line[i + 1], (w) => {
      const n = Math.max(1, Math.round(w / 1.7))
      for (let j = 0; j < n; j++) k.box((w * (j + 0.5)) / n, y + high / 2, 0, w / n - 0.02, high, 0.018, sheet)
      k.box(w / 2, y + high + 0.012, 0, w, 0.03, 0.035, steel)
      k.box(w / 2, y + 0.04, 0, w, 0.09, 0.06, graphite)
    })
}

/** Small iron window of the warehouse under a low brick arch. */
export function ironWindow(k: Kit, o: Hole, { cols = 3, rows = 4 } = {}) {
  const { x, sill, w, h } = o,
    y = sill + h / 2,
    z = -0.12
  plate(k, outline(o), [], 'glass:#3a434a', z)
  for (let i = 0; i <= cols; i++)
    k.box(x + (i / cols - 0.5) * (w - 0.04), y, z + 0.02, i % cols ? 0.024 : 0.045, h, 0.035, black)
  for (let i = 0; i < rows; i++)
    k.box(x, sill + 0.02 + (i * h) / rows, z + 0.021, w, i ? 0.024 : 0.045, 0.034, black)
  k.box(x, sill - 0.05, 0.03, w + 0.2, 0.09, 0.14, 'stone:#a89f8e')
}

/**
 * Helix by Christophe Gordon-Brown, April 2011: a gilded spiral bowl in a soft hollow of a square
 * grey slab. X and Y are its middle. The spiral rises by one turn, which leaves the crescent edge.
 * https://www.cgb-sculpture.co.uk/sculptures/page_1/helix_1.htm
 * https://www.geograph.org.uk/photo/4620860 (19 August 2015)
 */
export function helix(k: Kit, x: number, y: number, w: number, h: number) {
  const n = 48,
    grey = 'plaster:#d6d1c7',
    gold = 'metal:#e0a92c'
  const reach = Math.min(w, h) * 0.45,
    bowl = 0.6
  const ring = (r: number): Vec2[] =>
    Array.from({ length: n }, (_, i) => {
      const a = (2 * Math.PI * i) / n
      return [x + r * Math.cos(a), y + r * Math.sin(a)]
    })
  plate(k, rect(x - w / 2, y - h / 2, x + w / 2, y + h / 2), [ring(reach)], grey, -0.04)
  const at = (r: number, a: number, z: number): [number, number, number] => [
    x + r * Math.cos(a),
    y + r * Math.sin(a),
    z,
  ]
  const lathe = (rows: [number, (turn: number) => number][], tint: string) => {
    for (let j = 0; j + 1 < rows.length; j++)
      for (let i = 0; i < n; i++) {
        const [t, u] = [i / n, (i + 1) / n],
          [a, b] = [t * 2 * Math.PI - 0.5, u * 2 * Math.PI - 0.5]
        const [[r, f], [q, g]] = [rows[j], rows[j + 1]]
        k.tri(at(q, a, g(t)), at(r, a, f(t)), at(r, b, f(u)), tint)
        k.tri(at(q, a, g(t)), at(r, b, f(u)), at(q, b, g(u)), tint)
      }
  }
  lathe(
    [
      [reach, () => -0.04],
      [reach * 0.9, () => -0.048],
      [reach * 0.78, () => -0.075],
      [bowl + 0.12, () => -0.125],
      [bowl, () => -0.2],
    ],
    grey
  )
  lathe(
    [
      [bowl, () => -0.2],
      [bowl - 0.05, () => -0.235],
      [0.44, (t) => -0.3 + 0.03 * t],
      [0.31, (t) => -0.33 + 0.08 * t],
      [0.2, (t) => -0.32 + 0.14 * t],
      [0.15, (t) => -0.3 + 0.14 * t],
    ],
    gold
  )
  // The step of the spiral, and its dark eye.
  const rise: [number, number][] = [
    [0.44, 0.03],
    [0.31, 0.08],
    [0.2, 0.14],
    [0.15, 0.14],
  ]
  const deep = [-0.3, -0.33, -0.32, -0.3]
  for (let i = 0; i < 3; i++) {
    const [p, q] = [rise[i], rise[i + 1]]
    k.tri(at(p[0], -0.5, deep[i]), at(q[0], -0.5, deep[i + 1]), at(q[0], -0.5, deep[i + 1] + q[1]), gold)
    k.tri(at(p[0], -0.5, deep[i]), at(q[0], -0.5, deep[i + 1] + q[1]), at(p[0], -0.5, deep[i] + p[1]), gold)
  }
  k.cyl(x, y, -0.34, 0.17, 0.17, 0.02, 'matte:#2b2114', 16, Math.PI / 2)
  k.box(x - w / 2 + 0.3, y - h / 2 + 0.28, -0.035, 0.2, 0.22, 0.012, 'plaster:#bdb7ab')
}

/** Garland of silk flowers up both jambs and over the head of a door. */
export function garland(k: Kit, l: number, r: number, foot: number, top: number, blooms: string[], z = 0.06) {
  const path: Vec2[] = []
  for (let y = foot; y < top; y += 0.3) path.push([l, y])
  for (let x = l; x < r; x += 0.3) path.push([x, top])
  for (let y = top; y > foot; y -= 0.3) path.push([r, y])
  path.forEach(([x, y], i) => {
    const sway = 0.07 * Math.sin(i * 2.1)
    spray(k, x + sway, y, z, 0.24)
    k.ball(x - sway, y + 0.1, z + 0.12, 0.085, 0.075, 0.06, blooms[i % blooms.length])
    k.ball(x + sway * 1.6, y - 0.06, z + 0.1, 0.07, 0.06, 0.05, blooms[(i * 3 + 1) % blooms.length])
  })
}

/** Dark tapering planter with a clipped ball, under chest height. */
export function planter(k: Kit, x: number, z: number, y: number, box = 'enamel:#33383b') {
  k.at(x, y, z, Math.PI / 4, () => {
    k.cyl(0, 0.36, 0, 0.3, 0.22, 0.72, box, 4)
    k.ball(0, 0.88, 0, 0.27, 0.26, 0.27, 'foliage:#3f5a2c')
  })
}

/** Union flag on a raking pole. X and Y are the foot of the pole on the wall. */
export function unionFlag(k: Kit, x: number, y: number) {
  k.at(x, y, 0, -Math.PI / 2, () => {
    const a = 0.86,
      w = 1.35,
      h = 0.7
    k.rod(0.02, 0, 0, 2.3 * Math.cos(a), 2.3 * Math.sin(a), 0, 0.022, '#e8e4da', 7)
    // Hung from the outer half of the pole, sagging towards the wall.
    const u = 1.5,
      [cx, cy] = [u * Math.cos(a) + 0.3, u * Math.sin(a) - 0.28]
    const cloth = (dx: number, dy: number, w: number, h: number, t: number, tint: string, turn = 0) =>
      k.box(
        cx + dx * Math.cos(a) - dy * Math.sin(a),
        cy + dx * Math.sin(a) + dy * Math.cos(a),
        0,
        w,
        h,
        t,
        tint,
        0,
        0,
        a + turn
      )
    const diagonal = Math.atan2(h, w)
    cloth(0, 0, w, h, 0.008, '#22306b')
    for (const s of sides) {
      cloth(0, 0, w * 0.98, 0.13, 0.012, '#ece8dd', s * diagonal)
      cloth(0, 0, w * 0.98, 0.045, 0.016, '#b22a31', s * diagonal)
    }
    cloth(0, 0, w, 0.23, 0.02, '#ece8dd')
    cloth(0, 0, 0.23, h, 0.02, '#ece8dd')
    cloth(0, 0, w, 0.14, 0.024, '#b22a31')
    cloth(0, 0, 0.14, h, 0.024, '#b22a31')
  })
}
