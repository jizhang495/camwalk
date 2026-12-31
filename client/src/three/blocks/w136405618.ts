import type { Kit } from '../kit'
import {
  archLine,
  archRing,
  archTop,
  block,
  intersecting,
  plate,
  reveal,
  ribbon,
  weathering,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat, flat, sheet } from '../regional/homeFinish'
import { along, cover, strip } from '../regional/wallFrame'
import { sheet as piece, stroke } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Dykes Bower's Good Shepherd. X along the liturgical west front from
// the hall to the porch, -Z towards the altar. The lower, square-ended
// chapels and earlier chancel break the long aisle roofs at the east end.
// https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2020-ccsi-reachely-casestudy-good-shepherd-chesterton.pdf
const mid = 7.53,
  width = 2 * mid,
  aisle = 3.13
const end = 23.24,
  chancel = 28.45,
  length = 32.81
const spring = 8.238,
  ridge = 11.41
const brick = 'brick:#c8947c:#baa78f:0.98'
const burnt = 'brick:#a16c58:#9f876c:0.97'
const dark = 'brick:#724538:#706659:0.91'
const clay = coat('rolledClay:#743826')
const black = 'enamel:#2c2a2a'
const glass = 'leaded:#3d5260'
const limestone = 'portland:#edd9b6'
const oak = '#855236'
const sides = [-1, 1]
const pipes = [3.97, 10.133, 16.302, 22.481]
const rectangle = (x: number, w: number, y: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, h],
  [x, h],
]

// Point the bricks radially across the arch, continuing the courses
// round each of the three receding orders of the porch.
function archBand(k: Kit, a: Arch, extra: number, width: number, z: number, material: string) {
  const n = Math.ceil(a.w * 5)
  const inner = archLine(a, extra, n),
    outer = archLine(a, extra + width, n)
  let v = 0
  for (let i = 1; i < inner.length; i++) {
    const p = inner[i - 1],
      q = inner[i],
      r = outer[i],
      s = outer[i - 1]
    const u = v + Math.hypot(r[0] - s[0], r[1] - s[1])
    k.tri([...p, z], [...r, z], [...q, z], material, [
      [0, v],
      [width, u],
      [0, u],
    ])
    k.tri([...p, z], [...s, z], [...r, z], material, [
      [0, v],
      [width, v],
      [width, u],
    ])
    v = u
  }
}

const entry: Arch = { x: 13.51, w: 1.557, sill: 0.186, spring: 2.173, apex: 3.106 }
function porch(k: Kit) {
  const { x, sill } = entry
  for (const i of [2, 1, 0]) {
    const extra = 0.111 * i,
      z = -0.128 * (2 - i)
    const hole = archRing(entry, extra, 0)
    reveal(k, hole, hole, z, 0.128, i === 2 ? burnt : dark)
    archBand(k, entry, extra, i === 2 ? 0.215 : 0.112, z + 0.004, i === 1 ? dark : burnt)
    for (const s of sides) {
      const jamb = x + s * (entry.w / 2 + extra)
      if (i < 2)
        sheet(k, jamb - 0.112 * (s < 0 ? 1 : 0), jamb + 0.112 * (s > 0 ? 1 : 0), sill, entry.spring, z, dark)
    }
  }
  plate(k, archRing(entry), [], -0.384, '#513421')
  for (let i = 0; i < 10; i++) {
    const x0 = x + (i - 5) * 0.148 + 0.004,
      x1 = x0 + 0.14
    const y0 = archTop(entry, x0) - 0.059,
      y1 = archTop(entry, x1) - 0.059
    piece(
      k,
      [x0, sill, -0.377],
      [x1, sill, -0.377],
      [x1, y1, -0.377],
      [x0, y0, -0.377],
      ['#693e24', '#774a2b', '#845234'][i % 3],
      0.39,
      1
    )
  }
  sheet(k, x - 0.013, x + 0.013, sill, 2.956, -0.371, '#241a17')
  for (const s of sides) {
    const u = x + s * 0.142
    sheet(k, u - 0.088, u + 0.088, 0.99, 1.184, -0.362, black)
    const handle: Pt[] = Array.from({ length: 11 }, (_, i) => [
      u + 0.061 * Math.cos((i * Math.PI) / 5),
      1.072 + 0.063 * Math.sin((i * Math.PI) / 5),
    ])
    ribbon(k, handle, 0.017, -0.349, -0.337, 'metal:#766656')
    k.box(u, 1.134, -0.345, 0.043, 0.041, 0.057, black)
    k.box(x + s * 1.146, 0.063, 0.007, 0.316, 0.428, 0.122, dark)
  }
  k.box(x, 0.019, -0.019, 1.982, 0.16, 0.91, 'honedStone:#9a8c77')
  k.box(x, 0.141, -0.095, 1.977, 0.09, 0.634, 'honedStone:#b5a387')
  k.box(x, 3.798, 0.082, 0.244, 0.307, 0.164, black)
  k.box(x, 3.779, 0.176, 0.197, 0.247, 0.042, '#f2e8d4')
}

