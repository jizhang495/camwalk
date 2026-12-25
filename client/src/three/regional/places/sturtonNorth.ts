import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { coat, face, panel, sheet, type Coat, type Point } from '../homeFinish'
import { homePlans, toWorld } from '../homePlan'
import { kerbside } from '../kerbside'
import { climber, creeper, evergreen, gardenWall, rail } from '../newnhamPlanting'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { flowers, front, leaf, wave, type Rect } from '../sturtonFronts'
import { kerbMarks, kerbOf, patches } from '../sturtonKerb'
import { pier, steppedWall } from '../sturtonWalls'
import {
  bays,
  boards,
  bollards,
  cars,
  dairy,
  east,
  front158,
  garage,
  lines,
  oldPier,
  oldWall,
  on,
  paleWall,
  pole,
  railings,
  sideWall,
  studioGate,
  west,
  yards,
} from './plans/sturtonNorth'

// The surface of Sturton Street north of Milford Street and what stands and grows
// beside its homes. Photographs besides those named in the street file w3128389.ts:
// - geraniums, sill boxes and round heads of the covered ways, the red-tiled
//   outbuilding beside 141 and the plate on 175 and 177, 12 September 2021, on the
//   pages of https://capturingcambridge.org/sturton-town/sturton-street/
// - creeper of 137 and 139 and the shrubs beyond: https://www.geograph.org.uk/photo/6317490 (9 November 2019)
// - bollards and planes: https://www.geograph.org.uk/photo/7826902 (16 July 2023)
// - gate of the dance studio: https://www.geograph.org.uk/photo/7826834 (16 July 2023), where it is shut
// - pavement, garage and wall south of 191: https://www.geograph.org.uk/photo/4275651 (7 December 2014)
// - pale wall and boards north of 198: https://www.geograph.org.uk/photo/6688251 (10 October 2019)
// - stepped walls, piers and rose before 126 to 130: https://www.geograph.org.uk/photo/5810768 (17 June 2018)
// - the old wall and pier south of 126: https://www.geograph.org.uk/photo/4813588 (20 June 2015)
// The outbuilding is not on the map. The Environment Agency survey of 11 December 2019
// shows its size and height. Estimated: where lines and bays start and end, the
// lengths of walls and boards, and the plants beside them.
const way = 'w3128389'
const black = 'enamel:#1e2122'
// Side streets leave no kerb. The forecourt of 190 and the yard of the dance studio have low ones.
const left = kerbOf(
  west,
  [
    [0, 4.6],
    [145, 148.4],
    [200.2, 208],
    [260, 267],
    [319, 326],
    [373, 377],
  ],
  [[70.6, 76]]
)
const right = kerbOf(
  east,
  [
    [159.6, 166.2],
    [373, 377],
  ],
  [
    [185, 189],
    [353.4, 359],
  ]
)

// Virginia creeper in full leaf.
const lush = ['#c3d488', '#aac474', '#d3e09a', '#98b266', '#b9cc7c']
const bright = foliage('#7f9c4a'),
  copper = foliage('#6b4238'),
  geranium = foliage('#c03336')
/** Round head over the boarded door of a covered way. X is the middle of the door and `y` the spring. */
function roundHead(k: Kit, x: number, y: number, r: number, stone: string, key = stone) {
  const ring = coat(stone),
    out = r + 0.225,
    n = 14
  const at = (i: number, q: number, z: number): Point => {
    const t = Math.PI - (Math.PI * i) / n
    return [x + q * Math.cos(t), y + q * Math.sin(t), z]
  }
  const uv = (points: Point[]) => points.map(([a, b]): Vec2 => [a, b])
  sheet(k, x - r, x + r, y - 0.17, y, 0.014, '#171615')
  for (let i = 0; i < n; i++) {
    k.tri([x, y, 0.014], at(i + 1, r, 0.014), at(i, r, 0.014), '#171615')
    const band = [at(i, r, 0.034), at(i + 1, r, 0.034), at(i + 1, out, 0.034), at(i, out, 0.034)]
    face(k, band, ring, uv(band))
    // Its outer edge stands proud of the brick.
    const rim = [at(i, out, 0.034), at(i + 1, out, 0.034), at(i + 1, out, 0), at(i, out, 0)]
    face(k, rim, ring, uv(rim))
  }
  // Blocks at the springing and the keystone.
  for (const s of [-1, 1]) k.box(x + s * (r + 0.112), y - 0.05, 0.02, 0.24, 0.1, 0.05, ring.tint)
  k.box(x, y + r + 0.13, 0.03, 0.17, 0.34, 0.07, coat(key).tint)
}

