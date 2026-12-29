import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { tuft } from './regional/ruralParts'
import { trinityBin } from './TrinityFurniture'

// Martin Tester, Queen's Road, 28 June 2023, geograph.org.uk/photo/7527492.
// Widths estimated from the camera fit, with the drain and gate on the
// December 2019 TL4055 survey. These two spans replace w37779239/41.
type Point = [number, number, number]
type Corner = (offset: number, y: number) => Point
type Mouth = { north: boolean; outer: Corner; middle: Corner; low: Corner; high: Corner }
const court: Point = [-374.12, 0.02, 61.99]
const left: Point = [-372.03, 0.02, 58.6]
const right: Point = [-371.64, 0.02, 66.87]
const drive = 'asphalt:#c5b9b0'
const worn = 'asphalt:#b9ada4'

// Split the actual east kerb at the junction of w862944906 and w1215347038.
// The opposite kerb and its through path have no drop here.
export function meadowMouth(a: Corner, b: Corner): Mouth | undefined {
  const near = (corner: Corner) => {
    const [x, , z] = corner(0.135, 0)
    return Math.abs(x + 380.15) < 0.25 && Math.abs(z - 61.44) < 0.25
  }
  const north = near(a)
  if (!north && !near(b)) return
  const middle = north ? a : b
  const outer = north ? b : a
  const z = middle(0.135, 0)[2]
  function cut(end: number): Corner {
    const t = (end - z) / (outer(0.135, 0)[2] - z)
    return (offset, y) => {
      const [x, , v] = middle(offset, y)
      const [X, , V] = outer(offset, y)
      return [x + t * (X - x), y, v + t * (V - v)]
    }
  }
  return {
    north,
    outer,
    middle,
    low: cut(north ? 61.2 : 67.44),
    high: cut(north ? 60.48 : 68.16),
  }
}

function fan(k: Kit, finish: string, p: Point, ...edge: Point[]) {
  for (let i = 1; i < edge.length; i++) {
    let a = edge[i - 1],
      b = edge[i]
    if ((a[0] - p[0]) * (b[2] - p[2]) > (b[0] - p[0]) * (a[2] - p[2])) [a, b] = [b, a]
    k.tri(p, a, b, finish)
  }
}

// End each path at its own outside corners. Split on grade to keep the
// raised portion in the pavement sampler, as at Trinity's western approach.
function skirt(k: Kit, finish: string, [a, b]: [Point, Point], p: Point): [Point, Point] {
  const level = ([x, , z]: Point): Point => [x + 0.105 * (p[0] - x), 0, z + 0.105 * (p[2] - z)]
  const c = level(a),
    d = level(b)
  fan(k, finish, c, a, b, d)
  return [c, d]
}

export function meadowVerge(k: Kit, { north, outer, middle, low, high }: Mouth, joins: [Point, Point][]) {
  // The southern shoulder flares towards the end of the timber return.
  // Keep the grass island on the bin side and the exact kerb profile.
  const shoulder = north ? low : high
  const west = shoulder(2.94, -0.017),
    east = shoulder(4.83, -0.017)
  fan(k, 'asphalt:#b8ad96', west, outer(2.94, -0.017), outer(4.83, -0.017), east)
  const rim = low(0.135, 0.015)
  const [a, b] = skirt(k, worn, [west, east], court)
  fan(k, worn, court, middle(0.135, 0.015), rim, a, b)
  fan(k, worn, rim, west, a)
  // Connect consecutive path ends all the way to their outside corners.
  // Otherwise little triangular grass notches appear at the grade breaks.
  let edge = east,
    inside = b
  for (const tip of joins) {
    const [c, d] = skirt(k, drive, tip, court)
    fan(k, drive, inside, edge, tip[0], c)
    fan(k, drive, court, inside, c, d)
    edge = tip[1]
    inside = d
  }
  fan(k, drive, north ? left : right, edge, inside, court)
}

// The short bridge crosses drain w488941127. Stop the rails short
// of the masonry. Leave both the grille openings and w23502313 unobstructed.
const runs: { start: Point; end: Vec2; bridge: boolean }[] = [
  { start: left, end: [-365.57, 58.32], bridge: true },
  { start: right, end: [-365.86, 67.23], bridge: true },
  { start: right, end: [-370.84, 70.66], bridge: false },
  // The post behind the bins belongs to the meadow side of the footway.
  // Keep the return at least 1.6 m east of the axis of w23502313.
  { start: left, end: [-371.61, 54.91], bridge: false },
]
const bins: Vec2[] = [
  [-379.34, 60],
  [-379.2, 60.69],
]
const post: Vec2 = [-379.81, 60.48]
export const meadowFurniture = [
  ...bins.map((pos) => ({ pos, r: 0.349, h: 1.12 })),
  { pos: post, r: 0.058, h: 2.85 },
]
for (const {
  start: [x, , z],
  end: [X, Z],
  bridge,
} of runs) {
  const n = Math.ceil(Math.hypot(X - x, Z - z) / 0.62)
  for (let i = bridge ? 0 : 1; i <= n; i++) {
    meadowFurniture.push({ pos: [x + ((X - x) * i) / n, z + ((Z - z) * i) / n], r: 0.1, h: 0.91 })
  }
}

