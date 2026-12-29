import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { hoopRailings, reachOf, smallGate } from '../gardenIron'
import { leafDrift } from '../groveParts'
import { bayRing, blockPlans } from '../homeBlockPlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { gravelUV, pave, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { cycles, garden, lane, leaves, piers, shrubs, south, yaw } from './plans/summerfield'

// Summerfield from Church Rate Walk, Sebastian Ballard, 14 April 2008,
// https://www.geograph.org.uk/photo/783100. The hedge from the parallel
// path, John Sutton, 20 October 2016, https://www.geograph.org.uk/photo/5161980.
// Estimate pier spacing, stonework and bicycles from the first view.
// EA 1 m last returns, 11 December 2019, show the planting either side.
const stone = 'render:#d9c59f'
const iron = 'enamel:#342d27'

// Work in the same frame and on the same splays as the houses. The
// block kit owns the glazing, openings, roof and projection into the garden.
function dressBay(k: Kit, id: string) {
  const { frame, datum, volumes, options } = blockPlans.get(id)!
  const volume = volumes[0]
  const wall = volume.walls.find((w) => w.source.includes(options.front!))!
  const opening = wall.openings.find((o) => o.letter === 'C')!
  const ring = bayRing(wall, opening, options)
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (let i = 0; i < 3; i++) {
        alongEdge(k, ring[i], ring[i + 1], (w) => {
          const jamb = i === 1 ? 0.12 : 0.08
          for (const y of volume.floors.slice(0, 2)) {
            for (const x of [jamb / 2, w - jamb / 2]) k.box(x, y + 1.5, 0.015, jamb + 0.023, 1.4, 0.096, stone)
            k.box(w / 2, y + 0.746, 0.025, w + 0.036, 0.108, 0.144, 'render:#c5b28d')
            k.box(w / 2, y + 2.304, 0.014, w + 0.023, 0.208, 0.103, stone)
            k.box(w / 2, y + 2.439, 0.047, w + 0.064, 0.062, 0.139, 'brick:#aa8567')
          }
        })
      }
      if (id === 'w193487649') {
        const x = wall.q[0] - 0.06
        k.cyl(x, 3.36, 0.072, 0.046, 0.046, 6.72, iron, 8)
        for (const y of [0.37, 2.59, 4.52, 6.61]) k.cyl(x, y, 0.072, 0.062, 0.062, 0.067, iron, 8)
      }
    })
  )
}

function pier(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      // Keep the courses continuous around the pier. The foot is damp
      // and there is a narrow dark wash under the projecting cap.
      const brick = 'brick:#d4a77e:#9f947a:1'
      const levels = [
        [-0.08, 0.31],
        [0.36, 0.87],
        [1.18, 1],
        [1.344, 0.47],
      ]
      for (let side = 0; side < 4; side++)
        k.at(0, 0, 0, (side * Math.PI) / 2, () => {
          const u = side * 0.43
          for (let i = 1; i < levels.length; i++) {
            const [low, l] = levels[i - 1],
              [high, h] = levels[i]
            const a: P3 = [-0.215, low, 0.215],
              b: P3 = [0.215, low, 0.215],
              c: P3 = [0.215, high, 0.215],
              d: P3 = [-0.215, high, 0.215]
            const uv = ([x, y]: P3): Vec2 => [u + x + 0.215, y]
            k.tri(a, b, c, brick, [uv(a), uv(b), uv(c)], [l, l, h])
            k.tri(a, c, d, brick, [uv(a), uv(c), uv(d)], [l, h, h])
          }
        })
      k.box(0, 1.38, 0, 0.476, 0.072, 0.476, 'castConcrete:#625c48')
      const corners: P3[] = [
        [-0.238, 1.416, 0.238],
        [0.238, 1.416, 0.238],
        [0.238, 1.416, -0.238],
        [-0.238, 1.416, -0.238],
      ]
      for (let i = 0; i < 4; i++) k.tri(corners[i], corners[(i + 1) % 4], [0, 1.516, 0], 'castConcrete:#756d52')
    })
  )
}

