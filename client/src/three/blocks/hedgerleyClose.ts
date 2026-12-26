import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { at, elevation, masonry, mix, opening, panel, trim, type Opening, type Point } from './botolphMasonry'
import { door, fan, gutter } from './westRoadVillas'

// All six plans run left to right as seen from outdoors. Dimensions are
// metres from the centre of each wall, in the order of the mapped vertices.
type Light = [x: number, width: number, panes: number, sill: number, head: number]
type Wall = {
  lights?: Light[]
  entry?: [x: number, paint: string, hood: 'arch' | 'tile' | 'flat']
  terrace?: [x: number, width: number, panes: number]
  garage?: [x: number, width: number]
  pipe?: 'left' | 'right'
  frame?: string
  bars?: boolean
  gable?: number
  base?: number
}
const glass = ['glass:#394854', 'glass:#485760', 'glass:#434f55', 'glass:#3c4752']
const threshold = 'stone:#c3b7a5'

function entrance(k: Kit, x: number, y: number, paint: string, hood: string) {
  k.at(0, 0, -0.196, 0, () => door(k, x, y, 1.04, paint, false))
  k.box(x, y - 0.096, -0.012, 1.53, 0.216, 0.441, threshold)
  k.box(x, y + 1.044, -0.056, 0.272, 0.045, 0.069, 'metal:#ae9262')
  if (hood === 'arch') {
    const stock = 'stock:#f4d6a7'
    const spring = y + 2.27
    fan(k, x, spring, 0.68, trim)
    for (const s of [-1, 1]) k.box(x + s * 0.812, y + 1.134, 0.04, 0.259, 2.272, 0.211, stock)
    for (let i = 0; i < 13; i++) {
      const a = ((i + 0.5) * Math.PI) / 13
      k.box(x + 0.813 * Math.cos(a), spring + 0.813 * Math.sin(a), 0.042, 0.264, 0.207, 0.219, stock, 0, 0, a)
    }
  } else if (hood === 'flat') {
    k.box(x, y + 2.415, 0.354, 2.08, 0.117, 0.854, trim)
    k.box(x, y + 2.493, 0.359, 2.173, 0.054, 0.915, 'metal:#6a706d')
  } else if (hood === 'tile') {
    k.box(x, y + 2.6, 0.471, 3.49, 0.132, 1.19, 'slate:#cb9270', 0.41)
    k.box(x, y + 2.325, 1.006, 3.517, 0.096, 0.113, gutter)
    for (const s of [-1, 1]) k.box(x + s * 1.272, y + 2.29, 0.3, 0.098, 0.091, 0.752, '#7f624e', -0.61)
  }
}

export function wall(k: Kit, site: Feature, a: Vec2, b: Vec2, h: number, finish: string, spec: Wall = {}) {
  elevation(k, site, a, b, (w, foot, grade) => {
    const holes: Opening[] = []
    const frame = spec.frame ?? trim
    const panes = (x: number, width: number, n: number, lo: number, hi: number, full = false) => {
      const y = (lo + hi) / 2,
        d = hi - lo
      holes.push(opening(x, width, lo, hi, 0.138))
      panel(k, x, y, -0.138, width, d, frame, 0.93, 0.77)
      panel(
        k,
        x,
        y,
        -0.126,
        width - 0.118,
        d - 0.139,
        glass[Math.abs(Math.round(7 * x + 3 * lo)) % glass.length],
        1.07,
        0.62
      )
      for (let i = 1; i < n; i++)
        k.box(x + (i / n - 0.5) * (width - 0.102), y, -0.101, 0.06, d - 0.099, 0.059, frame)
      if (full) {
        k.box(x, lo - 0.09, -0.021, width + 0.113, 0.204, 0.34, threshold)
        k.box(x + 0.06, lo + 1, -0.056, 0.037, 0.242, 0.066, 'metal:#a09a87')
        panel(k, x, lo + 0.195, -0.084, width - 0.11, 0.153, frame)
      } else {
        k.box(x, lo - 0.035, -0.018, width + 0.124, 0.082, 0.272, threshold)
        if (d > 1.08) k.box(x, hi - 0.337, -0.092, width - 0.096, 0.047, 0.061, frame)
        if (spec.bars && d > 1.08) panel(k, x, lo + 0.52, -0.098, width - 0.1, 0.029, frame)
      }
    }
    for (const [x, width, n, lo, hi] of spec.lights ?? []) panes(x, width, n, lo, hi)
    if (spec.terrace) {
      const [x, width, n] = spec.terrace
      const lo = grade(x) + 0.102
      panes(x, width, n, lo, lo + 2.184, true)
    }
    if (spec.entry) {
      const [x, paint, hood] = spec.entry,
        lo = grade(x) + 0.092
      holes.push(opening(x, 1.252, lo, lo + 2.27, 0.21))
      entrance(k, x, lo, paint, hood)
    }
    if (spec.garage) {
      const [x, d] = spec.garage,
        lo = grade(x) + 0.045
      holes.push(opening(x, d, lo, lo + 2.184, 0.14))
      k.box(x, lo + 1.092, -0.166, d + 0.012, 2.19, 0.069, frame)
      for (const s of [-1, 1]) {
        const u = x + (s * (d - 0.145)) / 4
        k.box(u, lo + 1.046, -0.101, (d - 0.16) / 2, 2.098, 0.078, 'enamel:#485547')
        for (let i = 1; i < 6; i++)
          panel(k, u + ((i / 6 - 0.5) * (d - 0.16)) / 2, lo + 1.046, -0.055, 0.014, 2.07, '#363b34')
        k.box(x + s * 0.085, lo + 0.973, -0.027, 0.043, 0.177, 0.096, 'metal:#a89c84')
      }
      k.box(x, lo - 0.053, 0.01, d + 0.038, 0.13, 0.34, threshold)
    }
    masonry(k, w, spec.base ?? Math.min(-0.16, foot), h, finish, holes, '#afa08a')
    if (spec.gable) {
      k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, spec.gable, 0], finish)
      for (const side of [-1, 1]) k.rod(0, spec.gable, 0.023, (side * w) / 2, h, 0.023, 0.089, '#61544a', 6)
    } else {
      k.box(0, h - 0.088, 0.045, w, 0.175, 0.154, '#c9c0ac')
      k.box(0, h - 0.036, 0.149, w, 0.114, 0.103, gutter)
    }
    if (spec.pipe) {
      const x = (spec.pipe === 'left' ? -1 : 1) * (w / 2 - 0.264)
      const low = grade(x) - 0.11
      k.cyl(x, (h + low) / 2 - 0.049, 0.082, 0.045, 0.045, h - low - 0.098, gutter, 7)
      for (const y of [low + 0.49, h - 0.47]) k.box(x, y, 0.062, 0.124, 0.075, 0.156, gutter)
    }
  })
}

