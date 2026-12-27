import type { Kit } from '../kit'
import { casing, casingDepth } from './swannsMetalwork'

type Point = [number, number, number]
const frame = 'metal:#364047'
const black = 'enamel:#1e2429'

// Display stock only. Each car is wholly behind the glass, on the tiled floor.
// The roof, screen rake and nose differ between the hatchbacks and the coupé.
function car(k: Kit, colour: string, coupe: boolean) {
  const roof = coupe ? 1.27 : 1.512,
    belt = coupe ? 0.771 : 0.873
  const rear = coupe ? -0.86 : -1.46
  const window = 'glass:#2f414e'
  k.box(0, 0.44, 0, 1.7, 0.386, 3.92, colour)
  k.box(0, (belt + 0.58) / 2, -0.13, 1.79, belt - 0.58, 3.59, colour)
  k.box(0, belt - 0.1, 1.539, 1.707, 0.14, 0.75, colour, 0.136)
  k.box(0, roof - 0.023, (rear + 0.42) / 2, 1.43, 0.071, 0.42 - rear, colour)
  for (const s of [-1, 1]) {
    const a: Point = [s * 0.863, belt, 1.28],
      b: Point = [s * 0.705, roof, 0.42]
    const c: Point = [s * 0.705, roof, rear],
      d: Point = [s * 0.863, belt, -1.72]
    const nose: Point = [-a[0], belt, a[2]],
      far: Point = [-c[0], roof, rear]
    if (s < 0) {
      k.tri(a, b, c, window)
      k.tri(a, c, d, window)
    } else {
      k.tri(a, c, b, window)
      k.tri(a, d, c, window)
    }
    if (s === 1) {
      k.tri(a, b, nose, window)
      k.tri(nose, b, [-b[0], roof, b[2]], window)
      k.tri(c, d, far, window)
      k.tri(d, [-d[0], belt, d[2]], far, window)
    }
    k.rod(...a, ...b, 0.036, colour, 5)
    k.rod(...c, ...d, 0.041, colour, 5)
    k.box(s * 0.589, 0.634, 1.91, 0.442, 0.129, 0.144, '#e6edeb', 0, 0, s * 0.15)
    k.box(s * 0.971, belt + 0.059, 0.77, 0.166, 0.12, 0.223, colour)
    for (const z of [-1.228, 1.19]) {
      k.cyl(s * 0.822, 0.32, z, 0.32, 0.32, 0.23, '#222426', 10, 0, 0, Math.PI / 2)
      k.cyl(s * 0.943, 0.32, z, 0.202, 0.202, 0.03, 'metal:#a2a6a7', 8, 0, 0, Math.PI / 2)
    }
  }
  k.box(0, 0.417, 1.961, 1.214, 0.263, 0.058, black)
  k.box(0, 0.49, 2, 0.504, 0.113, 0.037, '#e4e6da')
}

type Bay = {
  left: number
  right: number
  floor: number
  head: number
  bays: number
  door?: number
  cars: [x: number, angle: number, colour: string][]
  coupe?: boolean
}

export function showroom(k: Kit, w: number, foot: number, eaves: number, wall: string, bay: Bay) {
  const { left, right, floor, head, bays, door, cars, coupe } = bay
  const pitch = (right - left) / bays
  const centre = (right + left) / 2
  const span = right - left
  const y = (floor + head) / 2,
    h = head - floor,
    depth = 5.17

  // Wrap the opening with the same panels as the rest of the elevation.
  casing(k, 0, foot, floor, w + 0.024, wall)
  casing(k, 0, head, eaves, w + 0.024, wall)
  casing(k, (left - w / 2) / 2, floor, head, left + w / 2 + 0.024, wall)
  casing(k, (right + w / 2) / 2, floor, head, w / 2 - right + 0.024, wall)
  k.box(centre, y, -depth, span + 0.06, h + 0.09, 0.123, '#b5b6ae')
  // Stop the floor and ceiling at the inside face of the sill and head.
  const inside = depth - casingDepth
  const mid = -(depth + casingDepth) / 2
  k.box(centre, floor - 0.047, mid, span, 0.094, inside, 'flags:#c3c4be')
  k.box(centre, head + 0.019, mid, span, 0.052, inside, '#e2e3de')
  for (const end of [left, right]) k.box(end, y, -depth / 2, 0.086, h, depth, '#bbbdb8')
  k.box(centre, floor + 0.53, -depth + 0.11, span - 0.1, 0.92, 0.135, '#727e83')
  for (const [x, angle, colour] of cars) {
    k.at(x, floor, -2.57, angle, () => car(k, colour, !!coupe))
    k.box(x, head - 0.054, -2.3, 2.381, 0.084, 0.35, 'light:#fffeed')
  }

  k.box(centre, y, -0.014, span, h, 0.016, 'plateGlass:#91b0bc')
  for (let i = 0; i <= bays; i++) k.box(left + i * pitch, y, 0.016, 0.086, h, 0.174, frame)
  for (const height of [floor + 0.061, floor + 2.371, head - 0.043])
    k.box(centre, height, 0.031, span, 0.091, 0.164, frame)
  if (door === undefined) return
  const entrance = left + (door + 0.5) * pitch
  k.box(entrance, floor + 1.19, 0.054, 0.068, 2.37, 0.162, frame)
  k.box(entrance, floor + 1.01, 0.068, pitch, 0.069, 0.076, '#e5e4df')
  for (const s of [-1, 1]) k.box(entrance + s * 0.166, floor + 1.16, 0.148, 0.05, 0.683, 0.083, 'metal:#d7d9cd')
  k.box(entrance, floor, 0.072, pitch + 0.23, 0.159, 0.26, 'stone:#aaa9a3')
  k.box(entrance, floor + 2.55, 0.378, pitch + 0.39, 0.103, 0.895, frame)
  k.box(entrance, floor + 0.012, -2.065, 1.43, 0.027, 2.16, black)
}