function rails(k: Kit) {
  for (const {
    start: [x, , z],
    end: [X, Z],
    bridge,
  } of runs) {
    const bays = 2
    const length = Math.hypot(X - x, Z - z)
    const timber = bridge ? length - 1.02 : length
    k.at(x, 0, z, Math.atan2(z - Z, X - x), () => {
      for (let i = 0; i <= bays; i++) {
        const u = (timber * i) / bays
        if (i < bays) {
          const span = timber / bays
          const mid = u + span / 2
          k.box(mid, 0.643, 0, span, 0.087, 0.052, 'wood:#938579')
          if (bridge) {
            // The pale edging climbs to a short square cheek below the south pier.
            const top = z === right[2] && i === bays - 1 ? 0.313 : 0.135
            k.box(mid, (top - 0.1) / 2, 0, span, top + 0.1, 0.193, 'stone:#b6aa95')
            k.box(mid, top + 0.015, 0, span, 0.03, 0.208, 'stone:#d4c9b3')
          }
        }
        if (i === 0 && !bridge) continue
        k.box(u, 0.412, 0, 0.101, 0.942, 0.107, i === 1 ? 'wood:#a29488' : 'wood:#8f8378')
        k.box(u, 0.879, 0, 0.103, 0.022, 0.109, 'wood:#b5aa97', -0.13)
        k.cyl(u, 0.643, 0, 0.016, 0.016, 0.132, 'metal:#585247', 7, Math.PI / 2)
      }
      if (bridge) {
        k.box(length - 0.51, 0.453, 0, 1.02, 0.94, 0.055, 'metal:#262725')
        k.box(length - 0.51, 0.934, 0, 1.03, 0.039, 0.074, 'metal:#393a36')
      }
    })
  }
}

// The northern bin has a lower lid and a closed top compartment. It
// shares the perforated body and brass band with the open litter bin.
function closedBin(k: Kit) {
  const frame = 'metal:#454743'
  k.box(0, 0.436, 0, 0.49, 0.92, 0.49, '#222421')
  k.cyl(0, 0.941, 0, 0.136, 0.396, 0.095, 'metal:#53585a', 4, 0, Math.PI / 4)
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0.253, 0.434, 0.253, 0.037, 0.928, 0.037, frame)
      k.box(0, 0.301, 0.253, 0.47, 0.654, 0.018, 'perforated:#515450')
      k.box(0, 0.643, 0.255, 0.506, 0.028, 0.023, 'metal:#b29563')
      k.box(0, 0.777, 0.254, 0.47, 0.24, 0.025, 'metal:#656866')
      if (i % 2) {
        k.box(0, 0.775, 0.267, 0.16, 0.047, 0.006, '#111311')
        k.box(0, 0.775, 0.268, 0.049, 0.11, 0.006, '#111311')
      } else k.cyl(0, 0.775, 0.268, 0.056, 0.056, 0.006, '#111311', 12, Math.PI / 2)
    })
  }
}

function streetFurniture(k: Kit) {
  for (const [i, [x, z]] of bins.entries()) {
    k.at(x, -0.034, z, -1.046, () => (i ? trinityBin(k) : closedBin(k)))
  }
  // A narrow uncut strip at the foot of the bins, behind the dropped lip.
  for (let i = 0; i < 14; i++) {
    const z = 59.66 + 0.109 * i
    const x = -379.77 + 0.21 * (z - 60.4) + 0.067 * Math.sin(i * 2.41)
    tuft(k, x, z, 0.16 + 0.042 * Math.cos(i * 3.5), i % 3 ? '#87915b' : '#9a9e66')
  }
  k.at(post[0], 0, post[1], -1.37, () => {
    k.cyl(0, 1.383, 0, 0.034, 0.041, 2.934, 'metal:#888d90', 8)
    k.box(0, 2.502, 0.05, 0.434, 0.721, 0.032, 'metal:#3b4348')
    k.box(0, 2.418, 0.07, 0.402, 0.518, 0.009, 'metal:#e6eae4')
    k.box(0, 2.767, 0.07, 0.402, 0.153, 0.009, 'metal:#e7c354')
    k.cyl(0, 2.797, 0.076, 0.037, 0.037, 0.006, '#803834', 12, Math.PI / 2)
    k.cyl(0, 2.797, 0.08, 0.026, 0.026, 0.005, '#253756', 12, Math.PI / 2)
    k.box(0, 2.797, 0.084, 0.061, 0.008, 0.003, '#803834', 0, 0, -0.76)
    // The bottom line and arrow are legible. Leave tariff and hours out.
    k.sign(0, 2.205, 0.077, 0.32, 0.052, 'Display ticket', 'transparent', '#343838', 0, { border: false })
    k.box(0, 2.29, 0.078, 0.139, 0.018, 0.006, '#343838')
    for (const s of [-1, 1]) {
      k.box(-0.046, 2.29 + 0.018 * s, 0.078, 0.058, 0.018, 0.006, '#343838', 0, 0, 0.69 * s)
    }
  })
}

export function meadowApproach(k: Kit) {
  const a: Point = [-365.027, 0.02, 58.33]
  const b: Point = [-365.313, 0.02, 67.246]
  fan(k, drive, court, left, right)
  fan(k, drive, left, right, b, a)
  // Match the first section of XuPaths at the east end of w37779241.
  const east = skirt(
    k,
    drive,
    [
      [-363.53, -0.016, 61.49],
      [-363.53, -0.016, 63.17],
    ],
    [-365.08, 0.02, 62.33]
  )
  fan(k, drive, a, ...east, b)
  rails(k)
  streetFurniture(k)
}
