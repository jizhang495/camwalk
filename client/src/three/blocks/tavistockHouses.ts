import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { walkHeight } from '../walkHeight'

type Point = [number, number, number]
type Light = [
  x: number,
  sill: number,
  width: number,
  height: number,
  panes: number,
  vent?: 'left' | 'right' | 'both',
]
type Side = {
  windows?: Light[]
  entry?: [x: number, colour: string, width: number]
  boards?: [x: number, width: number, low: number, high: number, colour: string]
  pipe?: number
}
type Shell = { wall: string; roof: string; eaves: number; roofRise: number }
type House = Shell & {
  frontEdge: 0 | 1
  front: Side
  right: Side | null
  back: Side
  left: Side | null
  ridge: 'along' | 'across' | 'left' | 'right'
  dormer?: boolean
  extension?: { back: Side; side: Side }
}
const trim = '#eeeae2',
  rain = 'enamel:#454242',
  shadow = '#433c36'

// Each opening cuts the wall. Keep a deep light frame behind the brick arris.
// A broad centre pane has narrower opening leaves down either side.
function lights(k: Kit, [x, sill, w, h, count, vent]: Light) {
  const y = sill + h / 2
  const patio = sill < 0.3
  k.box(x, y, -0.126, w, h, 0.047, shadow)
  const pane = sill > 2.8 ? 'glass:#596c79' : h < 1 ? 'glass:#758288' : 'glass:#394c55'
  k.box(x, y, -0.092, w - 0.07, h - 0.07, 0.038, pane)
  for (const sign of [-1, 1]) {
    k.box(x + sign * (w / 2 - 0.033), y, -0.053, 0.066, h, 0.106, trim)
    k.box(x, y + sign * (h / 2 - 0.034), -0.05, w - 0.13, 0.068, 0.1, trim)
  }
  for (let i = 1; i < count; i++) {
    const u = count === 3 ? (i === 1 ? -0.24 : 0.24) : i / count - 0.5
    k.box(x + w * u, y, -0.044, 0.065, h - 0.12, 0.074, trim)
  }
  const leaf = count === 3 ? 0.26 * w : w / count
  if (vent)
    for (const sign of [-1, 1]) {
      if (vent === 'both' || vent === (sign < 0 ? 'left' : 'right')) {
        k.box(x + (sign * (w - leaf)) / 2, sill + h - 0.34, -0.042, leaf - 0.075, 0.054, 0.07, trim)
      }
    }
  k.box(x, sill - 0.035, 0.015, w + 0.126, 0.07, 0.21, patio ? 'stone:#b9b6ab' : '#dedbd3', 0.065)
  if (patio) k.box(x - 0.079, sill + 0.96, -0.016, 0.039, 0.19, 0.09, 'metal:#b8b5aa')
}

function entrance(k: Kit, x: number, step: number, colour: string, w: number) {
  const left = x - w / 2,
    mid = left + 0.53,
    side = w - 1.015
  k.box(x, step + 1.045, -0.143, w, 2.09, 0.054, shadow)
  k.box(mid, step + 1.045, -0.085, 0.882, 2.055, 0.098, colour)
  k.box(x + w / 2 - side / 2, step + 1.055, -0.095, side, 2.03, 0.08, 'glass:#788685')
  for (const pos of [left + 0.036, left + 1, x + w / 2 - 0.036])
    k.box(pos, step + 1.045, -0.053, 0.084, 2.09, 0.132, trim)
  for (const y of [0.042, 2.05]) k.box(x, step + y, -0.051, w, 0.08, 0.15, trim)
  k.box(mid, step + 1.49, -0.025, 0.61, 0.762, 0.034, trim)
  k.box(mid, step + 1.49, -0.003, 0.528, 0.682, 0.024, 'glass:#607783')
  for (const sign of [-1, 1]) k.box(mid + sign * 0.161, step + 0.47, -0.022, 0.266, 0.556, 0.041, colour)
  k.box(mid, step + 0.907, -0.011, 0.29, 0.073, 0.068, 'metal:#b1a590')
  k.box(mid + 0.351, step + 1.033, -0.004, 0.048, 0.195, 0.083, 'metal:#a4a299')
  k.box(mid + 0.3, step + 1.055, 0.059, 0.143, 0.034, 0.042, 'metal:#bebdb5')
  k.box(x, step - 0.11, 0.05, w + 0.16, 0.22, 0.36, 'stone:#aca69b')
  // Cantilevered hood. All uprights stop at the masonry.
  k.box(x, step + 2.212, 0.299, w + 0.35, 0.148, 0.72, '#e7e4d9')
  k.box(x, step + 2.314, 0.324, w + 0.4, 0.064, 0.784, 'metal:#5b5854')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.074), step + 2.029, 0.15, 0.08, 0.079, 0.405, trim, -0.62)
}

