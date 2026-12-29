import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane } from '../regional/conduitShell'
import {
  arc,
  archway,
  band,
  deck,
  downpipe,
  face,
  fronted,
  hipped,
  leaf,
  sash,
  strip,
  wall,
} from '../regional/trumpingtonRowParts'
import { even, like, part, ranks } from '../regional/unionRoadParts'
import { opening, panel, type Opening } from './botolphMasonry'
import { polarWest } from './polarMuseum'
import type { BuildingDetail } from './types'

// The Scott Polar Research Institute. Herbert Baker built the block at the street in
// 1933 to 1934, listed at Grade II. The brick block behind it is of 1966 to 1968 and the
// round library tower beside it of 1998.
// https://historicengland.org.uk/listing/the-list/list-entry/1268369
// Seen: the front in https://www.geograph.org.uk/photo/4982798 of 12 March 2016 and
// https://www.cambridge2000.com/cambridge2000/html/0004/P4090678.html of 9 April 2000, the
// west entrance in https://www.geograph.org.uk/photo/8315105 of 9 May 2026.
// Measured: roofs and parts from the Environment Agency 1 m height survey flown on 11
// December 2019. The front was scaled from the photographs between its surveyed ends.
// Estimated: the backs, the windows of the rear block and the glazing of the tower.
const brick = like('gault:#b19b7c:#b6a588:0.62'),
  brown = like('gault:#aa9078:#bba890:0.72'),
  stone = 'portland:#e0cfa8',
  white = '#eeebe2',
  course = like('gault:#a3845e'),
  tiles = 'slate:#6d6056'
const cornice = 7,
  rail = 8.15

/** Turned balusters between a plinth and a coping. */
function balustrade(k: Kit, l: number, r: number) {
  band(k, [l, r], [7.22, 7.4], 0.06, stone, 0.22)
  band(k, [l, r], [rail - 0.16, rail], 0.1, stone, 0.26)
  const n = Math.max(1, Math.round((r - l) / 0.36))
  for (const x of even(l, r, n)) {
    k.cyl(x, 7.58, -0.08, 0.049, 0.122, 0.36, stone, 6)
    k.cyl(x, 7.875, -0.08, 0.049, 0.122, 0.23, stone, 6, Math.PI)
  }
}
const post = (k: Kit, x: number, w = 0.6) =>
  k.box(x, (7.2 + rail) / 2 + 0.02, -0.08, w, rail - 7.2, 0.36, stone)

/** Long and short stones up a corner. */
function quoins(k: Kit, x: number, inward: number) {
  for (let i = 0; i < 14; i++) {
    const w = i % 2 ? 0.42 : 0.72
    panel(k, x + (inward * w) / 2, 0.28 + i * 0.48, 0.016, w, 0.46, stone)
  }
}
const tall = { across: 4, up: 3, frame: white, glass: 'glass:#5d696c', sill: stone }
const pair = (xs: number[], w = 1.15) =>
  ranks(xs, w, [
    [1.05, 3.45],
    [4.75, 6.65],
  ])

/** A dark outer lining around the pale sashes. */
function oldSash(k: Kit, o: Opening) {
  const { x, w, head, sill } = o
  const lining = 'enamel:#485053'
  sash(k, o, tall)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 + 0.021), (head + sill) / 2, -0.016, 0.072, head - sill, 0.105, lining)
  k.box(x, head + 0.027, -0.016, w + 0.114, 0.068, 0.105, lining)
  k.box(x, sill - 0.111, 0.049, w + 0.112, 0.042, 0.113, 'portland:#b69e7f')
}

function eaves(k: Kit, l: number, r: number) {
  band(k, [l, r], [cornice - 0.12, 7.22], 0.197, stone)
  band(k, [l, r], [6.806, 6.886], 0.118, 'portland:#ba9c79')
  band(k, [l, r], [7.155, 7.228], 0.276, 'portland:#d6bc97')
  band(k, [l, r], [7.228, 7.261], 0.274, 'metal:#84857a')
}

