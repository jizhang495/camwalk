import { terrainHeight } from '@camwalk/shared'
import { rng } from '../art/pixel'
import { city, type Vec2 } from '../geo'
import { fisherPlinth } from '../geo/fisherPlinth'
import { cambridgeBin } from './cambridgeBin'
import { type Kit, later, rigid } from './kit'
import { leafCard } from './plants'
import { yawOf } from './roadPlan'
import { plate } from './Stonework'

// Fisher Square, looking from Guildhall Place. The wide views show a
// circular upper step and three birches on the lower, rounded corners.
// https://www.geograph.org.uk/photo/652152 (21 Dec 2007)
// https://www.geograph.org.uk/photo/7965662 (4 Jan 2025)
// https://commons.wikimedia.org/wiki/File:Fisher_house_Cambridge_Catholic_chaplaincy_02.jpg (17 Apr 2026)
// Dimensions estimated from the courses, chapel gables and bench.
const { centre, height: top } = fisherPlinth
const [, east, west] = city.buildings.find((b) => b.id === 'w137152224')!.points
const yaw = yawOf(west, east)
const tau = 2 * Math.PI
const radial = (angle: number, r: number): Vec2 => [
  centre[0] + r * Math.cos(angle),
  centre[1] + r * Math.sin(angle),
]
const byWall = (u: number, v: number): Vec2 => [
  west[0] + u * Math.cos(yaw) + v * Math.sin(yaw),
  west[1] - u * Math.sin(yaw) + v * Math.cos(yaw),
]
const bins = [1.08, 1.81].map((u) => byWall(u, 0.41))
const bench = (u: number): Vec2 => [191.97 + u, -60.66]
const level = terrainHeight(...centre)
const upper = fisherPlinth.radius - 0.07
const lower = 0.221
const lobe = 2.12
const radius = 1.27
const trees = [8.1, 8.7, 8.3].map((height, i) => {
  const angle = ((i * 120 - 154) * Math.PI) / 180
  return { pos: radial(angle, 2.83), angle, height }
})

// landmarkSites owns the shared upper step and the approach from the
// lane. Only the centre stone and trunks rise above the low steps.
export const fisherFurniture = [
  { pos: centre, r: 0.735, h: 1.76 },
  ...trees.flatMap(({ pos, angle }) => {
    const base = radial(angle, lobe)
    return [
      { pos: base, r: radius, h: level + lower - terrainHeight(...base) },
      { pos, r: 0.11, h: 3.2 },
    ]
  }),
  ...bins.map((pos) => ({ pos, r: 0.386, h: 1.45 })),
  ...Array.from({ length: 9 }, (_, i) => {
    const pos = bench((i - 4) * 0.375)
    return { pos, r: 0.284, h: terrainHeight(...bench(0)) + 0.473 - terrainHeight(...pos) }
  }),
]

type V = [number, number, number]
// The risers have a fine dark joint between the upright granite slips.
// Partition each face so there is no second surface over the curved wall.
function riser(k: Kit, a: V, b: V, bottom: number, i: number) {
  const w = Math.hypot(b[0] - a[0], b[2] - a[2])
  const stones = Math.max(1, Math.round(w / 0.103))
  const at = (u: number, y: number): V => [a[0] + ((b[0] - a[0]) * u) / w, y, a[2] + ((b[2] - a[2]) * u) / w]
  const u = i * 0.16
  for (let j = 0; j < stones; j++) {
    const left = (j * w) / stones,
      right = ((j + 1) * w) / stones,
      cut = right - 0.005
    const face = (l: number, r: number, tint: string) =>
      k.groundWall?.(at(l, bottom), at(l, a[1]), at(r, b[1]), at(r, bottom), tint, [u + l, u + r, -bottom])
    const tone = Math.sin(i * 2.4 + j * 5.1)
    const tint = tone < -0.6 ? '#d1d1c7' : tone > 0.5 ? '#f2f0e5' : '#e3e3d9'
    face(left, cut, 'honedStone:' + tint)
    face(cut, right, 'honedStone:#74736c')
  }
}

// Run the sett joints around the centre. Fit complete repeats to each
// circumference and an integral number of courses to each colour band.
function ring(
  k: Kit,
  start: number,
  end: number,
  y: number,
  tint: string,
  limit: (a: number) => number,
  bottom?: number
) {
  const n = y < lower ? 96 : 144
  // The shared paving scan has three staggered stones and three rows
  // per 1.74 m. Start on its bed joint, just inside the image edge.
  const pitch = y < lower ? 0.16 : 0.104
  const rim = y === top && bottom !== undefined
  const repeats = rim ? n / 3 : Math.round(((start + end) * Math.PI) / (3 * pitch))
  const rows = Math.round((end - start) / 0.1)
  const station = (i: number) => {
    const a = (i * tau) / n
    const r = Math.min(end, limit(a))
    const u = (1.74 * repeats * i) / n + (rim ? 0.42 : 0)
    const point = (d: number, h: number): V => [d * Math.cos(a), h, d * Math.sin(a)]
    const uv = (d: number): Vec2 => [u, (0.58 * rows * (d - start)) / (end - start) - 0.016]
    return { r, point, uv }
  }
  let a = station(0)
  for (let i = 1; i <= n; i++) {
    const b = station(i)
    const l = Math.min(start, a.r)
    const r = Math.min(start, b.r)
    const p = a.point(l, y),
      q = b.point(r, y),
      s = b.point(b.r, y),
      t = a.point(a.r, y)
    if (b.r > r) k.tri(p, q, s, tint, [a.uv(l), b.uv(r), b.uv(b.r)])
    if (a.r > l) k.tri(p, s, t, tint, [a.uv(l), b.uv(b.r), a.uv(a.r)])
    if (bottom !== undefined) {
      if (y >= lower) riser(k, t, s, bottom, i)
      else k.groundWall?.(a.point(a.r, bottom), t, s, b.point(b.r, bottom), 'honedStone:#918c84')
    }
    a = b
  }
}

