import { terrainHeight } from '@camwalk/shared'
import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { rigid, type Kit } from './kit'
import { foliage, leafCard } from './plants'

// John Sutton, 31 January 2022, https://www.geograph.org.uk/photo/7084412
// Estimate the slatted litter bins and the angled seat from the two mapped
// trunks. Keep the spur w1364617650 open and n9472162951 in its own place.
const bins: Vec2[] = [
  ...Array.from({ length: 6 }, (_, i): Vec2 => [-135.72 + 0.702 * i, 297.94 - 0.038 * i]),
  [-131.59, 299.96],
  [-126.38, 305.01],
  [-125.69, 305.24],
  [-122.9, 310.65],
  [-122.29, 311.08],
]
const seat: Vec2 = [-127.96, 303.54]
const angle = 2.18
const binHeight = (i: number) => (i < 6 ? 0.69 : i < 9 ? 0.78 : 0.86)
const east: Vec2 = [-131.77, 312.66] // n13351669264
const west: Vec2 = [-140.33, 299.93] // n13351669263
export const laundressFurniture = [
  // Broader than the usual tree bases. Retain the planner's 0.92 m margin.
  { pos: east, r: 0.47, h: 2.4, routePad: 0.45 },
  { pos: west, r: 0.5, h: 2.4, routePad: 0.42 },
  ...bins.map((pos, i) => ({ pos, r: 0.32, h: binHeight(i) })),
  ...[-0.61, -0.305, 0, 0.305, 0.61].map((u) => ({
    pos: [seat[0] + u * Math.cos(angle), seat[1] - u * Math.sin(angle)] as Vec2,
    r: 0.278,
    h: 0.91,
  })),
]

type Point = [number, number, number]
const battens = ['#ba8c54', '#d3a469', '#d6b477', '#be935d', '#c9a36c']
function basket(k: Kit, index: number) {
  const h = binHeight(index)
  const lip = 'metal:#3c3932'
  const liner = 'metal:#191a19'
  // The bins nearest the quay sit lower. Recess the liner under the folded
  // lip so the opening is visible when walking by, even from the bridge.
  k.cyl(0, h / 2 - 0.14, 0, 0.288, 0.288, h, liner, 16)
  const rim = (a: number, y: number, r: number): Point => [r * Math.sin(a), y, r * Math.cos(a)]
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    k.box(
      0.294 * Math.sin(a),
      h / 2 - 0.085,
      0.294 * Math.cos(a),
      0.1,
      h + 0.096,
      0.031,
      battens[(i + index) % 5],
      0,
      a
    )
    const b = a - Math.PI / 16
    const c = a + Math.PI / 16
    const p = rim(b, h, 0.319),
      q = rim(c, h, 0.319)
    const u = rim(b, h, 0.235),
      v = rim(c, h, 0.235)
    k.tri(p, q, v, lip)
    k.tri(p, v, u, lip)
    k.tri(p, rim(b, h - 0.044, 0.319), q, lip)
    k.tri(q, rim(b, h - 0.044, 0.319), rim(c, h - 0.044, 0.319), lip)
    k.tri(u, v, rim(c, h - 0.14, 0.235), liner)
    k.tri(u, rim(c, h - 0.14, 0.235), rim(b, h - 0.14, 0.235), liner)
  }
}

// Sweep the same willow bark as the grove around each irregular fork.
// Rings lean with the limb. Distance along its axis keeps the grain upright
// on the trunk and carries it out horizontally along roots and side arms.
type Section = [x: number, height: number, z: number, radius: number]
function bough(k: Kit, path: Section[], sides = 8) {
  const start = path[0],
    end = path[path.length - 1]
  const yaw = Math.atan2(end[2] - start[2], end[0] - start[0])
  const x = Math.cos(yaw),
    z = Math.sin(yaw)
  const loops = Math.max(1, Math.round(start[3] * 4.5))
  const bark = sides > 10 ? 'bark:#695945' : 'bark:#5d503e'
  let length = 0
  const rings = path.map(([u, y, v, radius], j) => {
    const a = path[j - 1] ?? start,
      b = path[j + 1] ?? end
    const tilt = Math.atan2((b[0] - a[0]) * x + (b[2] - a[2]) * z, b[1] - a[1])
    length += Math.hypot(u - a[0], y - a[1], v - a[2])
    const ring = Array.from({ length: sides }, (_, i) => {
      const angle = (2 * Math.PI * i) / sides + length * 0.074
      const fold = i % 3 === 0
      const r = radius * (1 + 0.062 * Math.sin(3 * angle + length) - (fold ? 0.088 : 0))
      const l = r * Math.cos(angle),
        h = r * Math.sin(angle)
      const along = -h * Math.cos(tilt)
      const p: Point = [u - z * l + x * along, y + h * Math.sin(tilt), v + x * l + z * along]
      return { p, light: (fold ? 0.73 : 1) * (y < 0.09 ? 0.58 : 1) }
    })
    return { ring, v: length / 1.15 }
  })
  for (let j = 1; j < rings.length; j++) {
    const low = rings[j - 1],
      high = rings[j]
    for (let i = 0; i < sides; i++) {
      const n = (i + 1) % sides,
        u = (loops * i) / sides,
        w = (loops * (i + 1)) / sides
      const a = low.ring[i],
        b = high.ring[i],
        c = high.ring[n],
        d = low.ring[n]
      k.tri(
        a.p,
        b.p,
        c.p,
        bark,
        [
          [u, low.v],
          [u, high.v],
          [w, high.v],
        ],
        [a.light, b.light, c.light]
      )
      k.tri(
        a.p,
        c.p,
        d.p,
        bark,
        [
          [u, low.v],
          [w, high.v],
          [w, low.v],
        ],
        [a.light, c.light, d.light]
      )
    }
  }
}