/** Large window under a round head, with a deep stone frame and a carved keystone. */
function arched(k: Kit, x: number) {
  const { hole, draw } = archway(x, 2, 0.95, 3.95, 0.24)
  draw(k, brick, stone, undefined, stone, 0.34)
  const z = -hole.depth
  // Four lights by four below the fan. The two curved bars meet the
  // radial leading in the head, behind a rolled stone archivolt.
  panel(k, x, 2.45, z, 2, 3, 'glass:#748188', 0.46, 1.23)
  for (let i = 1; i < 4; i++) {
    panel(k, x + (i / 4 - 0.5) * 1.87, 2.45, z + 0.03, 0.033, 3, white)
    k.box(x, 0.95 + i * 0.75, z + 0.043, 1.884, i === 2 ? 0.053 : 0.036, 0.041, white)
  }
  const rim = (r: number) => arc(x, 3.95, r, r, 0, 10)
  strip(k, rim(0.678), rim(0.71), z + 0.039, white)
  strip(k, rim(1.083), rim(1.219), 0.018, 'portland:#b49672')
  const roll = rim(1.247)
  for (let i = 1; i < roll.length; i++) k.rod(...roll[i - 1], 0.034, ...roll[i], 0.034, 0.055, stone, 6)
  for (const s of [-1, 1]) band(k, [x + s * 1.17 - 0.17, x + s * 1.17 + 0.17], [0.2, 3.95], 0.02, stone)
  band(k, [x - 1.4, x + 1.4], [0.8, 0.95], 0.1, stone)
  k.box(x, 5.2, 0.081, 0.294, 0.574, 0.206, stone)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.17, 3.981, 0.052, 0.442, 0.137, 0.183, stone)
    k.ball(x + s * 0.106, 5.407, 0.202, 0.101, 0.164, 0.083, 'portland:#c5af87')
  }
  k.box(x, 5.28, 0.2, 0.102, 0.498, 0.118, stone, 0.248)
}

function entrance(k: Kit, x: number, step: number) {
  // Recess the closed leaves in the brick opening. Keep the original
  // top tread and jamb axis on the path from Lensfield Road.
  panel(k, x, 1.688, -0.5, 1.5, 2.736, '#30251e')
  for (const s of [-1, 1]) {
    const u = x + s * 0.87
    k.box(u, 1.703, 0.029, 0.244, 2.83, 0.17, stone)
    k.box(x + s * 0.764, 1.692, 0.126, 0.069, 2.75, 0.076, 'portland:#d7bd94')
    k.box(x + s * 0.704, 1.663, -0.394, 0.09, 2.686, 0.162, 'weatheredOak:#633626')
    leaf(k, x + s * 0.336, 0.344, -0.467, 0.657, 2.583, 'weatheredOak:#824830', [0.3, 0.4, 0.3])
  }
  k.box(x, 3.121, 0.062, 1.983, 0.144, 0.203, stone)
  k.box(x, 3.284, 0.093, 2.045, 0.185, 0.242, 'portland:#bca27e')
  k.box(x, 3.417, 0.136, 2.273, 0.092, 0.326, stone)
  k.box(x, 3.481, 0.156, 2.346, 0.054, 0.364, 'portland:#ceb38d')
  // Bust in a round frame over the door
  const round = (r: number, z: number, finish: string) => {
    const curve = arc(x, 5, r, r, 0, 12)
    const low = arc(x, 5, r, r, 0, 12).map(([u, v]): Vec2 => [u, 10 - v])
    strip(k, low, curve, z, finish)
  }
  round(0.658, 0.021, stone)
  round(0.499, 0.036, '#554838')
  const bronze = 'metal:#758880'
  for (let i = 0; i < 20; i++) {
    const a = ((i + 0.5) * Math.PI) / 10
    k.box(x + 0.566 * Math.sin(a), 5 + 0.566 * Math.cos(a), 0.065, 0.184, 0.069, 0.105, stone, 0, 0, -a)
  }
  k.ball(x, 4.751, 0.124, 0.288, 0.187, 0.147, bronze)
  k.ball(x, 5.103, 0.165, 0.151, 0.19, 0.162, bronze)
  k.cyl(x, 4.925, 0.169, 0.087, 0.131, 0.179, bronze, 8)
  k.ball(x, 5.041, 0.313, 0.033, 0.052, 0.038, bronze)
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.284, 4.787, 0.138, x + s * 0.082, 4.875, 0.163, 0.083, bronze, 6)
    k.rod(x, 4.664, 0.263, x + s * 0.151, 4.894, 0.217, 0.035, 'metal:#9baca3', 6)
    k.ball(x + s * 0.148, 5.044, 0.18, 0.022, 0.049, 0.037, bronze)
  }
  k.cyl(x, 4.566, 0.123, 0.087, 0.131, 0.133, bronze, 8)
  k.box(x, 4.419, 0.072, 0.423, 0.092, 0.232, stone)
  k.box(x, 4.279, 0.047, 0.217, 0.208, 0.164, 'portland:#d6b991')
  // Three stone steps with a steel rail on both sides
  for (let i = 0; i < 3; i++) {
    const top = 0.32 - i * 0.14
    k.box(
      x,
      (top + step - 0.2) / 2,
      0.5 + i * 0.36,
      3 + i * 0.5,
      top - step + 0.2,
      1 - i * 0.02,
      'portland:#dcd0b6'
    )
  }
  for (const s of [-1, 1]) {
    const u = x + s * 1.35
    k.rod(u, 1.25, 0.25, u, 0.95, 1.6, 0.022, 'metal:#a9adad', 6)
    k.rod(u, 0.789, 0.25, u, 0.489, 1.6, 0.018, 'metal:#a9adad', 6)
    for (const [z, y] of [
      [0.25, 1.25],
      [1.6, 0.95],
    ])
      k.rod(u, 0, z, u, y, z, 0.02, 'metal:#a9adad', 6)
  }
}