function apron(k: Kit) {
  // Stop at the chapel wall, meeting the existing diagonal courses
  // on w3993056 well short of the shop doors. Follow the rising ground
  // on w225385032 and leave the Lion Yard thresholds on their own flags.
  const gap = (centre[0] - west[0]) * Math.sin(yaw) + (centre[1] - west[1]) * Math.cos(yaw)
  const wall = (a: number) => (gap + 0.06) / Math.max(0.1, -Math.sin(a + yaw))
  for (let i = 0; i < 10; i++) {
    const r = upper + i * 0.51
    const tint = i % 2 ? 'pavement:#fff8ea' : 'pavement:#f5dfc8'
    ring(k, r, r + 0.51, 0.023, tint, wall, i === 9 ? -0.105 : undefined)
  }
  // Recessed lights in the sloping pavement between the tree wells.
  for (const { angle } of trees) {
    const x = 3.19 * Math.cos(angle - 0.48)
    const z = 3.19 * Math.sin(angle - 0.48)
    for (const [r, y, shade] of [
      [0.117, 0.026, '#706c61'],
      [0.109, 0.028, '#a39e94'],
      [0.089, 0.03, '#807e76'],
    ] as const) {
      const p = (a: number): V => [x + r * Math.cos(a), y, z + r * Math.sin(a)]
      for (let i = 0; i < 16; i++) k.tri([x, y, z], p(((i + 1) * tau) / 16), p((i * tau) / 16), shade)
    }
  }
}

function plinth(k: Kit) {
  // Same three arcs as the low guards. The surveyed ground rises by
  // 13 cm under the plinth, so keep both courses level and bury the foot.
  function edge(a: number) {
    let r = upper + 0.065
    for (const { angle } of trees) {
      const d = lobe * Math.sin(a - angle)
      if (Math.abs(d) >= radius) continue
      const arc = lobe * Math.cos(a - angle) + Math.sqrt(radius * radius - d * d)
      // Soften the junction between a round well and the shallow return.
      r = Math.max(r, arc) + Math.max(0, 0.46 - Math.abs(r - arc)) ** 2 / 1.84
    }
    return r
  }
  const grey = 'pavement:#ffffff'
  ring(k, upper, lobe + radius, lower, grey, edge, -0.11)
  for (const r of [0.35, 0.85, 1.35, 1.85])
    ring(k, r, r + 0.5, top, grey, () => upper, r === 1.85 ? lower : undefined)
  // Plain stone volume for the sightline. No reproduction of the carving.
  k.cyl(0, 0.34, 0, 0.4, 0.4, 0.034, 'honedStone:#746e65', 24)
  k.ball(0, 1.02, 0, 0.73, 0.74, 0.726, 'honedStone:#938a79')
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8
    const x = 0.955 * Math.cos(a),
      z = 0.955 * Math.sin(a)
    k.cyl(x, top, z, 0.098, 0.098, 0.008, 'metal:#605e57', 16)
    k.cyl(x, top + 0.004, z, 0.082, 0.082, 0.004, 'honedStone:#898985', 16)
  }
  for (const { pos } of trees) {
    k.at(pos[0] - centre[0], lower, pos[1] - centre[1], 0, () => {
      k.cyl(0, 0, 0, 0.465, 0.465, 0.012, 'metal:#50473c', 24)
      k.cyl(0, 0.006, 0, 0.27, 0.27, 0.004, '#4a4030', 16)
      for (let i = 0; i < 12; i++) {
        const a = (i * tau) / 12
        k.cyl(0.35 * Math.cos(a), 0.006, 0.35 * Math.sin(a), 0.055, 0.055, 0.004, '#332c24', 8)
        if (i % 3) {
          const d = 0.197 + 0.063 * Math.sin(2 * i)
          k.ball(d * Math.cos(a), 0.009, d * Math.sin(a), 0.088, 0.027, 0.081, i % 2 ? '#596933' : '#687834')
        }
      }
    })
  }
}