// Narrow aisle lights are clear behind the bars. The larger leaded
// lancets sit higher than eye level and have a dark diamond pattern.
function lights(k: Kit, outline: Pt[], arches: Arch[], clear = false) {
  const holes = arches.map((a) => archRing(a, 0, 0, clear ? 2 : 3))
  plate(k, outline, holes, 0, brick)
  arches.forEach((a, i) => {
    const ring = holes[i],
      depth = clear ? 0.131 : 0.183
    reveal(k, ring, ring, 0, depth, burnt)
    plate(k, ring, [], -depth, clear ? 'plateGlass:#475860' : glass)
    const l = a.x - a.w / 2,
      r = a.x + a.w / 2
    for (let y = a.sill + 0.422; y < a.spring + 0.01; y += 0.435)
      sheet(k, l, r, y, y + 0.029, -depth + 0.009, black)
    if (clear) {
      const rise = 0.54
      for (let y = a.sill - rise / 2; y < a.spring; y += rise / 2) {
        const lo = Math.max(0, (a.sill - y) / rise)
        const hi = Math.min(1, (a.spring - y) / rise)
        for (const s of sides) {
          const x = (t: number) => a.x + s * (t - 0.5) * a.w
          stroke(k, x(lo), y + lo * rise, x(hi), y + hi * rise, -depth + 0.006, 0.007, black)
        }
      }
      sheet(k, a.x - 0.012, a.x + 0.012, a.sill, a.apex, -depth + 0.014, black)
      sheet(k, l, r, a.sill - 0.063, a.sill, 0.009, dark)
    } else archBand(k, a, 0, 0.124, 0.006, burnt)
  })
}
const low = (x: number): Arch => ({ x, w: 0.503, sill: 1.456, spring: 2.401, apex: 2.655 })
const pointed = (x: number): Arch => ({ x, w: 0.644, sill: 5.313, spring: 6.859, apex: 7.371 })
const west: Arch = { x: mid, w: 3.185, sill: 3.89, spring: 7.59, apex: 9.238 }
function front(k: Kit) {
  const flank: Arch[] = sides.map((s) => ({
    x: mid + s * 2.72,
    w: 0.693,
    sill: 3.426,
    spring: 6.81,
    apex: 7.374,
  }))
  const sideWindows = [low(1.23), low(1.88)]
  const left: Pt[] = [
    [0, -0.37],
    [aisle, -0.37],
    [aisle, 5.17],
    [0, 3.363],
  ]
  lights(k, left, sideWindows, true)
  plate(
    k,
    left.map(([x, y]) => [width - x, y]),
    [archRing(entry, 0.222, 0)],
    0,
    brick
  )
  porch(k)
  for (const s of sides) {
    const x = mid + s * 4.4
    strip(k, [x, 5.142, 0.048], [mid + s * mid, 3.428, 0.048], 0.19, 0.127, burnt)
    strip(k, [x, spring + 0.036, 0.031], [mid, ridge - 0.041, 0.031], 0.209, 0.137, burnt)
    block(k, x - s * 0.131, -0.31, spring - 0.008, 0.289, -0.044, 0.104, brick)
    block(k, x - s * 0.12, 6.31, 6.39, 0.354, -0.021, 0.137, dark)
  }
  const gable: Pt[] = [...rectangle(aisle, 8.8, -0.37, spring).slice(0, 3), [mid, ridge], [aisle, spring]]
  plate(k, gable, [archRing(west, 0.139), ...flank.map((a) => archRing(a))], 0, brick)
  for (const a of flank) {
    const hole = archRing(a)
    reveal(k, hole, hole, 0, 0.24, burnt)
    plate(k, hole, [], -0.24, glass)
    archBand(k, a, 0, 0.199, 0.005, burnt)
    for (let y = a.sill + 0.374; y < a.spring; y += 0.389)
      sheet(k, a.x - 0.34, a.x + 0.34, y, y + 0.029, -0.23, black)
    block(k, a.x, 3.133, 3.426, 0.695, -0.018, 0.029, 'honedStone:#c2ae90')
    for (const s of sides)
      sheet(
        k,
        a.x + 0.345 * s - (s < 0 ? 0.975 : 0),
        a.x + 0.345 * s + (s > 0 ? 0.975 : 0),
        6.31,
        6.389,
        0.014,
        dark
      )
  }
  // The middle bay stands proud of the front. Keep the glass behind
  // the two orders and return the moulded limestone reveals at the head.
  const projection = 0.318
  const bay: Pt[] = [
    [mid - 2.041, -0.37],
    [mid + 2.041, -0.37],
    [mid + 2.041, 9.54],
    [mid, 11.009],
    [mid - 2.041, 9.54],
  ]
  plate(k, bay, [archRing(west, 0.139)], projection, brick)
  reveal(k, bay, bay, projection, projection, brick)
  reveal(k, archRing(west, 0.139), archRing(west), projection, 0.183, burnt)
  archBand(k, west, 0.139, 0.287, projection + 0.006, burnt)
  intersecting(k, west, 3, 0.135, { stone: limestone, glass, mould: limestone }, 0.149)
  for (let y = 4.249; y < 8.749; y += 0.351) {
    const w = y < west.spring ? 1.535 : Math.sqrt(Math.max(0, 1.617 ** 2 - (y - west.spring) ** 2))
    sheet(k, mid - w, mid + w, y, y + 0.034, -0.008, black)
  }
  for (const s of [-1, 0, 1]) {
    const x = mid + s * 1.058
    sheet(k, x - 0.018, x + 0.018, west.sill, archTop(west, x) - 0.143, -0.004, black)
  }
  block(k, mid, 3.677, 3.79, 3.479, 0.16, 0.38, limestone)
  for (const [i, y] of [0.499, 2.719, 2.936, 3.148].entries()) {
    block(k, mid, y - 0.093, y, 4.176, 0.283, 0.417, i === 0 ? dark : burnt)
    weathering(k, mid, 4.176, y, 0.417, projection, 0.065, i === 0 ? dark : 'brick:#a18064')
  }
}

