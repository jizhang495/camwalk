import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { raisedFootway, type roadSection } from './footways'
import type { P3 } from './placeParts'
import type { Place } from './placePainters'
import { streetParking } from './parking'
import { corner, yaw } from './places/plans/hartingtonCrossing'
import { roadFinish } from './roadFinish'
import { strip } from './ruralParts'

// Hartington Grove at Rock Road. John Sutton, 26 May 2024.
// https://www.geograph.org.uk/photo/7782442
// Kerb intersections in clockwise order from the north-east, in the
// frame of the western arm. The four mapped centre lines are skew.
// Trim all four branches to this one quadrilateral at road height.
const level = -0.009
const corners = [
  [2.93516, -2.89243],
  [2.94508, 3.00893],
  [-2.95483, 2.95],
  [-2.96522, -2.95],
].map(([u, r]): P3 => {
  const [x, z] = corner(u, r)
  return [x, level, z]
})
const arms = ['w23911368', 'w58073482', 'w3993178', 'w3993179']
// The bond turns at the square without a change of paving colour.
// Balance the two warm scans to the same grey across the Rock Road join.
const road = 'herringbone:#d6e8f4'
const crossing = 'pavers:#cee5ff'
const line = 'marking:#d4b255'
const white = 'marking:#e3dfd5'
const c = Math.cos(yaw),
  s = Math.sin(yaw)
const uv = ([x, , z]: P3): Vec2 => [c * (x - 1656.9) - s * (z - 1886.9), s * (x - 1656.9) + c * (z - 1886.9)]

function blocks(k: Kit, a: P3, b: P3, d: P3, e: P3, tint: string) {
  k.tri(a, b, d, tint, [uv(a), uv(b), uv(d)])
  k.tri(a, d, e, tint, [uv(a), uv(d), uv(e)])
}

type Section = ReturnType<typeof roadSection>

// Share the western cut with hartingtonBend. Only this short approach
// changes. Its bay lines, lamps, parking and the rest of the road stay put.
export function crossingArm(k: Kit, id: string, section: Section, finish: string) {
  const i = arms.indexOf(id)
  const { point, half, d } = section
  const inward = i >= 2
  const at = (m: number) => (inward ? 1 - m / d : m / d)
  const end = i === 2 ? 11.25 : 7.95
  const outer = (side: number) => point(at(end), side * (inward ? -half : half), level)
  strip(k, section, -half, half, finish, level, inward ? 0 : at(end), inward ? at(end) : 1)
  blocks(k, corners[i], corners[(i + 1) % 4], outer(1), outer(-1), road)
  if (i === 0) {
    blocks(k, corners[0], corners[3], corners[2], corners[1], crossing)
    strip(k, section, -0.92, -0.22, 'metal:#685d58', -0.003, 3.76 / d, 4.42 / d)
  }

  const paint = (a: number, b: number, left: number, right: number, tint: string) =>
    strip(k, section, left, right, tint, -0.002, at(inward ? b : a), at(inward ? a : b))
  for (const side of [-1, 1]) {
    for (const inset of [0.19, 0.315]) {
      const r = side * (half - inset)
      paint(3.17, end + 2.4, r - 0.023, r + 0.023, line)
    }
  }
  if (i === 1 || i === 3) {
    // Both Rock Road ways run south. Mark the incoming lane on each arm.
    for (let n = 0; n < 5; n++) {
      const r = 0.13 + n * 0.51
      const left = inward ? -r - 0.28 : r
      paint(3.4, 3.52, left, left + 0.28, white)
      paint(3.66, 3.78, left, left + 0.28, white)
    }
    paint(3.36, 4.08, -0.067, 0.067, white)
    paint(4.69, 5.41, -0.067, 0.067, white)
  } else if (i === 2) {
    paint(4.62, 10.51, -1.08, -0.98, white)
    paint(4.62, 4.74, -2.16, -0.98, white)
  }
}

export const rockRibbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  streetParking(k, f.id, i)
  const finish = roadFinish(f, false, i)
  if (i === 0) crossingArm(k, f.id, section, finish)
  else strip(k, section, -section.half, section.half, finish, level)
  for (const side of [-1, 1]) raisedFootway(f, i, side, section, k)
}