function gardenWall(k: Kit) {
  hoopRailings(k, garden, {
    low: 0.59,
    top: 1.17,
    brick: 'stock:#d6cb9b:#8b805e:0.79',
    cap: 'castConcrete:#746c54',
  })
  for (const p of piers) pier(k, p)
  for (const [p, q] of leaves) {
    const { w, yaw } = reachOf(p, q)
    rigid(k, k.ground(...p), () => k.at(p[0], 0, p[1], yaw, () => smallGate(k, w, 1.1)))
  }
  // The gravel passes between the piers and runs to each recessed door.
  for (const [gate, door, depth] of [
    [2.94, 2.64, 6.98],
    [14.08, 14.57, 8.67],
  ])
    pave(
      k,
      [lane(gate - 0.66, 1.1), lane(gate + 0.66, 1.1), lane(door + 0.66, depth), lane(door - 0.66, depth)],
      -0.006,
      'aggregate:#b09a7b',
      gravelUV
    )
}

const bronze = {
  core: ['#9c8f68', '#977966', '#8e8759'],
  tints: ['#e79c95', '#d7927f', '#a3b972', '#dac681'],
  sprays: 36,
  size: 0.38,
}

// The spring crown reaches towards the bicycles. Keep the low forks in
// the garden, with only the high tips spreading out over the lane.
function gardenBranches(k: Kit) {
  const rand = rng(193487649)
  const bark = '#675a46'
  const root: P3 = [12.9, 0, 3.41]
  const fork: P3 = [12.65, 2.41, 2.72]
  const boughs: [P3, P3][] = [
    [
      [11.65, 3.13, 2.43],
      [10.74, 3.57, 2.76],
    ],
    [
      [11.91, 3.05, 2.16],
      [11.35, 3.84, 1.78],
    ],
    [
      [12.47, 3.28, 1.91],
      [12.19, 3.39, 1.72],
    ],
    [
      [12.84, 4.31, 1.72],
      [13.3, 4.36, 0.55],
    ],
    [
      [13.54, 3.18, 2.17],
      [14.23, 3.87, 1.68],
    ],
    [
      [13.82, 2.86, 2.48],
      [14.83, 3.31, 1.84],
    ],
  ]
  k.rod(...root, ...fork, 0.047, bark, 6)
  for (const [joint, tip] of boughs) {
    k.rod(...fork, ...joint, 0.029, bark, 5)
    k.rod(...joint, ...tip, 0.018, bark, 5)
    for (let j = 0; j < 7; j++) {
      const t = (j + rand()) / 7
      const base = joint.map((p, i) => p + (tip[i] - p) * t) as P3
      const x = base[0] + rand(0.8) - 0.4
      const y = base[1] + 0.09 + rand(0.23)
      const z = base[2] + rand(0.43) - 0.19
      k.rod(...base, x, y, z, 0.011, bark, 4)
      for (let n = 0; n < 11; n++) {
        const angle = n * 2.4 + rand()
        const a = Math.cos(angle),
          b = Math.sin(angle)
        const reach = 0.23 + rand(0.39)
        const up = 0.26 + rand(0.6)
        leafCard(
          k,
          (u, v) => [
            x + reach * (a * v - b * u * 0.23),
            y + reach * (up * v + 0.11 * u),
            z + reach * (b * v + a * u * 0.23),
          ],
          ['#cfcc72', '#a5b952', '#cdf08e'][n % 3],
          [0.86, 1.76]
        )
      }
    }
  }
}

