import type { Kit } from '../kit'
import { sheet, type Point } from './botolphMasonry'
import { courtFront, courtPitch, courtRadius, courtSpring, courtLintel } from './haddonCourt'
import type { BuildingDetail } from './types'

// Downing Street, looking south across n311289669. See the site record for
// the 2015 closed gates and the 2021 view of the library and clock above.
const brick = 'stock:#c69e90'
const stone = 'portland:#d8c09e'
const worn = 'portland:#ac947c'
const shade = 'stone:#786b5e'
const iron = 'metal:#28282b'
const lead = 'metal:#515450'
const bays = [-3.04, 0.47, 3.98]
const spring = 2.02
const radius = 1.45
const depth = 7.98
const centre = bays[1]

// Continuous reveals and mouldings. The short radial joints belong to the
// outer stone ring, leaving the inside of the arch smooth.
function arch(k: Kit, x: number) {
  // The court mouths flare out behind the narrower iron gates. Keep the
  // old street section and its keystones at z = 0.
  const rearX = centre + ((x - centre) * courtPitch) / 3.51
  function point(i: number, r: number, z: number): Point {
    const a = (i * Math.PI) / 26
    if (z === -depth) return [rearX + courtRadius * Math.cos(a), courtSpring + courtRadius * Math.sin(a), z]
    return [x + r * Math.cos(a), spring + r * Math.sin(a), z]
  }
  for (let i = 0; i < 26; i++) {
    const a = point(i, radius, 0)
    const b = point(i + 1, radius, 0)
    const c = point(i, radius, -depth)
    const d = point(i + 1, radius, -depth)
    const soffit = 'honedStone:#746150'
    sheet(k, a, b, d, c, soffit, 0.65, 0.87)
    sheet(k, b, a, [a[0], 3.94, 0], [b[0], 3.94, 0], worn)
    sheet(k, c, d, [d[0], courtLintel, -depth], [c[0], courtLintel, -depth], worn)
    for (const r of [radius, radius + 0.22]) k.rod(...point(i, r, 0), ...point(i + 1, r, 0), 0.052, stone, 6)
    k.tri(a, b, point(i, radius + 0.22, 0.025), stone)
    k.tri(b, point(i + 1, radius + 0.22, 0.025), point(i, radius + 0.22, 0.025), stone)
    if (i % 2 === 1) k.rod(...point(i, radius, 0.031), ...point(i, radius + 0.22, 0.031), 0.009, shade, 4)
  }
  // The two visible ribs follow the changing vault section.
  for (const t of [0.38, 0.74]) {
    const u = x + t * (rearX - x),
      y = spring + t * (courtSpring - spring),
      r = radius + t * (courtRadius - radius)
    const rib = (i: number): Point => [
      u + r * Math.cos((i * Math.PI) / 13),
      y + r * Math.sin((i * Math.PI) / 13),
      -t * depth,
    ]
    for (let i = 0; i < 13; i++) k.rod(...rib(i), ...rib(i + 1), 0.059, shade, 5)
  }
  k.box(x, 3.59, 0.057, 0.216, 0.297, 0.16, stone)
  for (const side of [-1, 1]) {
    const u = x + side * 1.21
    k.box(u, 3.555, 0.041, 0.334, 0.334, 0.086, shade, 0, 0, Math.PI / 4)
    for (const a of [-Math.PI / 4, Math.PI / 4]) k.box(u, 3.555, 0.097, 0.085, 0.351, 0.069, worn, 0, 0, a)
    k.cyl(u, 3.555, 0.124, 0.072, 0.072, 0.102, stone, 8, Math.PI / 2)
  }
}

