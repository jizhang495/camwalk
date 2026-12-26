import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, dim } from './homeFinish'
import { parkedCar } from './parking'
import { lightBicycle } from './stEdmundsCycles'
import { corner, hoops, hoopSpan, parked, rearWall, seats, turn, yardCar } from './sturtonYardPlan'
import { wall, type Site } from './gwydirParts'
import { steel } from './sturtonYardParts'

// New paving of The Courtyard: black tarmac with white bays, buff resin round
// it, steel hoops and four timber seats. Seen in the letting brochures named in
// sturtonYardParts.ts and set out from the measured floor plan. The mapped
// drive lies just below. Points are U and V of sturtonYardPlan.ts.
const tarmac = 'asphalt:#66676b',
  resin = 'aggregate:#ffdca6',
  paint = 'marking:#e4e3dc',
  edging = 'pavement:#d9d8d2'
const black: Vec2[][] = [
  [
    [14, 6.4],
    [14, 23.2],
    [24.9, 23.2],
    [24.9, 6.4],
  ],
  [
    [24.9, 6.4],
    [24.9, 16.1],
    [29.8, 16.1],
    [29.8, 6.4],
  ],
  [
    [24.9, 19.6],
    [24.9, 23.2],
    [31, 23.2],
    [37, 24],
    [45.9, 24],
    [45.9, 19.6],
  ],
  // Two bays between the south range and No. 11.
  [
    [30.6, 24.6],
    [30.6, 30.2],
    [38.66, 30.2],
    [38.66, 24.6],
  ],
]
const buff: Vec2[][] = [
  // Along the west range and into its corners.
  [
    [5.4, 5],
    [5.4, 24.6],
    [14, 24.6],
    [14, 5],
  ],
  [
    [14, 5],
    [14, 6.4],
    [31.5, 6.4],
    [31.5, 5],
  ],
  [
    [29.8, 6.4],
    [29.8, 16.1],
    [37.6, 16.1],
    [37.6, 6.4],
  ],
  [
    [24.9, 16.1],
    [24.9, 19.6],
    [45.4, 19.6],
    [45.4, 16.1],
  ],
  // Strip along the south range.
  [
    [14, 23.2],
    [14, 24.6],
    [38.6, 24.6],
    [38.6, 24],
    [37, 24],
    [31, 23.2],
  ],
]

type Stripe = [from: Vec2, to: Vec2, wide?: number]
const westBays = [6.5, 8.9, 11.25, 13.6, 16, 18.4, 20.8, 23.05].map(
  (v): Stripe => [
    [14.05, v],
    [18.85, v],
  ]
)
const southBays = [32.1, 34.95, 37.7].map(
  (u): Stripe => [
    [u, 24.75],
    [u, 29.7],
  ]
)
const eastBays = [8.9, 11.25, 13.7].map(
  (v): Stripe => [
    [24.95, v],
    [29.75, v],
  ]
)
/** Hatched strip beside the wide bay, as two rails with crosses between them. */
const hatch: Stripe[] = [
  [
    [23.75, 13.7],
    [23.75, 17.3],
  ],
  [
    [24.85, 13.7],
    [24.85, 16.1],
  ],
  [
    [23.75, 13.7],
    [24.95, 13.7],
  ],
  [
    [23.75, 17.3],
    [24.85, 17.3],
  ],
  ...[0, 1, 2].flatMap((i): Stripe[] => [
    [
      [23.75, 13.7 + i * 1.2],
      [24.85, 14.9 + i * 1.2],
    ],
    [
      [24.85, 13.7 + i * 1.2],
      [23.75, 14.9 + i * 1.2],
    ],
  ]),
]

/** Draw on the lie of the land, in the frame of the yard. */
export function onYard(k: Kit, draw: () => void) {
  k.at(corner[0], 0, corner[1], turn, () => terrain(k, draw))
}
function stripe(k: Kit, [[a, b], [c, d], wide = 0.1]: Stripe, y = 0.016, tint = paint) {
  const w = Math.hypot(c - a, d - b)
  k.box((a + c) / 2, y, (b + d) / 2, w, 0.008, wide, tint, 0, Math.atan2(b - d, c - a))
}
/** Seated figure of the wide bay, drawn from the east. */
function wheelchair(k: Kit, u: number, v: number) {
  const at = (x: number, y: number): Vec2 => [u - y, v + x]
  const line = (points: Vec2[], wide = 0.09) =>
    points.slice(1).forEach((p, i) => stripe(k, [at(...points[i]), at(...p), wide], 0.017))
  line([
    [-0.12, 0.52],
    [-0.06, 0.06],
    [0.26, 0.04],
    [0.4, -0.36],
    [0.52, -0.32],
  ])
  line([
    [-0.09, 0.26],
    [0.2, 0.26],
  ])
  line(
    Array.from({ length: 9 }, (_, i): Vec2 => {
      const t = 2.1 + i * 0.44
      return [0.02 + 0.34 * Math.cos(t), -0.18 + 0.34 * Math.sin(t)]
    }),
    0.075
  )
  const [a, b] = at(-0.13, 0.66)
  stripe(k, [[a - 0.07, b], [a + 0.07, b], 0.14], 0.017)
}

