import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import type { Elevation } from './types'

const ivory = '#efece1'
const honey = 'portland:#e4cc9f'
const shadow = 'stone:#997858'
const bronze = 'enamel:#383a38'
const copper = 'metal:#79ac9e'

// A single sheet with the glazing bars inlaid. In particular the two 1950s
// ranges have well over two hundred windows between them.
export function lights(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  cols = 3,
  rows = 4,
  glass = 'glass:#3d4a57',
  paint = ivory
) {
  panel(k, x, y, z, w, h, paint)
  panel(k, x, y, z + 0.009, w - 0.096, h - 0.1, glass)
  for (let i = 1; i < cols; i++)
    panel(k, x + (i / cols - 0.5) * (w - 0.096), y, z + 0.015, 0.024, h - 0.08, paint)
  for (let i = 1; i < rows; i++)
    panel(k, x, y + (i / rows - 0.5) * (h - 0.1), z + 0.02, w - 0.078, 2 * i === rows ? 0.052 : 0.024, paint)
}

// Elliptical crown of a window, light or pediment, with the spring on y.
export function crown(k: Kit, x: number, y: number, z: number, r: number, rise: number, tint: string) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    k.tri(
      [x, y, z],
      [x + r * Math.cos(a), y + rise * Math.sin(a), z],
      [x + r * Math.cos(b), y + rise * Math.sin(b), z],
      tint
    )
  }
}

// In the front eaves frame, so the roof recedes along -Z.
export function hip(k: Kit, w: number, d: number, rise: number, inset: number, finish: string) {
  type Point = [number, number, number]
  const a: Point = [-w / 2, 0, 0],
    b: Point = [w / 2, 0, 0],
    c: Point = [w / 2, 0, -d],
    e: Point = [-w / 2, 0, -d]
  const left: Point = [-w / 2 + inset, rise, -d / 2],
    right: Point = [w / 2 - inset, rise, -d / 2]
  k.tri(a, b, right, finish)
  k.tri(a, right, left, finish)
  k.tri(c, e, left, finish)
  k.tri(c, left, right, finish)
  k.tri(b, c, right, finish, [
    [0, 0],
    [d, 0],
    [d / 2, Math.hypot(rise, inset)],
  ])
  k.tri(e, a, left, finish, [
    [0, 0],
    [d, 0],
    [d / 2, Math.hypot(rise, inset)],
  ])
}

// Y and Blyth have the same porticoes, with stone-framed reveals, dark timber
// leaves and a small box lantern on an iron bracket over each entablature.
function stair(k: Kit) {
  k.box(0, 0.095, 0.09, 2.34, 0.19, 0.29, 'stone:#a59a82')
  k.box(0, 0.227, 0.055, 1.99, 0.105, 0.26, 'stone:#c1b390')
  panel(k, 0, 1.5, 0.018, 1.77, 2.62, '#574335')
  panel(k, 0, 1.446, 0.034, 1.32, 2.36, '#30261e')
  for (const s of [-1, 1]) {
    k.box(s * 0.829, 1.491, 0.064, 0.192, 2.526, 0.16, honey)
    k.box(s * 0.698, 1.472, 0.04, 0.074, 2.456, 0.074, shadow)
    panel(k, 0.301 * s, 1.423, 0.048, 0.555, 2.27, s < 0 ? '#382b22' : '#413026')
    for (const y of [0.859, 1.974]) panel(k, 0.301 * s, y, 0.056, 0.42, 0.927, '#2c231e')
    k.box(s * 0.073, 1.225, 0.076, 0.04, 0.254, 0.06, 'metal:#b28e54')
    k.box(0.782 * s, 2.777, 0.101, 0.299, 0.18, 0.252, honey)
  }
  k.box(0, 2.878, 0.09, 1.98, 0.18, 0.295, 'stone:#c4a87b')
  k.box(0, 3.007, 0.147, 2.199, 0.114, 0.46, honey)
  k.box(0, 3.081, 0.158, 2.26, 0.052, 0.5, 'metal:#685f53')
  k.box(0, 3.176, 0.264, 0.078, 0.106, 0.583, bronze)
  k.box(0, 3.341, 0.465, 0.356, 0.302, 0.25, bronze)
  panel(k, 0, 3.341, 0.594, 0.289, 0.233, '#ebd5aa')
  k.box(0, 3.529, 0.465, 0.43, 0.078, 0.326, bronze)
  k.ball(0, 3.612, 0.465, 0.051, 0.078, 0.051, bronze)
}