function gate(k: Kit, x: number) {
  for (const side of [-1, 1]) {
    const mid = x + side * 0.715
    for (const y of [0.12, 0.92, 1.02, 1.94]) k.box(mid, y, 0, 1.43, 0.038, 0.061, iron)
    for (let j = 0; j <= 12; j++) {
      const u = x + side * (0.026 + j * 0.115)
      const top = 2.31 - 0.23 * Math.sin((j * Math.PI) / 12)
      k.box(u, top / 2, 0, j % 6 ? 0.021 : 0.049, top, 0.041, iron)
      if (j % 2 === 0) k.cyl(u, top + 0.066, 0, 0, 0.045, 0.134, lead, 5)
      if (j) {
        const prev = 2.31 - 0.23 * Math.sin(((j - 1) * Math.PI) / 12)
        k.rod(u, top, 0, u - side * 0.115, prev, 0, 0.025, iron, 6)
        if (j % 2 === 0) {
          k.rod(u, top, 0, u - side * 0.115, 1.94, 0, 0.014, iron, 5)
          k.rod(u, 1.94, 0, u - side * 0.115, top, 0, 0.014, iron, 5)
        }
      }
    }
  }
}

function pier(k: Kit, x: number) {
  const rearX = centre + ((x - centre) * courtPitch) / 3.51
  for (const s of [-1, 1]) {
    const a = x + s * 0.305,
      b = rearX + s * (courtPitch / 2 - courtRadius)
    const front: Point = [a, 0, 0],
      back: Point = [b, 0, -depth]
    const high: Point = [a, 3.94, 0],
      end: Point = [b, courtLintel, -depth]
    if (s < 0) sheet(k, front, high, end, back, 'honedStone:#766455')
    else sheet(k, back, end, high, front, 'honedStone:#766455')
  }
  for (let j = 0; j < 10; j++) k.box(x, 0.195 + j * 0.39, 0, 0.608, 0.383, 0.27, j < 2 ? worn : stone)
  for (const y of [0.19, 0.67, spring]) k.box(x, y, 0, 0.747, y < 0.3 ? 0.38 : 0.11, 0.48, worn)
  k.cyl(x, 2.23, 0.176, 0.103, 0.146, 2.89, stone)
  for (const y of [0.79, 3.62, 3.72]) k.cyl(x, y, 0.176, 0.194, 0.172, 0.108, worn)
  k.box(x, 3.864, 0.176, 0.448, 0.156, 0.478, stone)
}

function libraryBay(k: Kit, x: number, h: number) {
  const sill = 4.85
  const height = h - 1.97 - sill
  const mid = sill + height / 2
  // The two outside lights turn back to the wall on the canted bays.
  for (const i of [-2, -1, 0, 1]) {
    const side = i === -2 ? -1 : i === 1 ? 1 : 0
    k.at(x + (i + 0.5) * 0.551, 0, side ? 0.207 : 0.35, side * 0.49, () => {
      const w = side ? 0.63 : 0.555
      k.box(0, mid, -0.05, w, height, 0.105, 'glass:#455363')
      k.box(0, mid, 0.018, 0.022, height, 0.03, iron)
      for (let j = 1; j < 21; j++) if (j % 7) k.box(0, sill + (j * height) / 21, 0.014, w, 0.021, 0.027, iron)
      for (let i = 0; i <= 3; i++) k.box(0, sill + (i * height) / 3, 0.051, w + 0.06, 0.113, 0.216, stone)
      for (const u of [-w / 2, w / 2]) k.box(u, mid, 0.05, 0.091, height + 0.05, 0.17, stone)
      k.box(0, sill + height + 0.16, 0.032, w + 0.07, 0.184, 0.221, worn)
    })
  }
}

function dormer(k: Kit, x: number, h: number) {
  const frame = '#e2dbcd'
  k.at(x, h + 1.58, -0.84, 0, () => {
    k.box(0, 0, -0.77, 1.33, 1.47, 1.5, lead)
    k.box(0, 0, 0, 1.28, 1.36, 0.064, 'glass:#687381')
    for (const u of [-0.63, 0, 0.63]) k.box(u, 0, 0.074, 0.084, 1.44, 0.127, frame)
    for (const y of [-0.69, 0, 0.69]) k.box(0, y, 0.082, 1.38, 0.071, 0.144, frame)
    k.tri([-0.75, 0.727, 0], [0.75, 0.727, 0], [0, 1.15, 0], frame)
    for (const side of [-1, 1]) k.box(side * 0.39, 0.938, -0.65, 0.928, 0.088, 1.669, lead, 0, 0, -side * 0.493)
  })
}