/** Street plate, black with white letters. */
function plate(k: Kit, x: number, y: number, z: number, w: number, words: string) {
  k.box(x, y, z + 0.012, w + 0.04, 0.2, 0.024, '#1d1f21')
  k.sign(x, y, z + 0.026, w, 0.17, words, '#1d1f21', '#e6e5df', 0, {
    border: false,
    height: 0.66,
    tracking: 0.08,
    pixelsPerMetre: 420,
  })
}

/** Wall of an outbuilding from its left end, seen from outside, under a level or sloping top. */
function gable(k: Kit, w: number, heights: [x: number, y: number][], brick: Coat) {
  const ring: Point[] = [[0, -0.3, 0], [w, -0.3, 0], ...heights.map(([x, y]): Point => [x, y, 0]).reverse()]
  face(
    k,
    ring,
    brick,
    ring.map(([x, y]): Vec2 => [x, y])
  )
}

/** Brick outbuilding with a clay roof between 139 and 141, behind a picket gate and shrubs. */
function yardOf139(k: Kit) {
  const [x0, x1] = dairy.x,
    [z0, z1] = dairy.z,
    w = x1 - x0,
    d = z1 - z0
  const brick = coat('gault:#857a65'),
    tiles = coat('plain:#7c4a3a'),
    low = 3.05,
    top = 4.65
  front(k, 'w827854987', () => {
    k.at(x0, 0, z1, 0, () => {
      gable(
        k,
        w,
        [
          [0, low],
          [w, low],
        ],
        brick
      )
      // Boarded door and a small window.
      sheet(k, w - 1.35, w - 0.4, 0, 2.02, 0.012, 'matte:#2b2a29')
      k.box(w - 0.875, 2.08, 0.02, 1.1, 0.12, 0.05, '#4a463f')
      k.box(1.9, 1.62, 0.01, 1.02, 0.94, 0.05, '#d8d5cb')
      sheet(k, 1.45, 2.35, 1.2, 2.04, 0.037, 'glass:#2c3338')
      k.box(1.9, 1.62, 0.045, 0.045, 0.84, 0.03, '#d8d5cb')
      k.rod(w - 0.12, 0, 0.06, w - 0.12, low, 0.06, 0.035, black)
      k.box(w / 2, low - 0.02, 0.13, w + 0.1, 0.09, 0.12, black)
    })
    k.at(x1, 0, z0, Math.PI, () =>
      gable(
        k,
        w,
        [
          [0, low],
          [w, low],
        ],
        brick
      )
    )
    const ends: [number, number][] = [
      [0, low],
      [d / 2, top],
      [d, low],
    ]
    k.at(x1, 0, z1, Math.PI / 2, () => gable(k, d, ends, brick))
    k.at(x0, 0, z0, -Math.PI / 2, () => gable(k, d, ends, brick))
    const slope = Math.hypot(d / 2 + 0.18, top - low + 0.12)
    for (const turn of [0, Math.PI])
      k.at((x0 + x1) / 2, 0, (z0 + z1) / 2, turn, () => {
        const l = w / 2 + 0.06,
          eaves: [number, number] = [low - 0.02, d / 2 + 0.18]
        const ring: Point[] = [
          [-l, ...eaves],
          [l, ...eaves],
          [l, top + 0.09, 0],
          [-l, top + 0.09, 0],
        ]
        face(k, ring, tiles, [
          [-l, 0],
          [l, 0],
          [l, slope],
          [-l, slope],
        ])
      })
    k.box((x0 + x1) / 2, top + 0.1, (z0 + z1) / 2, w + 0.12, 0.09, 0.2, 'slate:#a4614c')
    // Yard behind the gate.
    k.box((x0 + x1) / 2 + 0.4, -0.06, -2.2, w + 0.9, 0.1, 4.6, 'asphalt:#a5a19a')
    // Copper beech and a clipped green shrub beside the walls.
    leafyShrub(k, [4.95, 0, -1.7], 1.7, 2.7, copper, { size: 0.42, cards: 150, seed: 5 })
    leafyShrub(k, [5.5, 0, -3.3], 1.6, 2.3, copper, { size: 0.42, cards: 110, seed: 9 })
    leafyShrub(k, [9.7, 0, -1.55], 1.75, 2.6, bright, { size: 0.4, cards: 170, seed: 2 })
    leafyShrub(k, [9.75, 0, -3], 1.6, 2.4, bright, { size: 0.4, cards: 120, seed: 3 })
    // Dark pickets on two rails, with the gate in the middle.
    const [g0, g1] = dairy.gate,
      z = 0.12 - 0.24
    for (const y of [0.32, 0.92]) k.box((g0 + g1) / 2, y, z - 0.03, g1 - g0, 0.07, 0.035, '#2d2a28')
    const n = Math.round((g1 - g0) / 0.125)
    for (let i = 0; i < n; i++)
      k.box(
        g0 + ((i + 0.5) * (g1 - g0)) / n,
        0.6,
        z,
        0.075,
        1.12 + (i % 3) * 0.012,
        0.02,
        i % 4 ? '#302d2b' : '#383431'
      )
    for (const x of [g0 + 0.06, 6.2, 9.1, g1 - 0.06]) k.box(x, 0.62, z - 0.05, 0.1, 1.28, 0.1, '#2a2726')
  })
}

