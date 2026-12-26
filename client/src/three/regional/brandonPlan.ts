import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Brandon Court, 1 to 30. The map fills the ground east of the tall link, which the 2022 height
// survey shows open. The walls and the ring for walkers follow the survey there.
export const courtId = 'w171285876'
export function courtRing(p: Vec2[]): Vec2[] {
  const [a, b] = [p[33], p[0]],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const at = (s: number, d: number): Vec2 => [a[0] + s * u + d * v, a[1] + s * v - d * u]
  return p.map((q, i) => (i === 6 ? at(40.1, 10.3) : i === 7 ? at(40.1, 17) : i === 8 ? at(55.15, 17) : q))
}
// The north range. The map carries its last stores 9.9 m out into Brandon Place. The survey of 2022
// has them end 8.5 m from the front, which leaves a pavement before them.
export const northId = 'w172022955'
export const storesDepth = 8.5
export function northRing(p: Vec2[]): Vec2[] {
  const out = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * storesDepth) / d, a[1] + ((b[1] - a[1]) * storesDepth) / d]
  }
  return p.map((q, i) => (i === 13 ? out(p[12], q) : i === 14 ? out(p[15], q) : q))
}
const ringOf = (id: string) => region.buildings.find((f) => f.id === id)!.points
export const brandonRings: [string, Vec2[]][] = [
  [courtId, courtRing(ringOf(courtId))],
  [northId, northRing(ringOf(northId))],
]
