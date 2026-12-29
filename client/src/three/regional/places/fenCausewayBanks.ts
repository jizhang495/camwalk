import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import plan, { nearTree } from './plans/fenCausewayBanks'

// Looking across w169783540 from Sheep's Green, 21 May 2022.
// Roy Hughes, https://www.geograph.org.uk/photo/7179880
// Approximate the broken fringe of sedges below the darker thickets.
// Follow the bank vertices in increasing Z, stopping before the two
// abutments and leaving the near corner of the meadow open.
const westBank: Vec2[] = [
  [49.09, 738.6],
  [48.97, 741.63],
  [44.91, 753.17],
  [43.44, 757.35],
]
const eastBank: Vec2[] = [
  [66.43, 742.85],
  [66.53, 747.74],
  [63.41, 753],
]

// The straight wall seen through the arch is the east bank at the far
// side of the crossing, not a face of the bridge. Leave its return clear.
const northBank: Vec2[] = [
  [65.26, 704.1],
  [65.94, 722.7],
]
type Point = [number, number, number]

// Mixed fine grasses and low runners splay from separate roots. Let the
// outer blades lean out over the bank but keep their feet in the turf.
function groundCover(
  k: Kit,
  x: number,
  z: number,
  width: number,
  height: number,
  seed: number,
  tint = '#668342'
) {
  const rand = rng(Math.round(seed * 1000))
  const leaves = foliage(tint)
  for (let i = 0; i < 18; i++) {
    const a = i * 2.4 + rand(0.65)
    const c = Math.cos(a)
    const s = Math.sin(a)
    const spread = Math.sqrt((i + rand()) / 18)
    const u = x + c * width * 0.46 * spread
    const v = z + s * width * 0.41 * spread
    const y = k.ground(u, v) - 0.056
    const h = height * (0.49 + rand(0.48)) * (1 - spread * 0.48)
    const reach = 0.16 + rand(0.29)
    clump(k, [u, y, v], h, reach, rand() < 0.44 ? '#7b9248' : '#556c3c', { seed: a, cards: 2 })
    leafCard(
      k,
      (p, q) => [
        u + c * reach * q - s * 0.094 * p,
        y + h * 0.77 * q + 0.056 * p,
        v + s * reach * q + c * 0.094 * p,
      ],
      leaves.tints[i % 4],
      [0.68, 0.97]
    )
  }
}

function fringe(k: Kit, line: Vec2[], side: number) {
  const rand = rng(Math.round(7179880 + line[0][1]))
  const trails = foliage('#67813c')
  const moss = foliage('#4e652e')
  let previous: Point[] | undefined
  let distance = 0
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[i - 1]
    const [x, z] = line[i]
    const length = Math.hypot(x - a, z - b)
    const dx = (x - a) / length
    const dz = (z - b) / length
    const nx = side * dz
    const nz = -side * dx
    // Short irregular skirts of trailing growth, with dark roots where
    // the bank meets the water. The mapped edge, ground and guards stay
    // in place. Only the outermost leaves hang over the rubble face.
    const n = Math.ceil(length / 0.49)
    for (let j = i === 1 ? 0 : 1; j <= n; j++) {
      const s = (j * length) / n
      const u = a + s * dx
      const v = b + s * dz
      const y = k.ground(u, v)
      const density = 0.76 + 0.19 * Math.sin(v * 1.31) + 0.23 * Math.cos(u * 2.2)
      // Share the section at each bend. Sink both exposed ends into the
      // bank over the last two metres.
      const taper = Math.min(1, i === 1 ? s / 2 : 1, i === line.length - 1 ? (length - s) / 2 : 1)
      const fade = taper * taper * (3 - 2 * taper)
      const rise = (0.08 + rand(0.12)) * density
      const apron = (0.08 + rand(0.12)) * fade
      const inset = 0.095 * (1 - fade)
      const point = (inland: number, h: number, along = 0): Point => [
        u + nx * inland + dx * along,
        h,
        v + nz * inland + dz * along,
      ]
      const strip = [
        point(0.58 + rand(0.19), y - 0.12),
        point(0.22, y + rise * fade - inset),
        point(inset - apron, y - 0.11),
        point(inset - fade * (0.07 + rand(0.08)), y * (0.32 + rand(0.37))),
        point(
          inset - 0.026 * fade,
          Math.max(0.02, Math.min(y * 0.25, y * (0.58 - density * 0.55) + rand(0.12)))
        ),
      ]
      if (previous) {
        const start = distance
        distance += length / n
        let down = 0
        for (let t = 1; t < strip.length; t++) {
          const p = strip[t - 1]
          const q = strip[t]
          const next = down + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])
          const finish = t < 3 ? trails.core : moss.core
          const low = 1.16 - t * 0.18
          k.tri(
            previous[t - 1],
            p,
            q,
            finish,
            [
              [start, down],
              [distance, down],
              [distance, next],
            ],
            [low + 0.18, low + 0.18, low]
          )
          k.tri(
            previous[t - 1],
            q,
            previous[t],
            finish,
            [
              [start, down],
              [distance, next],
              [start, next],
            ],
            [low + 0.18, low, low]
          )
          down = next
        }
      }
      previous = strip
      if (j === 0 || j === n || fade < 0.3) continue
      // Irregular low brambles join the grass to the trailing leaves.
      if (j % 3 === 1) {
        const [p, , q] = point(0.78 + rand(0.26), y, rand(0.39) - 0.19)
        groundCover(k, p, q, 1.45, (0.51 + rand(0.6)) * density * fade, v)
      }
      for (let t = 0; t < 9; t++) {
        const top = y + rise * rand() - rand(0.76) * y
        const angle = rand(2.46) - 1.23
        const along = Math.sin(angle)
        const down = Math.cos(angle)
        const reach = Math.min(top - 0.042, 0.32 + rand(0.55)) * fade
        const start = rand(0.56) - 0.28
        const width = 0.08 + rand(0.09)
        leafCard(
          k,
          (p, q) =>
            point(
              -apron - 0.12 * q,
              top - reach * down * q + along * p * width,
              start + reach * along * q + down * p * width
            ),
          (t % 3 ? trails : moss).tints[t % 4],
          [0.91, 0.82]
        )
      }
    }
  }
}

