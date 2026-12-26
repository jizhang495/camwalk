import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'

type Point = [number, number, number]
type Light = [centre: number, width: number, sill: number, head: number, door?: string]

export const tiles = 'slate:#807673'
const rainwater = 'enamel:#3d4040'
const frame = '#e6e4da'

// All dimensions are wall metres. Keep the jambs on the surveyed wall and
// the glass behind it, particularly on the very narrow path to Fletcher’s.
function opening(k: Kit, [x, w, y, top, door]: Light) {
  const h = top - y
  const glass = x < 0 ? 'glass:#536775' : 'glass:#455969'
  k.box(x, y + h / 2, -0.138, w + 0.04, h + 0.03, 0.065, frame)
  if (door) {
    k.box(x, y + h / 2, -0.096, w - 0.14, h - 0.13, 0.04, door)
    k.box(x, top - 0.5, -0.068, w - 0.34, 0.65, 0.023, glass)
    k.box(x, y + 0.5, -0.072, w - 0.36, 0.58, 0.02, door)
    k.box(x, y + 0.99, -0.054, 0.29, 0.062, 0.044, 'metal:#b9b4a0')
    k.box(x + w / 2 - 0.18, y + 1.04, -0.038, 0.115, 0.034, 0.095, 'metal:#dbd7ca')
    // The stone spans the full doorway from below grade to the threshold.
    k.box(x, (y - 0.12) / 2, 0.006, w + 0.13, y + 0.12, 0.39, 'stone:#bfbaaf')
    if (w < 1.14) {
      k.box(x, top + 0.18, 0.16, w + 0.42, 0.095, 0.53, 'metal:#5e6161', 0.11)
      k.box(x, top + 0.09, 0.362, w + 0.42, 0.102, 0.06, frame)
    }
    return
  }
  k.box(x, y + h / 2, -0.094, w - 0.13, h - 0.12, 0.032, glass)
  if (w > 1.2) {
    const inset = w > 2 ? w * 0.25 : w * 0.15
    k.box(x - inset, y + h / 2, -0.064, 0.064, h - 0.06, 0.056, frame)
    if (w > 2) k.box(x + inset, y + h / 2, -0.064, 0.064, h - 0.06, 0.056, frame)
    if (h > 1.1) k.box(x - inset / 2 - w / 4, top - 0.36, -0.059, w / 2 - inset, 0.044, 0.046, frame)
  }
  k.box(x, y - 0.034, 0.014, w + 0.14, 0.072, 0.296, 'stone:#d3d0c3', 0.08)
}

export function elevation(
  k: Kit,
  a: Vec2,
  b: Vec2,
  wall: string,
  h: number,
  rows: Light[][] = [],
  base = -0.16,
  drain?: number
) {
  const w = length(a, b)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    const infill = (x: number, u: number, y: number, v: number) => {
      if (u > x && v > y) k.box((x + u) / 2, (y + v) / 2, -0.122, u - x, v - y, 0.244, wall)
    }
    if (!rows.length) infill(-w / 2 - 0.012, w / 2 + 0.012, base, h)
    rows.forEach((lights, i) => {
      const low = i ? i * 2.55 : base
      const high = i === rows.length - 1 ? h : (i + 1) * 2.55
      let start = -w / 2 - 0.012
      for (const light of lights) {
        const [x, width, sill, head, door] = light
        const l = x - width / 2,
          r = x + width / 2
        infill(start, l, low, high)
        if (!door) infill(l, r, low, sill)
        infill(l, r, head, high)
        opening(k, light)
        start = r
      }
      infill(start, w / 2 + 0.012, low, high)
    })
    if (drain === undefined) return
    k.box(0, h - 0.083, 0.046, w + 0.055, 0.16, 0.22, '#62594d')
    k.box(0, h - 0.071, 0.186, w + 0.034, 0.122, 0.115, rainwater)
    k.cyl(drain, (h + base) / 2 - 0.036, 0.113, 0.055, 0.055, h - base - 0.072, rainwater, 7)
  })
}

// A section on each side of the height step. The back turns through a
// short fifth edge under the north pitch. Carry the roof right to it.
export function gable(k: Kit, [a, b, c, d]: Vec2[], wall: string, h: number, peak: number, knee?: Vec2) {
  const ridge = (u: Vec2, v: Vec2): Point => [(u[0] + v[0]) / 2, peak, (u[1] + v[1]) / 2]
  const left = ridge(a, d),
    right = ridge(b, c)
  const eave = ([x, z]: Vec2): Point => [x, h, z]
  const end = (p: Vec2, q: Vec2, r: Point) => {
    const w = length(p, q)
    k.tri(eave(p), r, eave(q), wall, [
      [0, h],
      [w / 2, peak],
      [w, h],
    ])
    for (const v of [p, q]) k.rod(...eave(v), ...r, 0.079, '#635851', 6)
  }
  end(a, d, left)
  end(c, b, right)
  k.rod(...left, ...right, 0.088, 'slate:#735c4c', 6)
  const pitch = (u: Vec2, v: Vec2, p: Point, q: Point, m?: Vec2) => {
    const w = length(u, v),
      slope = Math.hypot(p[0] - u[0], peak - h, p[2] - u[1])
    k.tri(eave(u), eave(v), q, tiles, [
      [0, 0],
      [w, 0],
      [w, slope],
    ])
    k.tri(eave(u), q, p, tiles, [
      [0, 0],
      [w, slope],
      [0, slope],
    ])
    if (m) k.tri(eave(u), eave(m), eave(v), tiles)
  }
  pitch(a, b, left, right)
  pitch(c, d, right, left, knee)
}