function roots(k: Kit, rotation: number) {
  for (let i = 0; i < 5; i++) {
    const a = rotation + i * 2.4
    const x = Math.cos(a),
      z = Math.sin(a)
    const extent = 0.97 + (i % 3) * 0.106
    bough(
      k,
      [
        [0.29 * x, 0.58, 0.29 * z, 0.153],
        [0.43 * x, 0.23, 0.43 * z, 0.139],
        [0.66 * x, 0.032, 0.66 * z, 0.109],
        [extent * x, -0.16, extent * z, 0.042],
      ],
      6
    )
  }
}

// Keep the generated central leaders and all their summer sprays. Fit the
// low forks to the winter silhouette under the TL4055 first-return crowns.
function riversideForks(k: Kit) {
  k.at(east[0], 0, east[1], 0, () =>
    rigid(k, terrainHeight(...east), () => {
      roots(k, 0.18)
      bough(
        k,
        [
          [0, -0.19, 0, 0.605],
          [0.015, 0.21, -0.01, 0.475],
          [0.055, 1.13, 0, 0.427],
          [-0.03, 1.63, 0.04, 0.462],
          [-0.56, 2.19, 0.17, 0.323],
          [-0.88, 2.86, 0.35, 0.264],
          [-1.12, 4.32, 0.51, 0.198],
          [-1.19, 5.68, 0.51, 0.166],
          [-1.76, 7.73, 2.25, 0.087],
          [-2.81, 9.38, 3.71, 0.018],
        ],
        15
      )
      bough(
        k,
        [
          [0.06, 1.42, 0, 0.334],
          [0.34, 2.12, -0.095, 0.313],
          [0.59, 2.96, -0.22, 0.272],
          [0.98, 3.97, -0.51, 0.191],
          [1.7, 5.64, -0.61, 0.155],
          [3.1, 7.07, -0.79, 0.089],
          [3.44, 10.52, -0.09, 0.023],
        ],
        10
      )
      // Split the long east arm under the measured crown. On the opposite
      // side the low branch of the generated tree bends at (-3.33, 4.31,
      // 0.09). Grow the side shoots from that limb, above the parapet.
      const twigs: Section[][] = [
        [
          [4.77, 7.01, -1.51, 0.043],
          [5.43, 7.56, -1.83, 0.031],
          [6.17, 8.61, -1.72, 0.011],
        ],
        [
          [3.1, 7.07, -0.79, 0.054],
          [3.83, 7.41, -1.01, 0.033],
          [4.01, 7.8, -1.28, 0.01],
        ],
        [
          [-2.31, 4.11, 0.06, 0.058],
          [-2.84, 4.71, -0.14, 0.036],
          [-3.45, 5.23, -0.2, 0.012],
        ],
        [
          [-3.33, 4.31, 0.09, 0.041],
          [-3.49, 4.56, 0.29, 0.032],
          [-3.98, 4.77, 0.58, 0.01],
        ],
      ]
      const arm: Section[] = [
        [0.48, 2.76, -0.21, 0.204],
        [1.51, 3.1, -0.39, 0.177],
        [2.28, 3.86, -0.53, 0.146],
        [3.55, 4.91, -0.95, 0.117],
        [4.62, 6.32, -1.39, 0.074],
        [4.77, 7.01, -1.51, 0.062],
        [4.52, 7.98, -1.36, 0.044],
        [4.13, 8.67, -1.24, 0.028],
        [3.91, 9.38, -1.14, 0.012],
      ]
      const random = rng(13351669264)
      const { tints, light = 1 } = foliage('#78935b')
      for (const twig of [arm, ...twigs]) {
        bough(k, twig, twig === arm ? 8 : 6)
        // Set each spray directly on the last length of its own twig.
        const [x, y, z] = twig[twig.length - 2]
        const [u, h, v] = twig[twig.length - 1]
        for (let i = 0; i < 12; i++) {
          const t = i / 11
          const a = 2.4 * i + random(0.45)
          const dx = Math.cos(a),
            dz = Math.sin(a)
          const reach = 0.36 + random(0.56),
            lift = 0.27 + random(0.72)
          leafCard(
            k,
            (s, r) => [
              x + (u - x) * t + reach * (r * dx - s * 0.24 * dz),
              y + (h - y) * t + lift * r,
              z + (v - z) * t + reach * (r * dz + s * 0.24 * dx),
            ],
            tints[i % tints.length],
            [0.64 * light, light]
          )
        }
      }
      bough(k, [
        [-1.13, 5.38, 0.48, 0.131],
        [-2.58, 7.33, 0.03, 0.114],
        [-3.07, 8.96, -0.41, 0.084],
        [-3.74, 11.86, -2.04, 0.021],
      ])
    })
  )
  k.at(west[0], 0, west[1], 0, () =>
    rigid(k, terrainHeight(...west), () => {
      roots(k, 1.62)
      bough(
        k,
        [
          [0, -0.19, 0, 0.647],
          [-0.03, 0.34, 0.03, 0.496],
          [0.084, 1.02, 0.014, 0.461],
          [0.22, 1.87, -0.074, 0.485],
          [0.62, 2.6, -0.27, 0.353],
          [1.11, 3.96, -0.56, 0.261],
          [1.26, 5.46, -0.81, 0.197],
          [1.52, 7.11, -0.2, 0.106],
          [1.77, 8.99, 0.68, 0.026],
        ],
        15
      )
      bough(
        k,
        [
          [0.14, 1.72, 0, 0.307],
          [-0.38, 2.71, 0.13, 0.308],
          [-1.29, 3.62, 0.26, 0.236],
          [-1.86, 5.29, 0.17, 0.2],
          [-2.44, 6.51, 0.15, 0.137],
          [-3.7, 8, 0.34, 0.025],
        ],
        10
      )
      bough(k, [
        [0.14, 2.14, 0.02, 0.225],
        [-0.12, 3.27, 0.45, 0.186],
        [0.09, 5.93, 1.3, 0.117],
        [0.96, 7.25, 2.27, 0.031],
      ])
    })
  )
}

