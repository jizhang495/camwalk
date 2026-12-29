import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { pavementEdge } from './pavementEdge'
import { southRoad, southVerge } from './SouthPaving'

type V = [number, number, number]
type Edge = (offset: number, y: number) => V
type Rim = (a: Edge, b: Edge, first: number, last: number) => void
type Lift = number | ((drop: number) => number)

// Queens' Lane w148215570. John Sutton, 21 February 2014 and 16 December 2022,
// https://www.geograph.org.uk/photo/3856475 and /photo/7362975. Estimate the
// gate widths, kerb drop and course sizes. Retain the surveyed road bends.
export function queensEntry(k: Kit, a: Edge, b: Edge, side: 1 | -1, rim: Rim) {
  // The road runs north. Its west kerb is painted southwards, east kerb
  // northwards. Measure along each from the axis through the mapped gate.
  const west = side === -1
  const station = (edge: Edge) => {
    const [x, , z] = edge(0.135, 0)
    // Service drive w148215640 and the foot passage w1546274780.
    return west ? z - 110.45 + (x + 91.52) * (0.88 / 4.72) : 124.86 - z - (x + 80.77) * (0.32 / 4.82)
  }
  const start = station(a),
    end = station(b),
    half = west ? 1.49 : 1.12,
    wing = half + 0.55
  // Continue the larger slabs along all three vestry bays. End at the
  // nearby mitre so southVerge needn't pinch a metre-long return.
  let limit = west ? 12.8 : 5
  if (west && end > limit && end - limit < 2) limit = end
  if (end <= -5 || start >= limit || end <= start) return false
  const street = southRoad.w148215570
  const width = west ? street.left : street.right
  const rear = (edge: Edge) => {
    if (!west) return width + 0.88
    // w148215571 runs from (-91.42,112.48) to (-91.30,122.84).
    // The kerb diverges, exposing the pale base strip behind the flags.
    const [x, , z] = edge(width, 0)
    const wall = -91.42 + (0.12 * (z - 112.48)) / 10.36
    return width + Math.max(0.96, x - wall + 0.075)
  }

  // Cut the existing mitres. The rendered kerb and the triangles used by
  // pavementLift follow the same short ramps on each side of the entrance.
  const at = (s: number): Edge => {
    const t = (s - start) / (end - start)
    return (off, y) => {
      const p = a(off, y),
        q = b(off, y)
      return [p[0] + t * (q[0] - p[0]), y, p[2] + t * (q[2] - p[2])]
    }
  }
  const drop = (s: number) => Math.max(0, Math.min(1, (wing - Math.abs(s)) / (wing - half)))
  // Run the new courses out to a cross joint a few metres past the gate.
  const cuts = [-5, -wing, -half, half, wing, ...(west ? [3.1] : []), limit].filter((s) => s > start && s < end)
  let first = start
  for (const last of [...cuts, end]) {
    const p = first === start ? a : at(first),
      q = last === end ? b : at(last),
      l = drop(first),
      r = drop(last),
      mid = (first + last) / 2,
      gate = Math.abs(mid) < half
    if (mid <= -5 || mid >= limit) {
      rim(p, q, 0.046, 0.046)
      southVerge(k, street, p, q, side)
      first = last
      continue
    }
    // A single projection continues the granite across the joint in the
    // drive. Compress 450 mm flag courses to the small rectangular blocks.
    function strip(i: number, j: number | typeof rear, lo: Lift, hi: Lift, mat: string, su = 1, sv = 1) {
      const y = (h: Lift, f: number) => (typeof h === 'number' ? h : h(f))
      const outer = (e: Edge, f: number) => e(typeof j === 'number' ? j : j(e), y(hi, f))
      const v = [p(i, y(lo, l)), outer(p, l), outer(q, r), q(i, y(lo, r))]
      const uv = v.map(([x, , z]): Vec2 => [(x - z * 0.063) * su, (z + x * 0.063) * sv])
      k.tri(v[0], v[1], v[2], mat, [uv[0], uv[1], uv[2]])
      k.tri(v[0], v[2], v[3], mat, [uv[0], uv[2], uv[3]])
    }
    const stone = 'setts:#97a7b0'
    const flags: [string, number, number] = !west
      ? ['flags:#b3ab9d', 1.18, 1.4]
      : mid > 3.1
        ? ['flags:#aaa69f', 1.56, 1.8]
        : ['flags:#9f9b93', 3, 4.5]
    if (west) {
      rim(p, q, 0.046 - 0.027 * l, 0.046 - 0.027 * r)
      const lip = (f: number) => 0.043 - 0.027 * f
      if (gate) strip(0.135, width, lip, 0.032, stone)
      else strip(0.135, width, lip, 0.032, ...flags)
    } else {
      rim(p, q, 0.046, 0.046)
      // Preserve the plinth against St Catharine's, lowering its edge at
      // the arch. Granite crosses the narrow cobbled batter at the gate.
      if (gate) strip(0.135, width, 0.044, 0.076, stone)
      else {
        const lift = (i: number, h: number) => (f: number) =>
          h + f * (0.044 + (0.032 * (i - 0.135)) / (width - 0.135) - h)
        const toe = lift(0.704, 0.041),
          top = lift(0.723, 0.093),
          back = lift(0.856, 0.093)
        strip(0.135, 0.704, 0.044, toe, 'cobble:#a2b1bc', 1.95, 1.8)
        strip(0.704, 0.723, toe, top, 'stone:#756a58')
        strip(0.723, 0.856, top, back, 'stone:#bfb9ae')
        strip(0.856, width, back, 0.076, ...flags)
      }
    }
    // Reach towards the mapped wall over the recessed drive. Close the
    // short returns where the threshold paving meets the lower infill.
    const level = west ? 0.032 : 0.076
    if (gate) strip(width, rear, level, 0.004, stone)
    else strip(width, rear, level, 0.004, ...flags)
    const wallA = p(rear(p), 0.004),
      wallB = q(rear(q), 0.004)
    pavementEdge(k, wallA, wallB)
    if (first === -5) pavementEdge(k, p(width, level), wallA)
    if (last === limit) pavementEdge(k, wallB, q(width, level))
    first = last
  }
  return true
}