function finial(k: Kit) {
  k.at(mid, 13.662, -0.98, 0, () => {
    k.box(0, -1.203, 0, 0.058, 2.458, 0.056, black)
    const hoop: Pt[] = Array.from({ length: 17 }, (_, i) => [
      0.321 * Math.cos((i * Math.PI) / 8),
      0.321 * Math.sin((i * Math.PI) / 8),
    ])
    for (const yaw of [0, Math.PI / 2])
      k.at(0, 0, 0, yaw, () => {
        ribbon(k, hoop, 0.029, -0.014, 0.014, black)
        k.box(0, 0, 0, 1.146, 0.04, 0.038, black)
        for (const s of sides) k.box(s * 0.565, 0, 0, 0.044, 0.109, 0.05, 'metal:#b6833f')
      })
    k.box(0, 0.293, 0, 0.047, 0.602, 0.042, black)
    k.box(0, 0.588, 0, 0.129, 0.071, 0.083, 'metal:#b6833f')
  })
}

function flank(k: Kit, s: number) {
  const x = mid + s * mid,
    u = mid + s * 4.4,
    turn = (s * Math.PI) / 2
  const start = s > 0 ? 0 : -end
  const groups = [1.99, 5.507, 8.209, 11.69, 14.337, 17.87, 20.57]
  k.at(x, 0, 0, turn, () => {
    const triples = groups.flatMap((d) => [-0.616, 0, 0.616].map((a) => low(s * d + a)))
    lights(k, rectangle(start, end, -0.371, 3.515), triples, true)
    sheet(k, start, start + end, -0.28, 0.289, 0.005, dark)
    block(k, start + end / 2, 3.059, 3.156, end, -0.012, 0.064, burnt)
    k.box((s * end) / 2, 3.326, 0.162, end + 0.122, 0.131, 0.137, black)
    for (const d of pipes) k.box(s * d, 1.619, 0.064, 0.101, 3.411, 0.105, black)
    const first = s > 0 ? end : -length
    const chapelLights = [25.12, 27.942, 30.718].map((d) => ({
      x: s * d,
      w: 1.023,
      sill: 1.344,
      spring: 3.253,
      apex: 4.069,
    }))
    lights(k, rectangle(first, length - end, -0.371, 5.227), chapelLights)
    block(k, (s * (end + length)) / 2, 4.608, 4.716, length - end, -0.012, 0.057, burnt)
    k.box((s * (end + length)) / 2, 5.245, 0.017, length - end + 0.106, 0.135, 0.196, 'metal:#767370')
    k.box(s * (end + 0.72), 2.581, 0.108, 0.111, 5.112, 0.116, black)
  })
  k.at(u, 0, 0, turn, () => {
    const first = s > 0 ? 0 : -chancel
    const pairs = groups.flatMap((d) => sides.map((a) => pointed(s * d + a * 0.477)))
    lights(k, rectangle(first, chancel, 5.08, spring + 0.128), pairs)
    block(k, (s * end) / 2, 7.697, 7.814, end, -0.006, 0.073, burnt)
    block(k, (s * end) / 2, 7.884, 7.977, end, -0.008, 0.102, brick)
    k.box((s * chancel) / 2, 8.178, 0.177, chancel + 0.183, 0.164, 0.166, black)
    for (const d of pipes) k.box(s * d, 6.61, 0.081, 0.113, 3.081, 0.109, black)
    // The piers fall behind the downpipes, in the gaps between
    // the pairs. The first bay beside the porch is shorter.
    const arches = [2.017, 7.051, 13.217, 19.392].map((d, i) => ({
      x: s * d,
      w: i === 0 ? 2.877 : 5.218,
      sill: 0.027,
      spring: i === 0 ? 2.672 : 2.289,
      apex: i === 0 ? 4.172 : 4.944,
    }))
    const holes = arches.map((a) => archRing(a, 0, 0, 5))
    plate(k, rectangle(start, end, -0.37, 5.08), holes, 0, brick)
    for (const h of holes) reveal(k, h, h, 0, 0.406, burnt)
    plate(k, rectangle(start, end, -0.37, 5.08), holes, -0.406, brick)
    for (const d of pipes) k.box(s * d, 4.101, -0.393, 0.711, 8.39, 0.719, burnt)
  })
  cover(
    k,
    [
      [x, 3.331, 0],
      [x, 3.331, -end],
      [u, 5.019, -end],
      [u, 5.019, 0],
    ],
    flat('#71482e')
  )
  cover(
    k,
    [
      [u, 8.081, 0],
      [u, 8.081, -chancel],
      [mid, 11.185, -chancel],
      [mid, 11.185, 0],
    ],
    flat('#69432b')
  )
  for (const d of pipes) strip(k, [x, 3.239, -d], [u, 4.933, -d], 0.154, 0.141, '#543622')
  cover(
    k,
    [
      [x + s * 0.174, 3.411, 0.109],
      [x + s * 0.174, 3.411, -end],
      [u, 5.217, -end],
      [u, 5.217, 0.109],
    ],
    clay
  )
  cover(
    k,
    [
      [u + s * 0.196, 8.231, 0.099],
      [u + s * 0.196, 8.231, -chancel - 0.112],
      [mid, ridge, -chancel - 0.112],
      [mid, ridge, 0.099],
    ],
    clay
  )
  k.box(u + s * 0.066, 5.192, -end / 2, 0.162, 0.103, end + 0.146, 'metal:#8b8984')
  // Each square chapel rises above the end of the aisle.
  k.at(0, 0, -end, 0, () => {
    plate(
      k,
      [
        [x, -0.37],
        [u, -0.37],
        [u, 5.223],
        [x, 5.223],
      ],
      [],
      0,
      brick
    )
    k.box(x - (s * aisle) / 2, 5.245, 0, aisle, 0.135, 0.149, 'metal:#767370')
    k.box(u + (s * aisle) / 2, 5.129, -(length - end) / 2, aisle, 0.21, length - end, '#615958')
  })
}