// Divide the wall at the actual heads and sills so courses continue between bays.
function elevation(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  h: number,
  wall: string,
  side: Side,
  base?: number
) {
  const level = foundationLevel(site),
    w = length(a, b),
    yaw = yawOf(a, b)
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const bottom = base ?? wallFooting(a, b, level, -0.18)
  k.at(x, 0, z, yaw, () => {
    const openings: Light[] = [...(side.windows ?? [])]
    if (side.entry) {
      const [u, colour, span] = side.entry
      const step =
        (k.scope === 'building'
          ? 0
          : walkHeight(
              x + u * Math.cos(yaw) + 0.32 * Math.sin(yaw),
              z - u * Math.sin(yaw) + 0.32 * Math.cos(yaw)
            ) - level) + 0.089
      entrance(k, u, step, colour, span)
      openings.push([u, step, span, 2.09, 0])
    }
    const rows = [...new Set([bottom, h, ...openings.flatMap(([, y, , dy]) => [y, y + dy])])].sort(
      (l, r) => l - r
    )
    openings.sort(([l], [r]) => l - r)
    for (let i = 1; i < rows.length; i++) {
      const low = rows[i - 1],
        high = rows[i]
      if (high - low < 0.0001) continue
      let l = -w / 2
      function brick(r: number) {
        if (r <= l) return
        k.tri([l, low, 0], [r, low, 0], [r, high, 0], wall)
        k.tri([l, low, 0], [r, high, 0], [l, high, 0], wall)
      }
      for (const [u, y, span, dy] of openings) {
        if (y >= high || y + dy <= low) continue
        brick(u - span / 2)
        l = u + span / 2
      }
      brick(w / 2)
    }
    for (const opening of side.windows ?? []) lights(k, opening)
    if (side.boards) {
      const [u, span, low, high, tint] = side.boards
      k.box(u, (low + high) / 2, 0.014, span, high - low, 0.047, tint)
      for (let y = low + 0.18; y < high - 0.04; y += 0.18) k.box(u, y, 0.043, span, 0.021, 0.02, tint)
    }
    if (side.pipe !== undefined) {
      const u = side.pipe
      k.cyl(u, (h + bottom) / 2 - 0.05, 0.097, 0.049, 0.049, h - bottom - 0.1, rain, 6)
      for (const y of [0.48, h - 0.47]) k.box(u, y, 0.075, 0.138, 0.046, 0.164, rain)
    }
  })
}

function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

function sheet(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string) {
  const run = Math.hypot(a[0] - b[0], a[2] - b[2])
  const pitch = Math.hypot(a[0] - d[0], a[1] - d[1], a[2] - d[2])
  k.tri(a, b, c, finish, [
    [0, 0],
    [run, 0],
    [run, pitch],
  ])
  k.tri(a, c, d, finish, [
    [0, 0],
    [run, pitch],
    [0, pitch],
  ])
}