/** Low garage with a slate roof and the garden wall as far as 191. */
function southOf191(k: Kit) {
  const [s0, s1] = garage.s,
    [r0, r1] = garage.r
  const a = on(s0, r1).at,
    b = on(s1, r1).at,
    w = length(a, b),
    d = r1 - r0
  const brick = coat('gault:#b6a27c'),
    red = coat('brick:#8c4a3c'),
    slate = coat('slate:#6d7178')
  rigid(k, k.ground(...on((s0 + s1) / 2, (r0 + r1) / 2).at), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const walls: [x: number, z: number, yaw: number, wide: number][] = [
        [0, 0, 0, w],
        [w, 0, Math.PI / 2, d],
        [w, -d, Math.PI, w],
        [0, -d, -Math.PI / 2, d],
      ]
      for (const [x, z, yaw, wide] of walls)
        k.at(x, 0, z, yaw, () => {
          panel(k, 0, wide, -0.3, 2.5, 0, brick)
          panel(k, 0, wide, 0.86, 1.01, 0.012, red)
          k.box(wide / 2, 2.42, 0.03, wide + 0.1, 0.16, 0.07, brick.tint)
        })
      // Doorway to the pavement, and the up and over door to the south.
      sheet(k, 2.4, 3.3, 0, 2.05, 0.016, 'matte:#4d3329')
      k.at(0, 0, -d, -Math.PI / 2, () => {
        sheet(k, 1.2, 3.7, 0, 2.1, 0.016, 'matte:#8e8f8c')
        for (let i = 1; i < 6; i++) k.box(2.45, i * 0.35, 0.02, 2.5, 0.02, 0.02, '#7a7b78')
      })
      // Four low slopes behind a dark gutter.
      const o = 0.14,
        rise = 0.75,
        inset = w / 2
      const p: Point[] = [
        [-o, 2.52, o],
        [w + o, 2.52, o],
        [w + o, 2.52, -d - o],
        [-o, 2.52, -d - o],
      ]
      const ridge: Point[] = [
        [w / 2, 2.52 + rise, -inset],
        [w / 2, 2.52 + rise, -d + inset],
      ]
      const slope = Math.hypot(inset + o, rise)
      face(k, [p[0], p[1], ridge[0]], slate, [
        [0, 0],
        [w, 0],
        [w / 2, slope],
      ])
      face(k, [p[1], p[2], ridge[1], ridge[0]], slate, [
        [0, 0],
        [d, 0],
        [d - inset, slope],
        [inset, slope],
      ])
      face(k, [p[2], p[3], ridge[1]], slate, [
        [0, 0],
        [w, 0],
        [w / 2, slope],
      ])
      face(k, [p[3], p[0], ridge[0], ridge[1]], slate, [
        [0, 0],
        [d, 0],
        [d - inset, slope],
        [inset, slope],
      ])
      k.box(w / 2, 2.5, o - 0.02, w + 2 * o, 0.1, 0.08, '#3a3c3e')
      k.box(w + o - 0.02, 2.5, -d / 2, 0.08, 0.1, d + 2 * o, '#3a3c3e')
      k.box(-o + 0.02, 2.5, -d / 2, 0.08, 0.1, d + 2 * o, '#3a3c3e')
    })
  )
  // A boarded gate beside the garage, then brick under a stone coping.
  const p = on(...(sideWall.from as unknown as Vec2)).at,
    q = on(...(sideWall.to as unknown as Vec2)).at,
    t = 1.3 / length(p, q)
  const m: Vec2 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  terrain(k, () => {
    planks(k, p, m, 1.95, ['#6f675c', '#665e54', '#787064'])
    gardenWall(k, m, q, sideWall.high - 0.06, 0.24, coat('gault:#b09b73').tint, '#a9a294')
  })
}