function east(k: Kit) {
  // Five staggered lancets over the altar, seen through the arcades.
  const row = [-2, -1, 0, 1, 2].map((i) => {
    const spring = 8.35 - 0.733 * Math.abs(i)
    return { x: mid + i * 1.463, w: 1.028, sill: 4.261, spring, apex: spring + 0.717 }
  })
  k.at(width, 0, -chancel, Math.PI, () => {
    lights(
      k,
      [
        [aisle, -0.371],
        [width - aisle, -0.371],
        [width - aisle, spring],
        [mid, ridge],
        [aisle, spring],
      ],
      row
    )
  })
  k.at(width, 0, -length, Math.PI, () => {
    for (const s of sides) {
      const u = mid + s * (mid - aisle / 2)
      const pair: Arch[] = sides.map((a) => ({
        x: u + a * 0.656,
        w: 1.083,
        sill: 2.059,
        spring: 3.392,
        apex: 4.018,
      }))
      lights(k, rectangle(u - aisle / 2, aisle, -0.37, 5.228), pair)
      for (const a of pair) sheet(k, a.x - 0.041, a.x + 0.041, a.sill, a.spring, -0.16, limestone)
      k.box(u, 5.254, 0.03, aisle, 0.122, 0.152, 'metal:#77736b')
      k.box(mid + s * 4.394, 2.443, -(length - end) / 2, 0.172, 5.562, length - end, brick)
    }
    sheet(k, aisle, width - aisle, -0.367, 3.622, 0, brick)
    k.box(mid, 3.634, -(length - chancel) / 2, 8.801, 0.149, length - chancel + 0.136, 'metal:#625f58')
  })
  // Narrow chimney visible above the aisle from the hall garden.
  k.box(aisle - 0.26, 7.126, -23.891, 0.872, 4.174, 1.156, brick)
  k.box(aisle - 0.26, 9.211, -23.891, 0.985, 0.172, 1.256, 'honedStone:#b49777')
}

