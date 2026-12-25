import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { courtSeats, courtTubs, courtWalls, onForbes } from '../ashbyPlan'
import { scott as brick, worn } from '../forbesParts'
import type { Place } from '../placePainters'
import { along, gardenWall, pave, shrub } from '../placeParts'
import { apron, beds, corners, lawn } from './plans/ashbyCourt'

// Ashby Court, between the gate to the University Library and the Forbes Mellon
// Library. The lawn, beds and paths follow the map. Finishes and planting:
// https://commons.wikimedia.org/wiki/File:Memorial_Court,_Clare_College,_Cambridge_-_geograph.org.uk_-_5915686.jpg
// (27 August 2018) and, for the way in from the drive,
// https://commons.wikimedia.org/wiki/File:Gates_to_Memorial_Court_from_UL.jpg
// (16 October 2021). Those views show the north beds alone. The plants of the other
// beds are estimates of the same kinds, and so is the place of every plant.
const gravel = 'aggregate:#dccdb2',
  earth = 'aggregate:#86704f',
  turf = 'grass:#78a556',
  kerb = 'portland:#cbc6bb',
  tarmac = 'asphalt:#a9a69f'

const ground: Vec2[] = [
  [-582.75, -125.25],
  [-575.9, -125.25],
  [-575.95, -134.95],
  [-582.75, -134.95],
  [-582.75, -137.75],
  [-537.6, -138.25],
  [-537.4, -134.1],
  [-547.1, -134],
  [-546.6, -109.1],
  [-537.1, -109.1],
  [-537.1, -104.7],
  [-567.6, -104.6],
  [-580.2, -104.3],
  [-581.9, -104.3],
  [-581.9, -105.9],
  [-575.9, -106.15],
  [-576.25, -117.25],
  [-582.4, -117.15],
]

function edging(k: Kit, ring: Vec2[], open: number[] = []) {
  ring.forEach((a, i) => {
    if (open.includes(i)) return
    along(k, [a, ring[(i + 1) % ring.length]], 2.4, (size) => {
      k.box(0, -0.06, 0, size + 0.06, 0.15, 0.16, kerb)
      k.box(size / 2, 0.012, 0, 0.012, 0.008, 0.16, '#aaa294')
    })
  })
}

const inside = ([x, z]: Vec2, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < a + ((z - b) / (d - b)) * (c - a)) odd = !odd
  })
  return odd
}
const toEdge = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.min(
    ...ring.map(([a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length],
        [u, v] = [c - a, d - b]
      const t = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v)))
      return Math.hypot(x - a - t * u, z - b - t * v)
    })
  )

const greens = ['#5e7a42', '#6d8a4c', '#52703c', '#748a50', '#61793f']
/** Fine grasses at the front, lavender between them and shrubs behind. */
function* planting(k: Kit, ring: Vec2[], seed: number, clear: (p: Vec2) => boolean, step = 0.92) {
  const xs = ring.map(([x]) => x),
    zs = ring.map(([, z]) => z)
  const [l, b] = [Math.min(...xs), Math.min(...zs)]
  const [across, down] = [Math.max(...xs) - l, Math.max(...zs) - b].map((d) => Math.ceil(d / step))
  for (let i = 0; i < across; i++) {
    for (let j = 0; j < down; j++) {
      const n = i * 31 + j * 17 + seed,
        chance = (t: number) => (Math.sin(n * 12.9898 + t * 78.233) * 43758.5453) % 1,
        unit = (t: number) => Math.abs(chance(t))
      const p: Vec2 = [
        l + (i + 0.5 + (j % 2) * 0.4 + (unit(1) - 0.5) * 0.45) * step,
        b + (j + 0.5 + (unit(2) - 0.5) * 0.45) * step,
      ]
      const gap = inside(p, ring) ? toEdge(p, ring) : 0
      if (gap < 0.3 || !clear(p)) continue
      // Groups of the same plant run across two or three places.
      const kind = Math.abs(Math.sin((i >> 1) * 5.1 + (j >> 1) * 9.7 + seed * 1.7))
      const at = k.ground(...p)
      if (gap < 0.75 && kind < 0.36)
        rigid(k, at, () =>
          clump(k, [p[0], -0.02, p[1]], 0.62 + 0.2 * unit(3), 0.7, '#9aa85a', {
            seed: n,
            cards: 14,
            light: 1.1,
          })
        )
      else if (kind > 0.36 && kind < 0.47)
        rigid(k, at, () =>
          clump(k, [p[0], -0.02, p[1]], 0.55 + 0.14 * unit(3), 0.75, '#8b8e9c', {
            seed: n,
            cards: 16,
            spikes: true,
          })
        )
      else if (kind < 0.24 || (kind > 0.5 && kind < 0.62))
        rigid(k, at, () =>
          clump(k, [p[0], -0.02, p[1]], 0.95 + 0.4 * unit(3), 1.05, unit(4) > 0.5 ? '#a9a878' : '#93a266', {
            seed: n,
            cards: 20,
          })
        )
      else shrub(k, ...p, Math.min(1.25, 0.5 + gap * 0.42 + unit(3) * 0.3), greens[n % greens.length])
    }
    yield
  }
}