// Dark shoots hang over the near ironwork. Keep the lowest leaves
// against the brickwork and leave the gravel and bicycle grips clear.
function trailingLeaves(k: Kit) {
  const rand = rng(161910751)
  for (let j = 0; j < 26; j++) {
    const s = 4.56 + (j + rand()) * 0.087
    const top = 1.42 + rand(0.34)
    const low = 0.46 + rand(0.32) + (s - 4.56) * 0.15
    const x = s + rand(0.2) - 0.1
    k.rod(s, top, 1.43, x, low, 1.18, 0.006, '#59422e', 4)
    for (let i = 0; i < 15; i++) {
      const t = (i + rand()) / 15
      // Fan out in the plane of the hedge, including on the shaded underside.
      const angle = rand(2 * Math.PI)
      const reach = 0.13 + rand(0.12)
      const dx = Math.cos(angle) * reach
      const dy = Math.sin(angle) * reach
      const out = 0.025 + rand(0.055)
      leafCard(
        k,
        (u, v) => [
          s + (x - s) * t + dx * v - dy * u * 0.24,
          top + (low - top) * t + dy * v + dx * u * 0.24,
          1.43 - t * 0.25 - v * out,
        ],
        bronze.core[Math.floor(rand(bronze.core.length))],
        [0.58, 0.94]
      )
    }
  }
}

export default {
  ribbon(k, _way, i, { point }) {
    // Light, loose chips along the lane. Let the worn surface reach
    // the wall on the right and the hedge on the left, without a kerb.
    const edge = (t: number, l: number, r: number) => [point(t, l, -0.015), point(t, r, -0.015)]
    const row = i
      ? [edge(0, -3.03, 2.74), edge(1, -2.89, 1.46)]
      : [edge(0, -2.95, 2.95), edge(0.16, -3.09, 1.42), edge(0.72, -2.85, 1.42), edge(1, -3.03, 2.74)]
    const uv = ([x, , z]: P3) => gravelUV([x, z])
    const finish = 'looseGravel:#d4bd96'
    for (let j = 1; j < row.length; j++) {
      const [a, b] = row[j - 1]
      const [d, c] = row[j]
      k.tri(a, b, c, finish, [uv(a), uv(b), uv(c)])
      k.tri(a, c, d, finish, [uv(a), uv(c), uv(d)])
    }
  },
  *paint(k) {
    dressBay(k, 'w193487649')
    dressBay(k, 'w161910751')
    yield
    gardenWall(k)
    terrain(k, () => leafDrift(k, [lane(12.71, 1.27), lane(4.32, 1.27)], 0.48, -0.009, '#987444'))
    yield
    for (const [i, { at, angle, colour }] of cycles.entries()) {
      const turn = angle + (i % 2 ? Math.PI / 2 : -Math.PI / 2)
      rigid(k, k.ground(...at), () => k.at(at[0], -0.009, at[1], turn, () => bicycle(k, colour, false)))
      yield
    }
    const [east, north] = lane(0, 0)
    rigid(k, k.ground(...lane(12.9, 3.41)), () => k.at(east, 0, north, yaw, () => gardenBranches(k)))
    yield
    thicket(k, [lane(8.11, 1.88), lane(4.58, 1.91)], 0.97, 1.88, bronze)
    rigid(k, k.ground(...lane(5.76, 1.39)), () => k.at(east, 0, north, yaw, () => trailingLeaves(k)))
    for (const [s, h] of [
      [5.21, 2.05],
      [6.64, 2.19],
      [8.38, 2.01],
      [10.76, 2.33],
      [11.98, 2.28],
    ]) {
      const [x, z] = lane(s, 2.38)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], 1.73, h, foliage('#839837'), { seed: s, cards: 146, size: 0.39 })
      )
    }
    yield
    thicket(k, [shrubs[1], shrubs[0]], 1.17, 2.36, { sprays: 14, size: 0.44 })
    const [x, z] = lane(16.59, 2.85)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 3.13, 4.3, foliage('#617835'), { cards: 277, size: 0.56 })
    )
    yield
    thicket(k, south, 0.64, 1.73, { rough: 0.09, sprays: 8, size: 0.4 })
  },
} satisfies Place