/** Small window with a hipped roof of its own on the main slope. */
function dormer(k: Kit, x: number) {
  k.at(x, 0, -1.15, 0, () => {
    k.box(0, 8.75, -0.9, 1.5, 1.4, 1.8, tiles)
    panel(k, 0, 8.8, 0.012, 1.3, 1.2, white)
    panel(k, 0, 8.8, 0.02, 1.14, 1.04, 'glass:#46535c')
    for (const u of [-0.28, 0, 0.28]) panel(k, u, 8.8, 0.03, 0.04, 1.04, white)
    panel(k, 0, 8.95, 0.032, 1.14, 0.04, white)
    const [l, r, z, y] = [-0.95, 0.95, 0.24, 9.42]
    plane(
      k,
      [
        [l, y, z],
        [r, y, z],
        [0, 10.35, -0.9],
      ],
      tiles
    )
    plane(
      k,
      [
        [r, y, z],
        [r, y, -2],
        [0, 10.35, -2],
        [0, 10.35, -0.9],
      ],
      tiles
    )
    plane(
      k,
      [
        [l, y, -2],
        [l, y, z],
        [0, 10.35, -0.9],
        [0, 10.35, -2],
      ],
      tiles
    )
    k.box(0, y - 0.03, -0.35, 1.86, 0.06, 1.2, 'metal:#777369')
  })
}