const between = (a: V, b: V, t: number): V => [
  a[0] + t * (b[0] - a[0]),
  a[1] + t * (b[1] - a[1]),
  a[2] + t * (b[2] - a[2]),
]
const branch = (a: V, turn: number, length: number, rise: number): V => [
  a[0] + length * Math.cos(turn),
  a[1] + rise,
  a[2] + length * Math.sin(turn),
]

// The 2025 winter view shows a pale single stem with a high fork. The
// outer twigs in April are much darker, with sparse leaves at their tips.
function birch(k: Kit, angle: number, height: number, base: number) {
  const random = rng(Math.round(angle * 1073))
  const fork: V = [-0.18, 3.56, 0.026]
  k.rod(0, 0, 0, ...fork, 0.081, '#c9c1ae', 10)
  k.cyl(-0.016, base + 0.05, 0, 0.078, 0.11, 0.16, '#b0a792', 10)
  for (let i = 0; i < 52; i++) {
    const a = random(tau)
    const y = base + 0.16 + random(fork[1] - base - 0.2)
    const p = branch(between([0, 0, 0], fork, y / fork[1]), a, 0.078, 0)
    const tone = ['#655849', '#a89a89', '#ded5be', '#756852'][i % 4]
    const w = 0.021 + random(0.046),
      h = 0.008 + random(i % 4 ? 0.016 : 0.042)
    k.box(...p, w, h, 0.012, tone, 0, Math.PI / 2 - a, random(0.52) - 0.26)
  }
  const leaves = ['#d1df98', '#dae99b', '#dce8bf', '#b2c882']
  for (let i = 0; i < 3; i++) {
    const turn = angle + 2.99 + i * 2.32
    let stem = fork
    for (let j = 0; j < 3; j++) {
      const next = branch(stem, turn + random(0.8) - 0.4, 0.52 - j * 0.12, (height - fork[1]) * 0.3)
      k.rod(...stem, ...next, 0.048 - 0.014 * j, j ? '#776d58' : '#988b75', 7)
      for (const s of [-1, 1]) {
        const root = between(stem, next, s === 1 ? 0.84 : 0.14 + random(0.22))
        const bearing = turn + s * (0.54 + random(0.9))
        const tip = branch(root, bearing, 0.79 + random(0.38) - j * 0.11, 0.39 + random(0.35))
        k.rod(...root, ...tip, 0.019 - j * 0.004, '#665b48', 5)
        for (let t = 0; t < 3; t++) {
          const node = between(root, tip, 0.28 + t * 0.36)
          const side = bearing + (t % 2 ? -1 : 1) * (0.43 + random(0.87))
          const end = branch(node, side, 0.37 + random(0.26), random(0.66) - 0.32)
          k.rod(...node, ...end, 0.007, '#594d3b', 5)
          // Each spray starts on a twig. Leave the gap below the fork open.
          for (let q = 0; q < 6; q++) {
            const start = between(node, end, 0.1 + q * 0.18)
            const a = side + (q % 2 ? 1 : -1) * random(1.5)
            const rise = random(0.3) - 0.17
            leafCard(
              k,
              (u, v) => branch(branch(start, a, v * 0.178, v * rise), a + Math.PI / 2, u * 0.073, u * 0.052),
              leaves[(q + t) % 4]
            )
          }
        }
      }
      stem = next
    }
  }
}

export function fisherSquare(k: Kit) {
  k.at(centre[0], 0, centre[1], 0, () => apron(k))
  for (const u of [1.8, 2.31]) {
    const [x, z] = byWall(u, 0.984)
    k.at(x, 0.026, z, yaw, () => {
      // Two square castings with open slots in front of the black bin.
      plate(k, 0, 0, 0, 0.32, 0.326, '#272524')
      for (let j = -3; j <= 3; j++) plate(k, j * 0.048, 0.002, 0, 0.014, 0.316, '#9e9080')
      for (let j = -2; j <= 2; j++) plate(k, 0, 0.003, j * 0.075, 0.314, 0.013, '#948475')
    })
  }
  // Rigid furnishings are separate from the walkable paving survey.
  k.absolute?.(() => {
    rigid(k, level, () => k.at(centre[0], 0, centre[1], 0, () => plinth(k)))
    for (const { pos, height, angle } of trees) {
      const ground = terrainHeight(...pos)
      later(k, () => k.at(pos[0], ground, pos[1], 0, () => birch(k, angle, height, level + lower - ground)))
    }
    bins.forEach(([x, z], i) =>
      k.at(x, terrainHeight(x, z) + 0.013, z, yaw, () => cambridgeBin(k, i === 0, 0.684, 0.56, 1.436))
    )
    const [x, z] = bench(0)
    k.at(x, terrainHeight(x, z), z, 0, () => {
      for (const u of [-1.47, 0, 1.47]) k.box(u, 0.095, 0, 0.435, 0.595, 0.477, 'honedStone:#cdb299')
      k.box(0, 0.394, 0, 3.27, 0.032, 0.415, '#49413a')
      for (let j = -2; j <= 2; j++)
        k.box(0, 0.441, j * 0.097, 3.46, 0.064, 0.086, j % 2 ? '#968465' : '#9e8e70')
    })
  })
}
