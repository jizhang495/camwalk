import type { Vec2 } from '../geo'

// East side of Trinity Street, measured from the party wall at No. 23.
// Both photographs show a straight shopfront interrupted by a deep lobby.
export const heffersRow: [Vec2, Vec2] = [
  [46.82, -344.85],
  [51.05, -329.47],
]
const [[x, z], [u, v]] = heffersRow
export const heffersWidth = Math.hypot(u - x, v - z)
export const heffersYaw = Math.atan2(z - v, u - x)
export const heffersEntry = { left: 3.92, right: 9.04, depth: 1.25 }
const c = (u - x) / heffersWidth,
  s = (z - v) / heffersWidth
const at = (a: number, b: number): Vec2 => [x + a * c + b * s, z - a * s + b * c]

// Heffers 0–3 and Blue Boar R, S and T 36–39 trace the same three edges.
export function heffersStart(id: string) {
  if (id === 'w1288648577') return 0
  if (id === 'w13864467') return 36
}

// Both rings stop at the handles, with full depth beside the glazed leaves.
export function heffersRing(p: Vec2[], start = 0): Vec2[] {
  const { left, right, depth } = heffersEntry
  const centre = (left + right) / 2
  return [
    ...p.slice(0, start + 1),
    at(right, 0.08),
    at(right, -depth),
    at(centre + 0.21, -depth),
    at(centre + 0.21, 0.14 - depth),
    at(centre - 0.21, 0.14 - depth),
    at(centre - 0.21, -depth),
    at(left, -depth),
    at(left, 0.08),
    ...p.slice(start + 3),
  ]
}