type Side = 'court' | 'stair' | 'end' | 'rear' | 'return' | 'back stair' | 'step' | 'rear return'
export function thirdRange(k: Kit, { w, h }: Pick<Elevation, 'w' | 'h'>, side: Side, endBays = 3) {
  const door = side === 'stair'
  const main = door || side === 'court' || side === 'return'
  const count =
    side === 'court' || side === 'rear' ? 8 : side === 'end' ? endBays : side === 'back stair' ? 2 : 1
  // Break the low plinth either side of the entrance.
  if (door) {
    stair(k)
    for (const s of [-1, 1]) {
      k.box((s * (w + 1.83)) / 4, 0.397, 0.029, (w - 1.83) / 2, 0.8, 0.1, 'portland:#d7bd93')
      k.box((s * (w + 1.83)) / 4, 0.826, 0.054, (w - 1.83) / 2, 0.116, 0.19, honey)
    }
  } else {
    k.box(0, 0.397, 0.029, w + 0.04, 0.8, 0.1, 'portland:#d7bd93')
    k.box(0, 0.826, 0.054, w + 0.064, 0.116, 0.19, honey)
  }
  k.box(0, 3.643, 0.033, w + 0.077, 0.128, 0.137, honey)
  k.box(0, 9.446, 0.033, w + 0.077, 0.206, 0.152, 'stone:#b2966c')
  k.box(0, 9.622, 0.084, w + 0.173, 0.163, 0.254, honey)
  k.box(0, h - 0.187, 0.056, w + 0.134, 0.223, 0.203, 'stone:#a18460')
  k.box(0, h - 0.051, 0.149, w + 0.32, 0.129, 0.379, copper)
  if (side === 'step') return true
  // The return seen past Stevenson has three sash axes between wide
  // corner piers. Rainwater heads nest just beneath the copper eaves.
  if (side === 'end') {
    for (const s of [-1, 1]) {
      const u = s * (w / 2 - 0.509)
      k.cyl(u, (h - 0.35) / 2, 0.119, 0.058, 0.058, h - 0.35, bronze, 8)
      k.box(u, h - 0.546, 0.105, 0.319, 0.34, 0.233, bronze)
      k.box(u, h - 0.362, 0.112, 0.353, 0.067, 0.242, 'metal:#59605d')
    }
  }
  const pitch = (w - (side === 'end' ? 3.167 : 0)) / count
  for (let i = 0; i < count; i++) {
    const x = pitch * (i - (count - 1) / 2)
    for (let j = door ? 1 : 0; j < 4; j++) {
      const y = [1.91, 4.709, 7.702, 10.931][j]
      const height = [1.77, 1.84, 1.855, 1.577][j]
      const glass = ['glass:#3c4a57', 'glass:#515863', 'glass:#343e49', 'glass:#5e6871'][
        (i * 3 + j + (i % 3)) % 4
      ]
      panel(k, x, y + 0.035, 0.018, 1.157, height + 0.143, '#62523d')
      lights(k, x, y, 0.032, 1.037, height, 3, 4, glass)
      k.box(x, y - height / 2 - 0.039, 0.048, 1.207, 0.079, 0.167, honey)
      if (main) k.box(x, y + height / 2 + 0.058, 0.027, 1.173, 0.104, 0.113, 'portland:#d7bd93')
    }
  }
  return true
}

function copperHip(k: Kit, w: number, d: number, rise: number) {
  hip(k, w, d, rise, 5.34, 'metal:#8db8ab')
  k.box(0, rise - 0.02, -d / 2, w - 10.4, 0.161, 0.433, 'metal:#609888')
  for (let i = 0; i < 6; i++) {
    const x = ((i - 2.5) * (w - 12)) / 5
    k.box(x, rise - 0.011, -d / 2, 0.385, 0.358, 0.495, copper)
  }
}

// Both outlines are traced clockwise on the map. Wrap the horizontal bands
// around the sub-1.7 m returns which do not get their own elevation call.
export function copperRoof(k: Kit, { points }: Feature, h: number, left: Vec2, right: Vec2, depth: number) {
  const edge = ([ax, az]: Vec2, [bx, bz]: Vec2, y: number, draw: (width: number) => void) =>
    k.at((ax + bx) / 2, y, (az + bz) / 2, Math.atan2(az - bz, bx - ax), () =>
      draw(Math.hypot(bx - ax, bz - az))
    )
  edge(left, right, h, (w) => copperHip(k, w, depth, 14.2 - h))
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length]
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.7) edge(b, a, 0, (w) => thirdRange(k, { w, h }, 'step'))
  })
}