/** Upright boards from one map point to another. */
function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}

/** The front walls of 130, 128 and 126 from left to right, and what is left of a taller one by the passage. */
function frontWalls(k: Kit) {
  const bricks = [
    { brick: 'brick:#6b4a40', pale: 'gault:#b7a47c', piers: 'brick:#5d3f37' },
    { brick: 'brick:#8a4b3b', piers: 'brick:#80493b' },
    { brick: 'gault:#c0a071', piers: 'gault:#7d6d55' },
  ]
  /** Along the front of a home like `front`, but following the ground. */
  const yard = (id: string, paint: () => void) => {
    const { frame } = homePlans.get(id)![0]
    terrain(k, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), paint))
  }
  yards.forEach(({ home, walls, piers, high }, i) =>
    yard(home, () => {
      const { brick, pale, piers: dark } = bricks[i]
      for (const [[u, a], [v, b]] of walls)
        k.at(u, 0, a, -Math.atan2(b - a, v - u), () => {
          const long = Math.hypot(v - u, b - a)
          if (i < 2) steppedWall(k, long, high, brick, long > 1 ? pale : undefined)
          else {
            // Modern buff brick under a course on edge.
            k.box(long / 2, (high - 0.36) / 2, 0, long, high + 0.14, 0.22, coat(brick).tint)
            k.box(long / 2, high - 0.055, 0, long, 0.11, 0.235, coat('gault:#a98b60').tint)
          }
        })
      for (const [u, out] of piers) pier(k, u, out, high + 0.09, 0.3, dark, i ? 'slate:#9a5a45' : dark)
    })
  )
  yard('w50926444', () => {
    const [x, z] = oldPier.at,
      { wide, high } = oldPier,
      worn = coat('gault:#8d7c60')
    k.box(x, high / 2 - 0.15, z, wide, high + 0.3, wide, worn.tint)
    // Two courses stand out at half height, and the top is a worn round of mortar.
    k.box(x, 1.16, z, wide + 0.05, 0.13, wide + 0.05, worn.tint)
    k.box(x, high - 0.02, z, wide + 0.06, 0.14, wide + 0.06, worn.tint)
    k.cyl(x, high + 0.12, z, 0.12, 0.3, 0.18, 'stone:#7b756a', 8)
    const [[, a], [, b]] = oldWall
    k.box(x, high / 2 - 0.2, (a + b) / 2, 0.23, high + 0.2, a - b, coat('gault:#7a6a52').tint)
    k.box(x, high - 0.07, (a + b) / 2, 0.3, 0.08, a - b, 'stone:#7b756a')
  })
  // The rose of 126 on the wall between its door and window.
  const { frame } = homePlans.get('w50926444')![0],
    foot = k.ground(...toWorld(frame, [2, -0.4]))
  const shrub = (u: number, y: number, out: number, w: number, h: number, look: typeof leaf, cards: number) => {
    const [x, z] = toWorld(frame, [u, -out])
    rigid(k, foot, () =>
      leafyShrub(k, [x, y, z], w, h, look, { size: w > 0.5 ? 0.3 : 0.17, cards, seed: u * 3 })
    )
  }
  const rose = foliage('#d3688a'),
    green = foliage('#46602f')
  shrub(1.95, 0, 0.42, 0.95, 2.05, green, 90)
  for (const [u, y, out] of [
    [1.65, 1.75, 0.62],
    [2.1, 1.95, 0.6],
    [2.45, 1.5, 0.66],
    [1.95, 1.35, 0.72],
  ])
    shrub(u, y, out, 0.42, 0.36, { ...rose, core: green.core }, 20)
  shrub(4.2, 0, 0.4, 0.8, 0.95, leaf, 50)
  yard('w50926440', () => k.at(2.6, 0, 1.12, Math.PI / 2, () => bicycle(k, '#3d5c55', false)))
}