/** Oak seat with a slatted back, along local X. It faces local +Z. */
function seat(k: Kit, w = 1.6) {
  const oak = 'matte:#a39a88',
    old = 'matte:#8f8675'
  for (let i = 0; i < 5; i++) k.box(0, 0.43, 0.2 - i * 0.1, w, 0.03, 0.082, i % 2 ? oak : old)
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.04)
    k.box(x, 0.3, 0.2, 0.065, 0.64, 0.065, old)
    k.box(x, 0.43, -0.24, 0.065, 0.9, 0.065, old, 0.1)
    k.box(x, 0.63, -0.02, 0.075, 0.035, 0.56, oak)
    k.box(x, 0.36, -0.02, 0.05, 0.08, 0.46, old)
  }
  for (const y of [0.55, 0.86]) k.box(0, y, -0.26 - (y - 0.55) * 0.1, w - 0.1, 0.07, 0.035, oak)
  for (let i = 0; i < 13; i++) k.box((i / 12 - 0.5) * (w - 0.24), 0.7, -0.275, 0.045, 0.27, 0.02, old, 0.1)
}

function tub(k: Kit, x: number, z: number, i: number) {
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.21, z, 0.26, 0.2, 0.46, 'matte:#5b5f5e', 16)
    k.cyl(x, 0.43, z, 0.28, 0.27, 0.05, 'matte:#686c6a', 16)
    k.cyl(x, 0.45, z, 0.235, 0.235, 0.02, '#4b3f33', 12)
  })
  rigid(k, k.ground(x, z) + 0.44, () => clump(k, [x, 0, z], 0.5, 0.7, '#7d9350', { seed: i, cards: 16 }))
}

function* wayIn(k: Kit) {
  pave(k, apron, -0.018, tarmac)
  yield
  // Kerbs beside the verges, with double yellow lines that turn across the gate.
  const [a, b, c, , , d, e, f] = apron
  for (const line of [
    [a, b, c],
    [f, e, d],
  ])
    along(k, line, 0.915, (size) => k.box(0, 0, 0, size - 0.008, 0.2, 0.14, 'portland:#aaa79f'))
  yield
  const inner = (s: number): Vec2[] => [
    [c[0], c[1] + 0.45 + s],
    [b[0] - 0.1, b[1] + 0.3 + s],
    [a[0] - 0.75 - s, a[1] + 0.3 + s],
    [f[0] - 0.75 - s, f[1] - 0.3 - s],
    [e[0] - 0.1, e[1] - 0.3 - s],
    [d[0], d[1] - 0.45 - s],
  ]
  for (const s of [0, 0.13]) {
    const line = inner(s)
    line.slice(1).forEach((q, i) => {
      const p = line[i],
        [u, v] = [(q[0] - p[0]) / length(p, q), (q[1] - p[1]) / length(p, q)],
        r = 0.035
      pave(
        k,
        [
          [p[0] - u * r - v * r, p[1] - v * r + u * r],
          [p[0] - u * r + v * r, p[1] - v * r - u * r],
          [q[0] + u * r + v * r, q[1] + v * r - u * r],
          [q[0] + u * r - v * r, q[1] + v * r + u * r],
        ],
        -0.004,
        'matte:#d9a93c'
      )
    })
    yield
  }
  // Loose stones keep wheels off the north verge.
  terrain(k, () => {
    for (const [x, z, yaw] of [
      [-586.3, -125.95, 0.1],
      [-588.6, -126.15, -0.06],
    ])
      k.box(x, 0.05, z, 0.62, 0.2, 0.24, 'portland:#aaa79f', 0, yaw)
  })
}

