import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { archLine, both, courtIron, haunches, sheet, type Arch } from './jesusWork'
import { span, strip, type Passage } from './jesusPassagePlan'

// The passages under the ranges of Jesus College from the inside: plastered
// walls, a timber ceiling on joists, York stone underfoot and the leaves of
// the gates folded back against the walls.
// https://www.geograph.org.uk/photo/1062931 (12 May 2007, inside the gatehouse)
// Widths behind the arches, ceiling heights and all joists are estimates.
export type Room = {
  /** Half of the width behind the arches, and the clear height. */
  half: number
  high: number
  wall: string
}
export const passagePlaster = 'matte:#a9a18f',
  passageFlags = 'flags:#b9b1a2'
const boarding = 'matte:#43392f',
  joist = 'matte:#352c25'

/** Back of a wall around an arch, seen from the passage. The arch stands at x = 0. */
export function archBehind(k: Kit, arch: Arch, base: number, deep: number, { half, high, wall }: Room) {
  k.at(0, 0, -deep, Math.PI, () => {
    haunches(k, 0, archLine(arch, base, 0, 6), high, wall)
    for (const s of both) {
      const [l, r] = s < 0 ? [-half, -arch.half] : [arch.half, half]
      sheet(k, [l, base, 0], [r, base, 0], [r, high, 0], [l, high, 0], wall)
    }
  })
}

/** Two leaves folded back into the passage from the plane z. Draw each one as it
 * stands when shut, from the jamb to the middle and with its face at z = 0. */
export function foldBack(
  k: Kit,
  half: number,
  z: number,
  high: number,
  leaf: (side: -1 | 1) => void,
  tint = '#3f362c'
) {
  for (const s of [-1, 1] as const)
    k.at(s * (half + 0.09), 0, z, (-s * Math.PI) / 2, () =>
      k.at(-s * half, 0, 0, 0, () => {
        leaf(s)
        k.box((s * half) / 2, high / 2, -0.035, half, high, 0.05, tint)
      })
    )
}

/** The room between two arches. Heights count from a datum so many metres over
 * the foundation. `near` and `far` say how deep the stonework is at each end. */
export function passageRoom(
  k: Kit,
  p: Passage,
  datum: number,
  [near, far]: Vec2,
  room: Room,
  levels: Vec2,
  { ceiling = boarding, beam = joist as string | undefined, every = 0.75, stone = passageFlags } = {}
) {
  const { half, high, wall } = room,
    w = span(p),
    [a, b] = [p.from, p.to],
    low = Math.min(...levels) - 0.25,
    [n, f] = [-near + 0.02, -(w - far) - 0.02]
  k.at(a[0], datum, a[1], Math.atan2(a[0] - b[0], a[1] - b[1]), () => {
    const flat = (a: number, b: number, c: number, d: number): Vec2[] => [
      [a, c],
      [b, c],
      [b, d],
      [a, d],
    ]
    const uv = flat(0, n - f, low, high)
    sheet(k, [-half, low, n], [-half, low, f], [-half, high, f], [-half, high, n], wall, uv)
    sheet(k, [half, low, f], [half, low, n], [half, high, n], [half, high, f], wall, uv)
    sheet(k, [half, high, n], [-half, high, n], [-half, high, f], [half, high, f], ceiling)
    // Closed from above, so that no light falls in from the floor over it.
    k.box(0, high + 0.05, (n + f) / 2, 2 * half + 0.2, 0.06, n - f + 0.1, boarding)
    if (beam) {
      const count = Math.max(2, Math.round((n - f) / every))
      for (let i = 0; i <= count; i++)
        k.box(0, high - 0.06, n + ((f - n) * i) / count, 2 * half, 0.12, 0.11, beam)
      for (const s of both) k.box(s * (half - 0.046), high - 0.09, (n + f) / 2, 0.1, 0.16, n - f, beam)
    }
    // The skirting reaches a little into the plaster, so that no two faces share a plane.
    for (const s of both)
      k.box(s * (half - 0.011), (levels[0] + levels[1]) / 2 + 0.1, (n + f) / 2, 0.03, 0.2, n - f, '#6d6456')
    if (k.scope === 'building')
      sheet(k, [-half, levels[0], n], [half, levels[0], n], [half, levels[1], f], [-half, levels[1], f], stone)
  })
  if (k.scope !== 'building') floor(k, strip(p, -half, half, near - 0.4, w - far + 0.4), stone)
}
/** Flags that follow the ground a little under the mapped paths. */
export function floor(k: Kit, ring: Vec2[], tint: string, y = -0.014) {
  let area = 0
  ring.forEach(([x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    area += x * v - u * z
  })
  terrain(k, () => k.convexGround(area > 0 ? [...ring].reverse() : ring, y, tint))
}

/** Lantern that hangs on a short chain in the middle of the way. */
export function passageLamp(k: Kit, p: Passage, y: number, at = 0.5) {
  const x = p.from[0] + (p.to[0] - p.from[0]) * at,
    z = p.from[1] + (p.to[1] - p.from[1]) * at
  k.rod(x, y, z, x, y - 0.35, z, 0.01, courtIron, 4)
  k.cyl(x, y - 0.42, z, 0.03, 0.16, 0.12, courtIron, 6)
  k.cyl(x, y - 0.62, z, 0.14, 0.1, 0.3, 'glass:#d8d2bd', 6)
  k.cyl(x, y - 0.79, z, 0.09, 0.05, 0.04, courtIron, 6)
}