const bollard = (k: Kit, [x, z]: Vec2) =>
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.42, 0, 0.062, 0.088, 0.88, black, 10)
      k.cyl(0, 0.87, 0, 0.076, 0.07, 0.06, black, 10)
      k.cyl(0, 0.915, 0, 0.04, 0.07, 0.04, black, 10)
    })
  )
/** Asphalt drive of the dance studio with its black gate. The leaf to the south stands open. */
function studioDrive(k: Kit) {
  const { posts, second, high, leaves, drive } = studioGate
  const map = ([s, r]: Vec2) => on(s, r).at
  second.forEach((p) => bollard(k, map(p)))
  terrain(k, () => {
    k.convexGround(drive.map(map), 0.016, 'asphalt:#aaa69e')
    posts.forEach((p, i) => {
      const [a, b, c] = [bollards[i ? 5 : 4].at(i ? 0 : -1)!, map(second[i]), map(p)]
      k.rod(a[0], 0.74, a[1], b[0], 0.76, b[1], 0.026, 'metal:#a9adad', 6)
      k.rod(b[0], 0.76, b[1], c[0], 0.92, c[1], 0.026, 'metal:#a9adad', 6)
    })
  })
  const notices: [ground: string, ink: string, lines: string[]][] = [
    ['#b8402f', '#f0ece4', ['NO PARKING', '24 HOUR', 'ACCESS REQUIRED', 'AT ALL TIMES']],
    ['#25272a', '#ece9e0', ['NO PARKING', 'IN FRONT', 'OF GATES']],
  ]
  leaves.forEach((leaf, i) => {
    const [a, b] = leaf.map(map),
      long = length(a, b)
    rigid(k, k.ground(...a), () =>
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        k.box(0, high / 2 + 0.02, 0, 0.12, high + 0.12, 0.12, black)
        // Frame, bars and the box of the bolt.
        for (const y of [0.12, high - 0.025]) k.box(long / 2, y, 0, long, 0.05, 0.05, black)
        for (const x of [0.1, long - 0.025]) k.box(x, high / 2 + 0.05, 0, 0.05, high - 0.12, 0.05, black)
        const n = Math.round(long / 0.125)
        for (let j = 1; j < n; j++)
          k.rod((j * long) / n, 0.12, 0, (j * long) / n, high - 0.04, 0, 0.011, black, 5)
        k.box(long * 0.5, 0.82, 0, 0.3, 0.11, 0.06, black)
        // Its street side faces +Z on the shut leaf and -Z on the open one.
        const [ground, ink, lines] = notices[i],
          x = i ? long - 0.34 : long - 1.02,
          [w, h] = [0.46, i ? 0.3 : 0.34]
        k.at(x, high - 0.05 - h / 2, 0, i ? Math.PI : 0, () => {
          k.box(0, 0, 0.034, w, h, 0.012, '#e4e2db')
          lines.forEach((words, j) => {
            const deep = h / (lines.length + 0.4),
              tall = j ? deep : deep * 1.4
            k.sign(0, h / 2 - (j ? deep * (j + 0.9) : tall / 2), 0.042, w - 0.02, tall, words, ground, ink, 0, {
              border: false,
              height: 0.66,
              pixelsPerMetre: 420,
            })
          })
        })
      })
    )
  })
}