export function yardGround(k: Kit) {
  terrain(k, () => parkedCar(k, yardCar))
  onYard(k, () => {
    for (const ring of black) k.convexGround(ring, 0.004, tarmac)
    for (const ring of buff) k.convexGround(ring, 0.006, resin)
    for (const s of [...westBays, ...eastBays, ...southBays, ...hatch]) stripe(k, s)
    wheelchair(k, 27.6, 14.9)
    // Pale kerbs flush with the paving, and the slotted drain along the lane.
    const edges: Stripe[] = [
      [
        [24.9, 16.1],
        [29.8, 16.1],
      ],
      [
        [29.8, 6.4],
        [29.8, 16.1],
      ],
      [
        [24.9, 17.3],
        [24.9, 19.6],
      ],
      [
        [24.9, 19.6],
        [45.4, 19.6],
      ],
      [
        [31, 23.2],
        [37, 24],
      ],
    ]
    for (const [a, b] of edges) {
      const [dx, dz] = [b[0] - a[0], b[1] - a[1]],
        n = 0.05 / Math.hypot(dx, dz)
      k.convexGround(
        [
          [a[0] - dz * n, a[1] + dx * n],
          [b[0] - dz * n, b[1] + dx * n],
          [b[0] + dz * n, b[1] - dx * n],
          [a[0] + dz * n, a[1] - dx * n],
        ],
        0.012,
        edging
      )
    }
    k.convexGround(
      [
        [14, 23.13],
        [14, 23.29],
        [31, 23.29],
        [31, 23.13],
      ],
      0.013,
      'asphalt:#2f3033'
    )
    for (const [u, v] of [
      [26.8, 17],
      [12.4, 13.4],
    ])
      k.cyl(u, 0.006, v, 0.33, 0.33, 0.012, '#6b5b48', 14)
  })
}

const oak = '#c79a4a',
  frame = '#2c343a'
/** Bicycle hoops and seats. They stand level on the ground under their middle. */
export function yardSeats(k: Kit, s: Site) {
  const [north, south] = hoopSpan
  // Bicycles at three of the hoops, as in the brochures.
  for (const i of parked.at)
    k.at(hoops[i] + parked.side, s.grade(hoops[i], south), (north + south) / 2, Math.PI / 2, () => lightBicycle(k, i))
  // Rendered wall behind the two bays beside No. 11.
  const [a, b] = rearWall
  wall(k, s, [b[0], b[1] - 0.1], [a[0], a[1] - 0.1], { tops: 2.2, bands: [[99, coat('render:#aaa79f')]] })
  wall(k, s, [a[0], a[1] + 0.1], [b[0], b[1] + 0.1], { tops: 2.2, bands: [[99, coat('render:#aaa79f')]] })
  k.box((a[0] + b[0]) / 2, 2.22, (a[1] + b[1]) / 2, b[0] - a[0], 0.05, 0.26, '#96938b', 0, -0.01)
  for (const u of hoops) {
    const g = s.grade(u, (north + south) / 2),
      r = 0.2,
      top = g + 0.76,
      tube = 0.024
    for (const v of [north + tube, south - tube])
      k.cyl(u, (g + top - r) / 2, v, tube, tube, top - r - g + 0.06, steel, 8)
    const bend = (v: number, sign: number) => {
      for (let i = 0; i < 4; i++) {
        const [a, b] = [i, i + 1].map((n) => (n * Math.PI) / 8)
        k.rod(
          u,
          top - r + r * Math.sin(a),
          v + sign * r * (1 - Math.cos(a)),
          u,
          top - r + r * Math.sin(b),
          v + sign * r * (1 - Math.cos(b)),
          tube,
          steel,
          8
        )
      }
    }
    bend(north + tube, 1)
    bend(south - tube, -1)
    k.rod(u, top, north + tube + r, u, top, south - tube - r, tube, steel, 8)
  }
  for (const {
    at: [u, v],
    size: [w, d],
  } of seats) {
    const g = s.grade(u, v),
      along = w > d,
      long = Math.max(w, d),
      n = 6
    k.at(u, g, v, along ? 0 : Math.PI / 2, () => {
      for (let i = 0; i < n; i++)
        k.box(0, 0.43, -0.205 + i * 0.082, long, 0.055, 0.052, dim(oak, i % 2 ? 1 : 0.92))
      for (const t of [-1, 1]) {
        k.box(t * (long / 2 - 0.27), 0.2, 0, 0.09, 0.4, 0.4, frame)
        k.box(t * (long / 2 - 0.27), 0.012, 0, 0.16, 0.024, 0.42, frame)
      }
      k.box(0, 0.385, 0, long - 0.4, 0.035, 0.3, frame)
    })
  }
}
