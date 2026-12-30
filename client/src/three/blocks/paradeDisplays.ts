import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'

export const plate = 'plateGlass:#b1c8c8'
const brass = 'metal:#bc935a'
const charcoal = '#332c27'

// The long plots on King's Parade run east, skewed to the shopfronts.
// The floor datum is the top of each step. Stop inside the party walls,
// including the masonry and pipes of the adjacent, overlapping plots.
export function paradeRoom(
  k: Kit,
  w: number,
  h: number,
  depth: number,
  skew: number,
  wall: string,
  floor: string
) {
  const side = w / 2 - 0.32
  const rear = -depth * skew
  const left = rear - side
  const right = rear + side
  const z = -depth
  sheet(k, [-side, 0, 0], [side, 0, 0], [right, 0, z], [left, 0, z], floor)
  sheet(k, [-side, h, 0], [left, h, z], [right, h, z], [side, h, 0], '#f1e8d9')
  k.box(rear, h / 2, z - 0.03, side * 2 + 0.09, h, 0.06, wall)
  k.box(0, -0.24, -0.04, w, 0.47, 0.14, '#827365')
  const yaw = Math.atan(skew)
  const length = Math.hypot(depth, rear)
  for (const s of [-1, 1]) {
    k.box(s * (side + 0.16), h / 2, -0.038, 0.32, h, 0.076, wall)
    k.at(s * side + rear / 2, 0, z / 2, yaw, () => {
      k.box(s * 0.034, h / 2, 0, 0.068, h, length + 0.014, wall)
      k.box(-s * 0.012, 0.063, 0, 0.024, 0.126, length, charcoal)
      const u = -s * side * 0.5
      k.box(u, h - 0.025, 0, 0.044, 0.05, depth * 0.86, charcoal)
      for (let i = -1; i <= 1; i++) {
        const v = i * depth * 0.34
        k.cyl(u, h - 0.115, v, 0.058, 0.079, 0.138, charcoal, 8)
        k.cyl(u, h - 0.188, v, 0.071, 0.071, 0.01, 'light:#ffe2a6', 8)
      }
    })
  }
}

// Freestanding rail of garments on wooden hangers, aligned along local X.
export function clothesRail(k: Kit, w: number, fabrics: string[], hem: number) {
  k.box(0, 1.762, 0, w, 0.031, 0.031, brass)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.015), 0.876, 0, 0.03, 1.752, 0.031, brass)
    k.box(s * (w / 2 - 0.015), 0.024, 0, 0.062, 0.048, 0.543, charcoal)
  }
  const count = Math.floor(w / 0.133)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * ((w - 0.11) / count)
    const bottom = hem + ((i * 3) % 5) * 0.041
    const cloth = fabrics[Math.floor((i * fabrics.length) / count)]
    k.box(x, 1.708, 0, 0.014, 0.113, 0.012, brass)
    k.box(x, 1.636, 0, 0.042, 0.051, 0.38, '#b68855')
    k.box(x, (1.613 + bottom) / 2, 0, 0.103, 1.613 - bottom, 0.42, cloth)
    k.box(x, 1.307, 0.222, 0.095, 0.603, 0.117, cloth, -0.118)
  }
}

export function espresso(k: Kit, enamel: string) {
  const steel = 'metal:#c1bdb1'
  k.box(0, 0.036, 0, 0.84, 0.072, 0.462, steel)
  k.box(0, 0.242, -0.105, 0.792, 0.342, 0.224, charcoal)
  k.box(0, 0.358, 0, 0.864, 0.165, 0.464, enamel)
  for (const x of [-0.254, 0, 0.254]) {
    k.cyl(x, 0.241, 0.116, 0.057, 0.042, 0.08, steel, 8)
    k.cyl(x, 0.119, 0.116, 0.06, 0.042, 0.092, '#f6efde', 8)
    k.box(x, 0.367, 0.235, 0.105, 0.038, 0.014, steel)
    k.cyl(x, 0.487, 0.026, 0.046, 0.059, 0.093, '#f6efde', 8)
  }
  k.cyl(0.621, 0.153, 0, 0.112, 0.131, 0.306, charcoal, 8)
  k.cyl(0.621, 0.457, 0, 0.142, 0.06, 0.302, '#714938', 8)
  k.cyl(0.621, 0.624, 0, 0.146, 0.146, 0.032, steel, 8)
}
