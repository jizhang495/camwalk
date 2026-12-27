import type { Vec2 } from '../../geo'

// The seating, escalators and upper landing share the same slight turn
// off the St Andrew’s hall. Work in the local frame looking uphill (+Z).
export const escalator = { x: 9.46, s: 71.84, yaw: 0.21 }
export const terrace = { x: -5.45, z: -1.775, width: 4.2, depth: 6.45 }
const cos = Math.cos(escalator.yaw),
  sin = Math.sin(escalator.yaw)
const point = (x: number, z: number): Vec2 => [escalator.x + x * cos + z * sin, escalator.s + x * sin - z * cos]
function fixture(name: string, l: number, r: number, front: number, back: number, height: number) {
  return {
    id: 'w273015950-' + name,
    points: [point(l, back), point(l, front), point(r, front), point(r, back)],
    height,
  }
}

const { x, z, width, depth } = terrace
export const courtFixtures = [
  fixture('costa-seating', x - width / 2, x + width / 2, z - depth / 2, z + depth / 2, 1.06),
  fixture('costa', -4.65, -1.8, 3.3, 7.5, 4.55),
  fixture('costa-return', 1.8, 3.72, 2.67, 7.5, 4.55),
  fixture('escalators', -1.8, 1.8, -6.4, 7.5, 5.12),
  fixture('court-pier', -5.47, -4.69, 3.34, 4.12, 13.5),
]