// The gables face the first and third edges. At the corner each mapped
// half supplies one slope, meeting on the shared line without a valley.
function cap(k: Kit, [a, b, c, d]: Vec2[], spec: House) {
  const { wall, roof, eaves: h, roofRise: rise, ridge } = spec
  const t = ridge === 'left' ? 0 : ridge === 'right' ? 1 : 0.5
  const at = (p: Vec2, y: number): Point => [p[0], y, p[1]]
  const u = at(between(a, b, t), h + rise),
    v = at(between(d, c, t), h + rise)
  for (const [p, q, top, fraction] of [
    [a, b, u, t],
    [c, d, v, 1 - t],
  ] as const) {
    const w = length(p, q)
    // Close the party gable just inside the mapped line. Neighbouring
    // street studies can load before or after this tile.
    if (p === c && ridge === 'along') {
      const [x, z] = between(p, q, 0.5)
      k.at(x, 0, z, yawOf(p, q), () => {
        k.box(0, (h - 0.19) / 2, -0.079, w, h + 0.19, 0.102, wall)
        k.tri([-w / 2, h, -0.028], [w / 2, h, -0.028], [0, h + rise, -0.028], wall)
      })
      continue
    }
    k.tri(at(p, h), at(q, h), top, wall, [
      [0, h],
      [w, h],
      [w * fraction, h + rise],
    ])
    if (fraction > 0) k.rod(...at(p, h), ...top, 0.085, trim, 4)
    if (fraction < 1) k.rod(...top, ...at(q, h), 0.085, trim, 4)
  }
  function slope(p: Vec2, q: Vec2, s: Point, r: Point) {
    sheet(k, at(p, h), at(q, h), s, r, roof)
    const mid = between(p, q, 0.5),
      span = length(p, q)
    k.at(mid[0], h, mid[1], yawOf(p, q), () => {
      k.box(0, -0.075, 0.05, span, 0.16, 0.147, trim)
      k.box(0, -0.107, 0.146, span, 0.09, 0.098, rain)
    })
  }
  if (t > 0) slope(d, a, u, v)
  if (t < 1) slope(b, c, v, u)
  if (t !== 0) k.rod(...u, ...v, 0.093, '#69584a', 6)
}

function boxDormer(k: Kit, a: Vec2, b: Vec2) {
  const [x, z] = between(a, b, 0.5)
  k.at(x, 0, z, yawOf(a, b), () => {
    k.box(-0.96, 4.94, -1.6, 2.68, 1.66, 2.04, '#595956')
    k.box(-0.96, 5.81, -1.56, 2.84, 0.133, 2.32, 'metal:#514e4b')
    k.box(-0.96, 5.723, -0.43, 2.79, 0.111, 0.12, trim)
    k.at(0, 0, -0.442, 0, () => lights(k, [-0.96, 4.461, 2.36, 1.154, 3, 'right']))
  })
}

function gableLight(k: Kit, a: Vec2, b: Vec2, h: number, span: number) {
  const [x, z] = between(a, b, 0.5),
    yaw = yawOf(a, b)
  k.at(x + 0.132 * Math.sin(yaw), 0, z + 0.132 * Math.cos(yaw), yaw, () =>
    lights(k, [0, h + 0.23, span, 1.04, 2, 'left'])
  )
}

export function tavistockHouse(spec: House) {
  return (k: Kit, site: Feature) => {
    const { frontEdge: f, front, right, back, left, ridge, wall, eaves, extension } = spec
    const [a, b, c, d] = [...site.points.slice(f), ...site.points.slice(0, f)]
    const e = extension ? between(b, c, 0.76) : c,
      g = extension ? between(a, d, 0.76) : d
    const low = 2.83 + (eaves - 5.3)
    elevation(k, site, a, b, eaves, wall, front)
    if (right) elevation(k, site, b, e, eaves, wall, right)
    elevation(k, site, e, g, eaves, wall, back, extension ? low : undefined)
    if (left) elevation(k, site, g, a, eaves, wall, left)
    cap(k, ridge === 'along' ? [b, e, g, a] : [a, b, e, g], spec)
    if (spec.dormer) {
      boxDormer(k, a, b)
      gableLight(k, b, e, eaves, 1.43)
    }
    if (ridge === 'across' && eaves < 4) {
      gableLight(k, a, b, eaves, 1.31)
      gableLight(k, e, g, eaves, 1.17)
    }
    if (extension) {
      if (right) elevation(k, site, e, c, low, wall, extension.side)
      if (left) elevation(k, site, d, g, low, wall, extension.side)
      elevation(k, site, c, d, low, wall, extension.back)
      const at = ([x, z]: Vec2): Point => [x, low, z]
      sheet(k, at(g), at(e), at(c), at(d), '#5e605c')
      k.rod(...at(c), ...at(d), 0.084, rain, 4)
    }
    return true
  }
}