const model: BuildingDetail = {
  id: 'w8115699',
  name: 'Scott Polar Research Institute',
  view: [588, 603.5, 597, 613.5, 5],
  wall: brick,
  roof: tiles,
  eaves: cornice,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 26) return false
    fronted(k, site, 24, (ring, grade) => {
      const w = ring[25][0],
        deep = 12,
        mid = w / 2
      const front: Vec2 = [0, 0],
        far: Vec2 = [w, 0]
      // The street front
      const side = [2.9, w - 2.9]
      const windows = pair(side, 1.4)
      const lights = [mid - 3.35, mid + 3.35]
      wall(
        k,
        [0, w],
        [-0.6, cornice + 0.2],
        brick,
        [
          ...windows,
          ...lights.map((x) => archway(x, 2, 0.95, 3.95, 0.24).hole),
          opening(mid, 1.5, 0.32, 3.056, 0.5),
        ],
        stone
      )
      for (const o of windows) oldSash(k, o)
      for (const x of lights) arched(k, x)
      entrance(k, mid, Math.min(0, grade(mid, 1.2)))
      for (const [l, r] of [
        [0, 5.6],
        [w - 5.6, w],
      ])
        band(k, [l, r], [3.95, 4.2], 0.06, stone)
      for (const x of [5.6, w - 5.6]) quoins(k, x, x < mid ? 1 : -1)
      for (const [l, r] of [
        [5.6, lights[0] - 1.34],
        [lights[0] + 1.34, lights[1] - 1.34],
        [lights[1] + 1.34, w - 5.6],
      ])
        band(k, [l, r], [3.992, 4.169], 0.072, stone)
      band(k, [5.6, w - 5.6], [7.2, rail], 0.1, stone, 0.26)
      // Use the whole stone face. Mip-filtered serifs stay visible from the pavement.
      k.sign(mid, 7.683, 0.111, w - 11.2, 0.818, 'QVAESIVIT ARCANA POLI VIDET DEI', '#b19a79', '#604f40', 0, {
        font: 'Georgia, serif',
        weight: 500,
        height: 0.565,
        border: false,
        tracking: 0.08,
      })
      band(k, [5.38, w - 5.38], [8.084, rail], 0.151, 'metal:#77756b', 0.28)
      for (const x of [5.5, w - 5.5]) post(k, x, 0.218)
      balustrade(k, 0.5, 5.4)
      balustrade(k, w - 5.4, w - 0.5)
      for (const x of [0.2, w - 0.2]) post(k, x)
      for (const [l, r] of [[-0.08, w + 0.08]]) {
        band(k, [l, mid - 0.75], [-0.6, 0.62], 0.07, stone)
        band(k, [mid + 0.75, r], [-0.6, 0.62], 0.07, stone)
        eaves(k, l, r)
      }
      for (const x of [0, w]) quoins(k, x, x ? -1 : 1)
      // The tall middle light on the east end interrupts the string course.
      for (const [p, q, seen] of [
        [far, [w, -deep], 0],
        [[0, -deep], front, 1],
      ] as [Vec2, Vec2, number][])
        face(k, p, q, (d) => {
          const middle = 5.1
          const holes = seen
            ? [...pair([2.2, 8.2], 1.29), opening(middle, 1.34, 3.31, 6.65, 0.14)]
            : pair([2.2, middle, 8.2], 1.1)
          wall(k, [0, d], [-0.6, cornice + 0.2], brick, holes, stone)
          for (const o of holes) oldSash(k, o)
          band(k, [0, d], [-0.6, 0.62], 0.07, stone)
          if (seen) {
            band(k, [0, middle - 0.73], [3.95, 4.2], 0.06, stone)
            band(k, [middle + 0.73, d], [3.95, 4.2], 0.06, stone)
            downpipe(k, d - 1.026, [0, 6.8])
          } else band(k, [0, d], [3.95, 4.2], 0.06, stone)
          eaves(k, 0, d)
          quoins(k, seen ? d : 0, seen ? -1 : 1)
          quoins(k, seen ? 0 : d, seen ? 1 : -1)
          balustrade(k, 0.4, d - 0.4)
          for (const x of [0.2, d - 0.2]) post(k, x)
          downpipe(k, seen ? 0.95 : d - 0.95, [0, 6.8])
          downpipe(k, seen ? 6.7 : d - 6.7, [0, 6.8])
        })
      // A pair of sashes turns the corner towards the boat, just
      // visible behind the tree. Stop the string at the newer link.
      face(k, [w, -deep], [0, -deep], (d) => {
        const holes = pair([2.19], 1.25)
        wall(k, [0, d], [-0.6, rail], brick, holes, stone)
        for (const o of holes) oldSash(k, o)
        for (const [lo, hi] of [
          [-0.6, 0.62],
          [3.95, 4.2],
          [6.88, 7.22],
        ])
          band(k, [0, d - 17.1], [lo, hi], hi > 7 ? 0.24 : 0.066, stone)
        quoins(k, 0, 1)
      })
      deck(k, [front, [0, -deep], [w, -deep], far], 7.2, 'metal:#8c9092')
      const [l, r, a, b] = [0.75, w - 0.75, -0.75, 0.75 - deep]
      hipped(
        k,
        [
          [l, b],
          [l, a],
          [r, a],
          [r, b],
        ],
        [
          [l + 4.4, -deep / 2],
          [r - 4.4, -deep / 2],
        ],
        [7.25, 11.4],
        tiles
      )
      for (const x of even(2.6, w - 2.6, 4)) dormer(k, x)
      for (const [x, z, yaw] of [
        [w, -deep / 2, Math.PI / 2],
        [0, -deep / 2, -Math.PI / 2],
      ])
        k.at(x, 0, z, yaw, () => [-1.6, 1.6].forEach((u) => dormer(k, u)))
      k.box(w - 6.5, 11.3, -deep / 2, 1.5, 1.5, 0.8, brick)

      // The link behind it with the way in from the west
      const link = 23
      part(k, {
        at: [1.4, 13.2, deep, link],
        top: 10.5,
        wall: 'metal:#d6d2bf',
        roof: 'matte:#777a79',
        coping: 'metal:#d8d5c6',
        front: false,
        back: false,
        right: (n) => ({ holes: ranks(even(0.3, n - 0.3, 5), 1.9, [[7.9, 9.9]], 0.06), look: { across: 1 } }),
        left: (n) => ({
          holes: ranks(even(0.6, n - 0.6, 3), 2.4, [
            [1, 3.2],
            [4.6, 6.8],
            [8, 9.8],
          ]),
        }),
      })
      // Its front stands over the roof of the older building.
      face(k, [1.4, -deep], [13.2, -deep], (n) => {
        wall(k, [0, n], [rail - 0.02, 10.5], 'metal:#d6d2bf')
        k.box(n / 2, 10.53, -0.12, n + 0.12, 0.16, 0.36, 'metal:#d8d5c6')
      })
      // Meet the west landing 0.60 m above the local court. Sample in
      // the building frame before turning to face the boat.
      const landing = grade(17.1, -20.1) + 0.6
      face(k, [17.1, -deep], [17.1, -link], (n) => polarWest(k, n, landing))
      deck(
        k,
        [
          [13.2, -deep],
          [13.2, -link],
          [17.1, -link],
          [17.1, -deep],
        ],
        7.45,
        'metal:#a5a9a8'
      )

      // Rear block of brown brick
      const plain = { across: 1, bars: [0.3], frame: '#5c5f5d', glass: 'glass:#3f494f' }
      const small = [
        [1.1, 2.6],
        [4.4, 6],
        [7.8, 9.4],
      ] as Vec2[]
      part(k, {
        at: [-8.1, 25.3, 22.9, 35.2],
        foot: -1.4,
        top: 10.9,
        wall: brown,
        coping: 'metal:#b9b3a2',
        front: (n) => ({
          holes: ranks([26.8, 31], 0.75, small),
          look: { ...plain, sill: 'metal:#75746b' },
          more: () => {
            downpipe(k, n - 5, [0, 10.4])
            // Wall lights and small red bell on the court return.
            for (const x of [n - 5.85, n - 1.3]) {
              k.box(x, 4.71, 0.11, 0.063, 0.188, 0.241, 'metal:#898d87')
              k.box(x, 4.747, 0.296, 0.26, 0.091, 0.314, 'enamel:#c1c3b7', 0.26)
            }
            k.box(n - 1.33, 3.97, 0.063, 0.24, 0.257, 0.135, 'enamel:#803732')
            k.cyl(n - 1.33, 3.97, 0.154, 0.102, 0.102, 0.085, 'enamel:#ab352e', 12, Math.PI / 2)
          },
        }),
        right: (n) => ({
          // The first metal frame starts about 0.9 m from the ramp corner.
          holes: ranks([2.18, ...even(1.4, n - 1.4, 3).slice(1)], 2.6, [
            [0.9, 3.4],
            [4.3, 6.6],
            [7.5, 9.8],
          ]),
          look: { ...plain, across: 2, frame: 'enamel:#b9b6ab', bars: [0.32, 0.67], sill: 'metal:#75746b' },
        }),
        back: (n) => ({ holes: ranks(even(1.2, n - 1.2, 9), 1.8, small), look: { ...plain, across: 2 } }),
        left: (n) => ({ holes: ranks(even(1.2, n - 1.2, 3), 1.8, small), look: { ...plain, across: 2 } }),
      })

      // Library tower: a drum in bands of two bricks with one tall curved window
      const [cx, cz, r0, high] = [-2.9, -17.6, 4.25, 10.9]
      const n = 24
      const at = (i: number, y: number, out = 0): [number, number, number] => {
        const t = (i / n) * 2 * Math.PI
        return [cx + (r0 + out) * Math.sin(t), y, cz + (r0 + out) * Math.cos(t)]
      }
      const lift = 0.78,
        run = (2 * Math.PI * r0) / n
      for (let i = 0; i < n; i++) {
        const glazed = i === 21 || i === 22 || i === 23 || i === 0
        for (let j = -1; j < 14; j++) {
          const [low, top] = [j * lift, Math.min(high, (j + 1) * lift)]
          const finish = glazed && j > 1 && j < 12 ? 'glass:#4a5961' : j % 2 ? course : 'portland:#d6c6a2'
          const uv: Vec2[] = [
            [i * run, low],
            [(i + 1) * run, low],
            [(i + 1) * run, top],
            [i * run, top],
          ]
          const [a, b, c, d] = [at(i, low), at(i + 1, low), at(i + 1, top), at(i, top)]
          k.tri(a, b, c, finish, [uv[0], uv[1], uv[2]])
          k.tri(a, c, d, finish, [uv[0], uv[2], uv[3]])
        }
        const [p, q] = [at(i, high, 0.25), at(i + 1, high, 0.25)]
        k.rod(...p, ...q, 0.11, 'metal:#a4a8a8', 6)
        k.tri([cx, high + 0.7, cz], p, q, 'metal:#a4a8a8')
      }
      for (const i of [21, 22, 23, 24, 25])
        k.rod(...at(i, 2 * lift, 0.03), ...at(i, 12 * lift, 0.03), 0.03, white, 4)
      for (const y of [4.7, 7.8])
        for (const i of [21, 22, 23, 24]) k.rod(...at(i, y, 0.03), ...at(i + 1, y, 0.03), 0.03, white, 4)
      // Glazed neck between the tower and the link
      part(k, {
        at: [0.6, 1.5, 15.6, 19.4],
        top: 9.6,
        wall: 'glass:#5b6b72',
        roof: 'metal:#a4a8a8',
        right: false,
        left: false,
      })
    })
    return true
  },
}
export default model