function* paint(k: Kit) {
  pave(k, ground, -0.03, gravel)
  yield
  pave(k, lawn, -0.012, turf)
  edging(k, lawn)
  yield
  for (const [name, ring] of Object.entries(beds)) {
    pave(k, ring, -0.012, earth)
    // A bed has no edging along a wall.
    const wall = {
      northWest: [5],
      northEast: [6],
      southWest: [0],
      southEast: [0],
      gateNorth: [4],
      gateSouth: [5],
    }[name]
    edging(k, ring, wall)
    yield
  }
  for (const ring of Object.values(corners)) pave(k, ring, -0.012, earth)
  yield
  yield* wayIn(k)

  // The paving of the arcade lies level with the gravel on all three sides.
  for (const [x, X, z, Z] of [
    [-0.12, 2.6, -12.5, 12.5],
    [2.6, 10.1, -12.5, -9.2],
    [2.6, 10.1, 9.2, 12.5],
  ])
    pave(k, [onForbes(x, z), onForbes(X, z), onForbes(X, Z), onForbes(x, Z)], -0.006, 'flags:#fff3de')
  yield

  // Seats stand on small pads, and the maple needs room for its trunk.
  const clear = (p: Vec2) =>
    courtSeats.every(([at]) => length(p, at) > 1.35) && length(p, [-565.9, -135.2]) > 0.7
  let seed = 3
  for (const ring of [...Object.values(beds), ...Object.values(corners)])
    yield* planting(k, ring, (seed += 11), clear)

  for (const { line, height } of courtWalls) {
    gardenWall(k, line, height, brick, worn, 0.32)
    yield
  }
  // White railings stand on the wall in front of the stair.
  const [{ line, height }] = courtWalls
  const white = 'enamel:#e9e8e2'
  rigid(k, k.ground(...line[0]) + height + 0.06, () =>
    k.at((line[0][0] + line[1][0]) / 2, 0, (line[0][1] + line[1][1]) / 2, yawOf(line[0], line[1]), () => {
      const w = length(line[0], line[1]) - 0.1,
        n = Math.round(w / 0.13)
      for (const y of [0.08, 0.86]) k.box(0, y, 0, w, 0.04, 0.05, white)
      for (let i = 0; i <= n; i++) {
        const x = (i / n - 0.5) * w
        k.box(x, 0.46, 0, i % 8 ? 0.018 : 0.045, i % 8 ? 0.8 : 0.98, i % 8 ? 0.018 : 0.045, white)
      }
    })
  )
  yield
  for (const [[x, z], yaw] of courtSeats) {
    terrain(k, () => k.at(x, 0, z, yaw, () => k.box(0, -0.02, 0.05, 2, 0.07, 1.1, 'flags:#cbc4b5')))
    rigid(k, k.ground(x, z) + 0.01, () => k.at(x, 0, z, yaw, () => seat(k)))
  }
  courtTubs.forEach(([x, z], i) => tub(k, x, z, i))
}

export default { paint } satisfies Place
