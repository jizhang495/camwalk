import type { Vec2 } from '../../geo'

// The long Mill Lane landing runs north behind the Laundress Lane buildings.
// Measure u along it from the kiosk end, v towards the path on the bank.
const x = -108.82,
  z = 271.968
const dx = -119.91 - x,
  dz = 245.188 - z
const length = Math.hypot(dx, dz)
const yaw = Math.atan2(-dz, dx)
export const millLanding = { x, z, yaw, length }

export function millPoint(u: number, v: number): Vec2 {
  return [x + (dx * u - dz * v) / length, z + (dz * u + dx * v) / length]
}

// Scudamore's self-hire departs from Mill Lane (Granta Place). The exact
// opening and ramp are estimates, aligned with the path on w165371916.
// The stern of the 7.4 m punt comes within 2 cm of the boards. Bow faces -Z.
export const millApproach: Vec2 = [-108, 268.8]
export const millGate = { u: 2.613, halfWidth: 0.91, ramp: 0.7, height: 0.23, edge: -1.601 }
const [bx, bz] = millPoint(millGate.u, -5.32)
export const millBerth = { x: bx, z: bz, yaw }

// Keep one empty berth either side for manoeuvring and use the same hull
// positions for the illustrated boats and the river clearance checks.
export const mooredPunts = [
  ...Array.from({ length: 10 }, (_, i) => {
    const j = i + 3
    const u = 1.259 + 1.997 * j
    const [x, z] = millPoint(u, -5.633)
    return { x, z, yaw: yaw + (j % 4) * 0.016 - 0.038, color: j % 3 ? '#475463' : '#632b24', u }
  }),
  ...Array.from({ length: 3 }, (_, i) => ({
    x: -110.105 - i * 1.707,
    z: 277.677 + i * 0.282,
    yaw: 1.582 + 0.01 * i - Math.PI / 2,
    color: i === 1 ? '#93342e' : '#325272',
    u: null,
  })),
]

// The Anchor's separate floating landing. These dynamic moorings retain
// the original +X orientation of the decorative hull model.
export const dock = { x: -131.8, z: 234.4, yaw: -0.65 }
export const anchorPunts: [number, number, number, string][] = [
  [-162.92, 215.4, -0.98, '#893e34'],
  [-157.6, 223.5, -0.98, '#2b5555'],
  [-150.93, 213.68, -0.96, '#743439'],
  [-132.14, 237.49, -0.65, '#2e4a5b'],
  [-126.57, 242.94, -0.65, '#8e413c'],
  [-127.81, 244.55, -0.65, '#646f4f'],
]