/** Tapering black bollards with a thin rail between them. */
function park(k: Kit) {
  for (const line of bollards) {
    for (const p of line) bollard(k, p)
    terrain(k, () => {
      line.slice(1).forEach((b, i) => {
        const a = line[i],
          m: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        k.rod(a[0], 0.72, a[1], m[0], 0.69, m[1], 0.014, black, 6)
        k.rod(m[0], 0.69, m[1], b[0], 0.72, b[1], 0.014, black, 6)
      })
    })
  }
  terrain(k, () => {
    rail(k, railings[0], railings[1], 1.1)
    rail(k, front158[0], front158[1], 1)
    for (const [s, tint] of [
      [81.4, '#4f9aa8'],
      [82.6, '#3c4a35'],
    ] as const) {
      const { at, along } = on(s, 3.14)
      k.at(at[0], 0, at[1], Math.atan2(along[0], along[1]), () => bicycle(k, tint, s < 82))
    }
  })
}

/** Telegraph pole with its wires to the eaves of the homes on both sides and to the next poles. */
function telegraph(k: Kit) {
  const [x, z] = pole,
    tall = 8.6
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, tall / 2 - 0.1, 0, 0.098, 0.14, tall + 0.2, '#6d5c4b', 10)
      k.cyl(0, tall - 0.42, 0, 0.17, 0.17, 0.035, black, 10)
      for (let i = 0; i < 9; i++)
        k.rod(0, 3.1 + i * 0.42, 0, 0, 3.1 + i * 0.42, i % 2 ? 0.27 : -0.27, 0.011, black, 5)
      k.box(-0.13, tall - 0.8, 0, 0.09, 0.34, 0.13, black)
    })
  )
  const from: Point = [x, terrainHeight(x, z) + tall - 0.36, z]
  const hang = (to: Point, thick: number) => {
    const long = Math.hypot(to[0] - x, to[2] - z)
    const at = (t: number) =>
      from.map((v, i) => v + (to[i] - v) * t - (i === 1 ? 4 * t * (1 - t) * long * 0.016 : 0)) as Point
    for (let i = 0; i < 3; i++) k.rod(...at(i / 3), ...at((i + 1) / 3), thick, '#24272a', 3)
  }
  absolute(k, () => {
    for (const { frame, side, wide, datum, eaves } of homePlans.near({
      west: x - 20,
      east: x + 20,
      north: z - 20,
      south: z + 20,
    })) {
      const [u, v] = toWorld(frame, [side > 0 ? wide - 0.3 : 0.3, -0.04])
      if (Math.hypot(u - x, v - z) < 20) hang([u, datum + eaves - 0.16, v], 0.006)
    }
    // To the pole beside 156 and the one at Geldart Street.
    for (const [s, r] of [
      [63.3, 3.27],
      [196.9, -3.27],
    ]) {
      const [u, v] = on(s, r).at
      hang([u, terrainHeight(u, v) + tall - 0.36, v], 0.008)
    }
  })
}