// A low, fine fork above the camera. Grow sprays from the twig itself
// so that the leaves remain attached when seen against the sky.
function lowFork(k: Kit) {
  const rand = rng(7179880)
  const { tints } = foliage('#809949')
  function limb(a: Point, b: Point, radius: number, sprays: number) {
    k.rod(...a, ...b, radius, '#544734', 5)
    for (let j = 0; j < sprays; j++) {
      const t = (j + rand()) / sprays
      const turn = j * 2.4 + rand(0.61)
      const reach = 0.19 + rand(0.33)
      const dx = Math.cos(turn) * reach
      const dz = Math.sin(turn) * reach
      const drop = rand(0.68) - 0.19
      leafCard(
        k,
        (u, v) => [
          a[0] + (b[0] - a[0]) * t + dx * v - dz * u * 0.15,
          a[1] + (b[1] - a[1]) * t - drop * v + 0.046 * u,
          a[2] + (b[2] - a[2]) * t + dz * v + dx * u * 0.15,
        ],
        tints[j % 4],
        [0.93, 1.16]
      )
    }
  }
  const root: Point = [0.28, 5.25, 0.25]
  const bend: Point = [2.24, 5.22, -0.61]
  const fork: Point = [3.35, 5.04, -0.32]
  const end: Point = [4.86, 4.79, 0.69]
  limb(root, bend, 0.065, 29)
  limb(bend, fork, 0.041, 18)
  limb(bend, [2.78, 4.24, -1.85], 0.017, 27)
  limb(fork, [4.28, 4.08, -1.51], 0.022, 32)
  limb(fork, end, 0.024, 29)
  limb(end, [5.41, 3.85, 1.48], 0.014, 29)
  limb(end, [5.86, 4.61, 0.29], 0.013, 20)
  limb(end, [5.72, 4.1, -0.83], 0.011, 23)
}