export default {
  id: 'w131636315',
  name: 'Downing Site',
  aliases: ['Downing Site entrance', 'Downing Site arch', 'University of Cambridge Downing Site'],
  view: [262.5, 105.33, 266.76, 115.74, 5.98],
  wall: brick,
  roofRise: 0,
  // Restrict automatic walls to the west return. The library bridges three
  // gated arches. This shell affects rendering only, preserving collisions.
  shell(b) {
    return { ...b, points: [b.points[0], [261.09, 118.18], [264.18, 125.44], b.points[8], b.points[9]] }
  },
  facade() {
    return true
  },
  extra(k, _, h) {
    k.at(266.76, 0, 115.74, Math.PI + Math.atan2(4.54, 10.57), () => {
      k.box(0.69, (h + courtLintel) / 2, -3.99, 11.49, h - courtLintel, depth, brick)
      k.box(0.69, (courtLintel + 3.93) / 2, -0.25, 11.49, courtLintel - 3.93, 0.5, brick)
      k.box(0.69, 0.021, -3.99, 11.49, 0.08, depth, 'flags:#978d80')
      k.box(6.21, 1.97, -0.25, 0.426, 3.94, 0.5, worn)
      for (const x of [-4.795, -1.285, 2.225, 5.735]) pier(k, x)
      for (const x of bays) {
        arch(k, x)
        gate(k, x)
        libraryBay(k, x, h)
      }
      k.at(centre, 0, -depth, Math.PI, () => courtFront(k, h))
      for (const y of [3.965, 4.319, h - 1.55, h - 0.24]) k.box(0.69, y, 0, 11.53, 0.124, 0.426, stone)
      k.box(0.69, 4.142, 0, 11.53, 0.231, 0.311, worn)
      k.box(0.69, 4.434, 0, 11.53, 0.076, 0.51, lead)
      for (const y of [7.61, 10.37]) k.box(0.69, y, 0, 11.51, 0.148, 0.072, stone)
      k.box(0.69, h - 1.152, 0, 11.53, 0.612, 0.239, worn)
      k.box(0.69, h - 0.757, 0, 11.53, 0.134, 0.516, stone)
      k.box(0.69, h - 0.1, 0, 11.53, 0.098, 0.526, lead)
      // Cartouche above the middle arch, with a traffic sign on its left jamb.
      k.box(centre, 4.207, 0.32, 0.643, 0.69, 0.217, shade)
      k.box(centre, 4.142, 0.44, 0.398, 0.398, 0.083, worn, 0, 0, Math.PI / 4)
      k.box(centre, 4.239, 0.465, 0.477, 0.101, 0.094, stone)
      k.box(centre, 4.204, 0.466, 0.101, 0.471, 0.1, stone)
      for (const side of [-1, 1])
        for (const y of [4.049, 4.351, 4.513]) k.ball(centre + side * 0.31, y, 0.39, 0.103, 0.136, 0.099, worn)
      k.cyl(-1.285, 1.762, 0.341, 0.288, 0.288, 0.058, '#e4decf', 28, Math.PI / 2)
      k.cyl(-1.285, 1.762, 0.377, 0.262, 0.262, 0.024, '#b43328', 28, Math.PI / 2)
      k.box(-1.285, 1.762, 0.394, 0.397, 0.088, 0.016, '#fbf8eb')
      k.box(0.69, h + 1.974, -1.99, 11.61, 0.157, 5.772, 'slate:#dc9b83', Math.PI / 4)
      for (const x of [-5.046, 6.426]) k.tri([x, h, 0], [x, h, -depth], [x, h + 3.98, -3.99], brick)
      for (const x of [bays[0], bays[2]]) dormer(k, x, h)
    })
  },
} satisfies BuildingDetail