const place: Place = {
  ribbon(k, f, index, section) {
    // The footway of the park is the pavement of the street.
    if (f.id !== way) return
    kerbside(k, f, index, section, 1, right)
    kerbside(k, f, index, section, -1, left)
    streetParking(k, f.id, index)
  },
  *paint(k) {
    const edges = { [-1]: west, 1: east }
    kerbMarks(k, way, edges, lines, bays, { [-1]: left, 1: right })
    // Buff slabs on both corners of Vicarage Terrace, on the photographs of 169 and 171.
    patches(k, way, edges, [
      [-1, 141, 145, 'tarmac'],
      [-1, 148.4, 153.2, 'tarmac'],
      [-1, 142.4, 144.8, 'blisters'],
      [-1, 148.6, 150.6, 'blisters'],
    ])
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    yardOf139(k)
    yield
    southOf191(k)
    yield
    park(k)
    studioDrive(k)
    yield
    frontWalls(k)
    yield
    telegraph(k)
    yield
    // Creeper over all of 139 but its door, and over the upper floor of 137.
    front(k, 'w827854987', ({ wide }, holes) => {
      const bare: Rect[] = [[-0.1, 1.55, -1, 2.55]]
      climber(k, 1391, [0, wide + 0.04], () => 5.32, [...holes, ...bare], lush, {
        z: 0.05,
        density: 95,
        size: 0.38,
      })
      k.at(wide, 0, 0, Math.PI / 2, () =>
        climber(k, 1392, [-0.02, 1.7], (x) => 5.4 - 1.5 * x + wave(x, 6), [], lush, {
          z: 0.05,
          density: 70,
          size: 0.42,
        })
      )
    })
    yield
    front(k, 'w827854988', ({ wide }, holes) =>
      climber(
        k,
        1371,
        [1.35, wide],
        () => 5.32,
        [
          ...holes,
          ...Array.from({ length: 12 }, (_, i): Rect => {
            const x = 1.3 + i * 0.24
            return [x, x + 0.24, -1, Math.max(2.55, 4.3 - 0.8 * (x - 1.3)) + wave(x, 2)]
          }),
        ],
        lush,
        { z: 0.05, density: 90, size: 0.38 }
      )
    )
    yield
    // Round the door and the lower window of 158.
    front(k, 'w50926475', (_, holes) =>
      climber(k, 1581, [0, 1.8], (x) => (x < 0.5 ? 4 : 3.7 - 0.5 * x) + 0.6 * wave(x, 1), holes, evergreen, {
        z: 0.05,
        density: 75,
        size: 0.38,
      })
    )
    // Between the floors of 192, and up its corner.
    front(k, 'w134235736', ({ wide }, holes) =>
      climber(k, 1921, [wide - 3, wide - 0.1], (x) => 3.75 + wave(x, 4), holes, evergreen, {
        z: 0.05,
        density: 55,
        size: 0.42,
      })
    )
    // Upper fronts of 185 and 187 beside their party wall.
    front(k, 'w52530441', ({ wide }, holes) =>
      climber(k, 1851, [wide - 2.6, wide], (x) => 5.1 + 0.4 * wave(x, 3), holes, creeper, {
        z: 0.05,
        density: 60,
        size: 0.4,
        foot: 2.5,
      })
    )
    // Ivy on the south side of 191.
    front(k, 'w52527599', () =>
      k.at(0, 0, 0, -Math.PI / 2, () =>
        climber(k, 1911, [-5.6, -2.6], (x) => 4.1 + 0.3 * (x + 2.6) + wave(x, 2), [], evergreen, {
          z: 0.05,
          density: 70,
          size: 0.42,
        })
      )
    )
    yield
    for (const id of ['w827855003', 'w827855002'])
      front(k, id, (_, holes) => flowers(k, holes.find((h) => h[2] > 2.4)!, geranium, '#e4e1d8'))
    front(k, 'w827854996', (_, holes) => flowers(k, holes.find((h) => h[2] > 2.4)!, undefined, '#1c1d1f'))
    front(k, 'w827854995', (_, holes) =>
      flowers(k, holes.find((h) => h[2] > 0.3 && h[2] < 2)!, geranium, '#4b6f74')
    )
    front(k, 'w827854989', (_, holes) => flowers(k, holes.find((h) => h[2] > 2.4)!, geranium))
    yield
    front(k, 'w827855001', ({ wide }) => roundHead(k, wide * 0.158, 2.1, 0.42, 'render:#e2d3ae'))
    front(k, 'w50926479', ({ wide }) => roundHead(k, wide * 0.158, 2.1, 0.42, 'render:#dccaa5'))
    // The gate of the covered way of 159 has a low round top.
    front(k, 'w827854994', ({ wide }) => {
      const at = (i: number): Point => {
        const t = (Math.PI * i) / 12
        return [wide * 0.096 + 0.375 * Math.cos(t), 1.71 + 0.2 * Math.sin(t), 0.03]
      }
      for (let i = 0; i < 12; i++) k.tri([wide * 0.096, 1.71, 0.03], at(i), at(i + 1), '#33457e')
    })
    front(k, 'w827854995', () =>
      ['HAYLOCK', 'COTTAGES 1869'].forEach((words, i) =>
        k.sign(0.02, 4.605 - i * 0.11, 0.041, 0.72, 0.11, words, '#cdbb94', '#6d5a42', 0, {
          border: false,
          height: 0.72,
          pixelsPerMetre: 420,
        })
      )
    )
    front(k, 'w827855005', ({ wide }) => plate(k, wide - 0.05, 3.24, 0, 1.45, 'STURTON STREET'))
    front(k, 'w827854989', ({ wide }) =>
      k.at(wide, 0, 0, Math.PI / 2, () => plate(k, 1.15, 3.1, 0, 1.5, 'VICARAGE TERRACE'))
    )
    yield
    const [p, q] = [paleWall.from, paleWall.to].map((v) => on(...(v as unknown as Vec2)).at),
      [u, v] = [boards.from, boards.to].map((v) => on(...(v as unknown as Vec2)).at)
    terrain(k, () => {
      gardenWall(k, p, q, paleWall.high - 0.06, 0.22, coat('render:#a9a59b').tint, '#b3afa5')
      planks(k, u, v, boards.high, ['#3a3d3e', '#424546', '#35383a'])
    })
    const tangle = (s: number, r: number, w: number, h: number, tint: typeof leaf, seed: number) => {
      const [x, z] = on(s, r).at
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], w, h, tint, { size: 0.5, cards: 130, seed }))
    }
    // Shrubs behind the boards and the mixed belt beside Geldart Street.
    for (const [i, [s, r, w, h]] of (
      [
        [228.6, 6.2, 2, 1.7],
        [231, 6.3, 2.4, 2.3],
        [233.6, 6.4, 2.6, 2.7],
        [236.4, 6.3, 2.2, 2.3],
        [209.8, -5.9, 2.2, 2.4],
        [212.2, -5.7, 2.4, 2.9],
        [214.8, -5.9, 2.5, 2.6],
        [217.6, -5.8, 2.3, 2],
        [220.4, -5.9, 2.2, 1.7],
        [223.2, -5.8, 2.1, 1.5],
      ] as [number, number, number, number][]
    ).entries())
      tangle(s, r, w, h, i % 3 ? leaf : bright, i * 1.7)
  },
}
export default place