// Side branches below the sparse upper crowns. Offsets follow the lean
// of the corresponding surveyed stems. Keep the north footway open.
function sideBranches(k: Kit) {
  const rand = rng(7179881)
  function branch(x: number, z: number, root: Point, ends: Point[], tint: string) {
    const leaves = foliage(tint)
    const y = k.ground(x, z)
    for (const [u, h, v] of ends) {
      const r = 1.77 + rand(0.68)
      const rise = r * (0.71 + rand(0.23))
      k.rod(x + root[0], y + root[1], z + root[2], x + u, y + h, z + v, 0.068, '#514632', 5)
      k.ball(x + u, y + h, z + v, r * 0.62, rise * 0.64, r * 0.61, leaves.core)
      // Twist each spray in the tangent plane. A mix of rising and
      // pendant tips breaks up the bright parallel stripes in the shade.
      for (let i = 0; i < 124; i++) {
        const t = (i + rand()) / 62 - 1
        const flat = Math.sqrt(1 - t * t)
        const a = i * 2.4 + rand(0.8)
        const c = Math.cos(a)
        const s = Math.sin(a)
        const turn = rand(4.6) - 2.3
        const roll = Math.sin(turn)
        const pitch = Math.cos(turn)
        const reach = 0.36 + rand(0.31)
        const lift = 0.19 + rand(0.16)
        const light = (leaves.light ?? 1) * (0.92 + 0.14 * t + rand(0.12))
        leafCard(
          k,
          (p, q) => {
            const along = reach * (q - 0.31)
            const side = reach * 0.22 * p
            const across = roll * along + pitch * side
            const up = pitch * along - roll * side
            const depth = 0.57 + q * lift
            const out = flat * depth - t * up
            return [
              x + u + r * (c * out - s * across),
              y + h + rise * (t * depth + flat * up),
              z + v + r * (s * out + c * across),
            ]
          },
          leaves.tints[i % 4],
          [light * 0.78, light]
        )
      }
    }
  }
  branch(
    67.2,
    713.8,
    [-0.37, 4.25, 0],
    [
      [-2.43, 6.14, -0.34],
      [0.76, 7.03, 1.62],
    ],
    '#819c4d'
  )
  branch(
    68.9,
    720.2,
    [-0.13, 4, 0.39],
    [
      [-1.83, 5.65, -0.87],
      [1.92, 7.1, 0.23],
    ],
    '#688945'
  )
  branch(
    75.6,
    719.4,
    [0.06, 3.87, -0.21],
    [
      [-2.07, 5.11, -0.11],
      [1.58, 5.63, 1.04],
    ],
    '#8da453'
  )
  branch(
    82.3,
    726.7,
    [0.5, 4.65, -0.17],
    [
      [-2.95, 6.46, -1.87],
      [2.27, 7.79, -1.42],
    ],
    '#648140'
  )
  branch(
    69,
    742.6,
    [-0.14, 4.06, -0.1],
    [
      [-1.33, 6.25, 1.92],
      [2.67, 5.84, 2.14],
    ],
    '#648643'
  )
  branch(
    67.8,
    749.3,
    [0.16, 4.49, 0.05],
    [
      [1.92, 6.24, -2.48],
      [-0.31, 4.72, 2.35],
    ],
    '#56753b'
  )
}

export default {
  *paint(k) {
    for (const [id, line, depth, height] of plan.walls) {
      const west = id === 'west'
      thicket(k, line, depth, height, {
        core: west ? ['#486734', '#476933', '#546b3e'] : ['#40572b', '#4f6a3e', '#435937'],
        tints: west ? ['#87a761', '#a0b86f', '#799f4f'] : ['#719749', '#799159', '#94a75d'],
        rough: 0.21,
        sprays: 9,
        size: 0.81,
      })
      yield
    }
    // Taller rounded heads above the west thicket. The eastern fringe
    // falls away towards the parapet and the orange fitting.
    const heads = [
      [43.42, 742.36, 2.64, 4.38, '#729442'],
      [45.75, 740.53, 3.67, 5.86, '#5a7d35'],
      [46.99, 741.93, 2.27, 1.28, '#859c4a'],
      [43.28, 744.21, 3.76, 1.66, '#657f33'],
      [45.47, 744.34, 3.12, 1.09, '#769343'],
      [42.46, 746.39, 3.04, 1.24, '#6c8d3b'],
      [44.17, 747.82, 3.54, 1.07, '#729138'],
      [43.31, 750.3, 2.05, 0.72, '#7e9d51'],
      [42.48, 755.92, 1.73, 0.65, '#53743d'],
      [41.64, 757.1, 2.12, 0.86, '#4c6a34'],
      [41.97, 758.26, 1.18, 0.74, '#607d40'],
      [67.48, 743.58, 1.43, 1.37, '#7e993f'],
      [68.71, 745.85, 2.96, 3.45, '#6d8d48'],
      [68.17, 748.6, 2.58, 2.62, '#7f974c'],
    ] as const
    absolute(k, () => {
      for (const [x, z, w, h, tint] of heads) {
        if (h < 1.7) groundCover(k, x, z, w, h, z, tint)
        else
          leafyShrub(k, [x, k.ground(x, z) - 0.08, z], w, h, foliage(tint), {
            seed: z,
            size: Math.min(0.84, 0.34 + h * 0.15),
            cards: Math.round(37 * h + w * 17),
          })
      }
    })
    yield
    absolute(k, () => fringe(k, westBank, -1))
    yield
    absolute(k, () => fringe(k, eastBank, 1))
    yield
    absolute(k, () => fringe(k, northBank, 1))
    yield
    absolute(k, () => sideBranches(k))
    yield
    const [x, z] = nearTree
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => lowFork(k)))
  },
} satisfies Place