function nave(k: Kit) {
  cover(
    k,
    [
      [0, 0.159, 0],
      [width, 0.159, 0],
      [width, 0.159, -length],
      [0, 0.159, -length],
    ],
    flat('honedStone:#ac967f')
  )
  const timber = '#68432a'
  for (const d of pipes) {
    const z = -d
    for (const s of sides) {
      strip(k, [mid + s * 4.32, 8.053, z], [mid, 11.038, z], 0.231, 0.272, timber)
      strip(k, [mid + s * 4.178, 6.642, z], [mid + s * 2.277, 9.393, z], 0.193, 0.239, timber)
      k.box(mid + s * 2.223, 8.675, z, 0.128, 1.569, 0.154, timber)
    }
    k.box(mid, 7.92, z, 8.518, 0.179, 0.239, timber)
  }
  for (const s of sides) {
    for (const z of [-7.21, -18.495]) {
      const x = mid + s * 2.819
      k.box(x, 5.698, z, 0.022, 4.506, 0.023, black)
      k.cyl(x, 3.457, z, 0.453, 0.453, 0.078, 'metal:#7d5a36', 12)
      for (let i = 0; i < 8; i++) {
        const u = x + 0.411 * Math.cos((i * Math.PI) / 4),
          v = z + 0.411 * Math.sin((i * Math.PI) / 4)
        sheet(k, u - 0.05, u + 0.05, 3.262, 3.43, v, 'light:#fdd9a2')
      }
    }
    for (const z of [-7.51, -15.442]) {
      const x = mid + s * 5.83
      k.box(x, 0.639, z, 0.428, 0.065, 2.003, oak)
      k.box(x + s * 0.216, 0.864, z, 0.052, 0.531, 2.003, timber)
      for (const side of sides) k.box(x, 0.396, z + side * 0.889, 0.4, 0.482, 0.054, timber)
    }
  }
  // Loose wooden chairs. Two side rails, a slatted back and a thin seat
  // read separately against the floor through the low aisle openings.
  for (let i = 0; i < 9; i++)
    for (const s of sides)
      for (let j = 0; j < 5; j++) {
        const x = mid + s * (1.203 + j * 0.528),
          z = -5.821 - i * 1.021
        const l = x - 0.203,
          r = x + 0.203,
          a = z + 0.196,
          b = z - 0.194
        piece(k, [l, 0.59, a], [r, 0.59, a], [r, 0.59, b], [l, 0.59, b], oak)
        sheet(k, l, r, 0.892, 1.042, a, '#a56b43')
        for (const u of [l, r]) {
          sheet(k, u - 0.025, u + 0.025, 0.15, 1.039, a, oak)
          sheet(k, u - 0.022, u + 0.022, 0.15, 0.593, b, timber)
        }
      }
  for (let i = 0; i < 3; i++)
    k.box(mid, 0.216 + i * 0.143, -24.264 - i * 0.164, 8.773, 0.167, 8.361 - i * 0.328, 'honedStone:#93846b')
  k.box(mid, 1.096, -26.738, 2.829, 0.971, 0.878, burnt)
  k.box(mid, 1.601, -26.738, 2.933, 0.069, 0.949, '#eee5ce')
  k.box(mid, 3.163, -28.316, 0.112, 1.836, 0.114, 'metal:#cca966')
  k.box(mid, 3.71, -28.316, 1.254, 0.109, 0.113, 'metal:#cca966')
}

export default {
  id: 'w136405618',
  name: 'Parish Church of the Good Shepherd',
  view: [585.94, -2384.41, 605.9, -2388.15, 4.95],
  wall: brick,
  roof: clay.tint,
  eaves: spring,
  roofRise: ridge - spring,
  mass(k, site) {
    along(k, site.points[2], site.points[3], () => {
      front(k)
      for (const s of sides) flank(k, s)
      east(k)
      k.box(mid, ridge, -chancel / 2, 0.163, 0.11, chancel + 0.222, '#7f3f29')
      finial(k)
      nave(k)
    })
    return true
  },
} satisfies BuildingDetail