// Project each tile field along its own eave and up the slope in metres.
// This keeps the courses level on turned hips and on pitched cross wings.
function slope(k: Kit, a: Point, b: Point, c: Point, finish: string, d?: Point) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    width = Math.hypot(dx, dz)
  const uv = ([x, y, z]: Point): Vec2 => [
    ((x - a[0]) * dx + (z - a[2]) * dz) / width,
    Math.hypot(y - a[1], ((x - a[0]) * dz - (z - a[2]) * dx) / width),
  ]
  k.tri(a, b, c, finish, [uv(a), uv(b), uv(c)])
  if (d) k.tri(a, c, d, finish, [uv(a), uv(c), uv(d)])
}

type Quad = [Vec2, Vec2, Vec2, Vec2]
export function tiles(k: Kit, [a, b, c, d]: Quad, h: number, ridge: number, inset: number, finish: string) {
  const l = mix(a, d, 0.5),
    r = mix(b, c, 0.5)
  const p = at(mix(l, r, inset), ridge),
    q = at(mix(r, l, inset), ridge)
  const u = at(a, h),
    v = at(b, h),
    w = at(c, h),
    t = at(d, h)
  slope(k, u, v, q, finish, p)
  slope(k, w, t, p, finish, q)
  if (inset) {
    slope(k, v, w, q, finish)
    slope(k, t, u, p, finish)
    for (const [corner, hip] of [
      [u, p],
      [t, p],
      [v, q],
      [w, q],
    ])
      k.rod(...corner, ...hip, 0.058, '#765042', 6)
  }
  k.rod(...p, ...q, 0.096, '#815745', 7)
}

export function crown(k: Kit, ring: Quad, h: number, ridge: number, finish: string) {
  const centre = mix(mix(ring[0], ring[2], 0.5), mix(ring[1], ring[3], 0.5), 0.5)
  const top = ring.map((p) => at(mix(p, centre, 0.47), ridge))
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const p = at(ring[i], h)
    slope(k, p, at(ring[j], h), top[j], finish, top[i])
    k.rod(...p, ...top[i], 0.059, '#665040', 6)
    k.rod(...top[i], ...top[j], 0.071, gutter, 6)
  }
  k.tri(top[0], top[1], top[2], 'metal:#656560')
  k.tri(top[2], top[3], top[0], 'metal:#656560')
}

// The smaller cross gable has a three-sided return. Its rear slopes
// continue inside the taller main roof.
export function cross(k: Kit, a: Vec2, b: Vec2, h: number, ridge: number, run: number, finish: string) {
  const [x, z] = mix(a, b, 0.5),
    w = length(a, b)
  k.at(x, 0, z, yawOf(a, b), () => {
    const p: Point = [0, ridge, 0],
      q: Point = [0, ridge, -run]
    slope(k, [w / 2, h, 0], [w / 2, h, -run], q, finish, p)
    slope(k, [-w / 2, h, -run], [-w / 2, h, 0], p, finish, q)
    k.rod(...p, ...q, 0.082, '#815745', 6)
  })
}