export function laundressGreen(k: Kit, paintSeat: () => void) {
  riversideForks(k)
  bins.forEach(([x, z], i) => k.at(x, 0, z, 0, () => rigid(k, terrainHeight(x, z), () => basket(k, i))))
  k.at(seat[0], 0, seat[1], angle, () => {
    rigid(k, terrainHeight(...seat), () => {
      for (const s of [-1, 1]) k.box(s * 0.674, -0.08, 0, 0.149, 0.19, 0.495, 'metal:#343739')
      paintSeat()
    })
  })

  // Longer grass on the Mill Pond side. Leave only a much shorter fringe
  // by the roots and the bin bases where the mower cannot quite reach.
  const random = rng(640051892)
  function tuft(x: number, z: number, tall: boolean) {
    for (let i = 0; i < (tall ? 32 : 14); i++) {
      const a = x + (random() - 0.5) * (tall ? 0.83 : 0.38)
      const b = z + (random() - 0.5) * (tall ? 0.42 : 0.22)
      const h = tall ? 0.14 + random(0.28) : 0.035 + random(0.087)
      const tilt = random(2 * Math.PI)
      const dx = 0.019 * Math.cos(tilt),
        dz = 0.019 * Math.sin(tilt)
      k.tri(
        [a - dx, -0.095, b - dz],
        [a + dx, -0.095, b + dz],
        [a + h * (random() - 0.5), h, b + h * (random() - 0.5)],
        tall && i % 4 === 0 ? '#9a924f' : i % 3 === 0 ? '#677e3c' : '#82934d'
      )
    }
  }
  tuft(-146.4, 300.43, true)
  tuft(-145.98, 300.96, true)
  tuft(-142.18, 313.62, true)
  tuft(-141.54, 313.79, true)
  for (const [x, z] of [east, west]) {
    for (const a of [0.45, 1.24, 2.73, 4.39]) tuft(x + 0.66 * Math.cos(a), z + 0.66 * Math.sin(a), false)
  }
  for (const [x, z] of bins.slice(-4)) tuft(x, z + 0.35, false)
}
