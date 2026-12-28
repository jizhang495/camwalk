import type { Vec2 } from '../geo'

// Sidney Street runs from vertex 0 to 16 in front of Blue Boar I–N.
// Only the first 69.6% belongs to the two modelled shopfronts.
export const grocerRow: [Vec2, Vec2] = [
  [166.24, -338.51],
  [150.55, -362.96],
]
const [[x, z], [u, v]] = grocerRow
const row = Math.hypot(u - x, v - z)
const c = (u - x) / row,
  s = (z - v) / row
const at = (a: number, b: number): Vec2 => [x + a * c + b * s, z - a * s + b * c]
export const grocerWidth = row * 0.696
export const grocerEnd = at(grocerWidth, 0)
export const grocerJoin = row * 0.157
export const grocerYaw = Math.atan2(s, c)

// The fifth pilaster separates the narrow light beside the doors from
// the large frosted window. Distances are from the Green Street end.
export const grocerPiers = [0.184, grocerJoin, 9.81, 14.22, 15.51, grocerWidth - 0.207]
export const pierHalf = (x: number) => Math.min(x, grocerWidth - x, 0.23)
export const grocerEntry = {
  left: grocerPiers[2] + 0.23,
  right: grocerPiers[3] - 0.23,
  jamb: 11.46,
  depth: 1.26,
}

// Vertex 16 leads back to vertex 0. Preserve the adjoining shops,
// then follow the stepped plinths and the splayed entrance in reverse.
export function grocerRing(p: Vec2[]): Vec2[] {
  const entry = grocerEntry
  const front: Vec2[] = []
  for (const [i, x] of grocerPiers.entries()) {
    const a = x - pierHalf(x),
      b = x + pierHalf(x)
    if (i !== 0) front.push(at(a, 0))
    front.push(at(a, 0.224), at(b, 0.224), at(b, 0))
    if (i === 2) front.push(at(entry.jamb, -entry.depth), at(entry.right, -entry.depth))
  }
  return [...p, ...front.reverse()]
}
