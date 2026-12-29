import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rng } from '../../../art/pixel'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { length } from '../../streetPlan'
import { flight, gravel, grey, iron } from '../downingNorth'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import plan, { benches, doors, lamps } from './plans/downingQuad'

// The quadrangle of Downing College and the paths round the library.
// Gravel up to the walls, cut lawn edges, lime avenue and flowers in the grass: The wub,
// 14 March 2024, CC BY-SA 4.0. Lamps and the width of the gravel in front of the East
// Range: The wub, 7 September 2013, CC BY-SA 3.0. Both on Wikimedia Commons. Paving at
// the library: Cambridge 2000 photo P7151632, 15 July 2000. Mowing stripes: undated
// aerial view, which also shows gravel on both paths across the lawns and along both ranges. Lawns: OpenStreetMap, 25 December 2026. Trees: Environment Agency 1 m
// lidar, moved 3 to 8 m north to agree with the mapped walls.
// Estimated: species, lamp and bench positions, the narrow paths north of the ranges
// and the gravel between the library and the East Range.
const bed = -0.034,
  lawn = -0.002,
  soil = 'aggregate:#6d5a40',
  // The grass shader already models the change of sheen across a mower pass.
  light = 'grass:#a8cb50',
  dark = 'grass:#9dc14b',
  chips = 'looseGravel:#cda97f',
  flags = 'flags:#cfc6b6',
  teak = 'matte:#8d7a62'

/** The walk round the quadrangle. Its mapped ribbon stays for the route, under the same gravel. */
const walk = region.roads.find((f) => f.id === 'w27558380')
/** Start of the path to the south garden, as far as the edge of the gravel by the Master's Lodge. */
const south: Vec2[] = [
  [492.8, 404.6],
  [502.4, 420.8],
]

// The east walk widens at the avenue. Estimate the worn return from the two
// stems and the cut edge in The wub's view, leaving the mapped way alone.
// https://commons.wikimedia.org/wiki/File:Downing_College_-_quadrangle_and_chapel.jpg
const eastReturn: Vec2[] = [
  [456.41, 332.3],
  [456.01, 332.49],
  [455.76, 332.72],
  [455.19, 333.01],
  [454.87, 333.25],
  [454.59, 333.4],
  [454.36, 333.47],
  [454.14, 333.4],
  [453.79, 333.03],
  [453.6, 332.65],
  [453.3, 332.42],
  [453.13, 332.12],
  [452.83, 331.81],
  [452.6, 331.39],
  [452.03, 330.68],
  [451.37, 329.66],
  [450.78, 328.99],
  [449.51, 327.13],
]
function outline(id: string): Vec2[] {
  const ring = region.grass.find((f) => f.id === id)?.points ?? []
  if (id !== 'w134800859') return ring
  return ring.flatMap(([x, z]): Vec2[] => (x === 452.2 && z === 325.5 ? eastReturn : [[x, z]]))
}
/** Lawns with gravel all round. */
const islands = ['w134800858', 'w134800859', 'w134800860', 'w134800852', 'w134800856', 'w134800847']
const cross = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

/** The walls and outer lawns that hold the gravel, clockwise on the map from the chapel. */
const quad: Vec2[] = [
  [398.6, 322.6],
  [407.9, 317.2],
  [406.4, 314.8],
  [423.4, 304.6],
  [422, 302.5],
  [441.1, 291.7],
  [455.2, 316],
  [467.3, 308.9],
  [470.9, 309.7],
  [477.1, 306.2],
  [478.6, 308.9],
  [495.7, 299.4],
  [493.8, 295.9],
  [498.6, 293.3],
  [502.1, 292.7],
  [505, 297.2],
  [505.3, 298.7],
  [478.3, 314.4],
  [475.3, 315.9],
  [472.9, 317.5],
  [471.6, 314.9],
  [458.1, 323.1],
  [459.8, 325.8],
  [457.1, 327.2],
  [472.2, 353],
  [473.6, 352.2],
  [475.5, 356.1],
  [474.3, 356.6],
  [483.5, 372.1],
  [485, 371.2],
  [486.9, 374.8],
  [485.5, 375.3],
  [503.5, 406.1],
  [501.8, 406.7],
  [507.9, 417.1],
  [503.4, 419.5],
  [501.1, 423.7],
  [491.8, 407.7],
  [436.3, 441.3],
  [429.2, 450.7],
  [420.9, 436.6],
  [413.4, 423.8],
  [412.4, 424.4],
  [409.7, 420.4],
  [411, 419.7],
  [401.5, 403.5],
  [400.4, 404.1],
  [397.4, 399.4],
  [398.6, 398.7],
  [383, 372],
  [372.3, 378.1],
  [372.3, 368.5],
  [377.5, 365.7],
  [382.6, 363.1],
  [376, 352],
  [374.7, 349.7],
  [372.3, 345.6],
  [372.3, 332],
  [378.59, 328.11],
  [379.58, 330.44],
  [390, 324.29],
  [397.09, 320.22],
]

/** Drape a finish over an outline with holes, a few faces at a time. */
function* spread(k: Kit, ring: Vec2[], holes: Vec2[][], y: number, finish: string) {
  const [shape, ...cuts] = [ring, ...holes].map((r) => r.map(([x, z]) => new Vector2(x, z)))
  const points = [ring, ...holes].flat(),
    faces = ShapeUtils.triangulateShape(shape, cuts)
  for (let i = 0; i < faces.length; i += 6) {
    terrain(k, () => {
      for (const face of faces.slice(i, i + 6)) {
        const [a, b, c] = face.map((n) => points[n]),
          size = cross(a, b, c)
        if (Math.abs(size) < 1e-4) continue
        const at = ([x, z]: Vec2): [number, number, number] => [x, y, z]
        const [p, q] = size > 0 ? [c, b] : [b, c]
        k.tri(at(a), at(p), at(q), finish, finish === chips ? [a, p, q].map(gravelUV) : undefined)
      }
    })
    yield
  }
}

/** Keep the chips continuous over the slightly raised mapped walking strips. */
function gravelWalk(k: Kit, { point }: ReturnType<typeof roadSection>, y: number) {
  const corner = (t: number, side: number): Vec2 => {
    const [x, , z] = point(t, 0.95 * side, y)
    return [x, z]
  }
  pave(k, [corner(0, -1), corner(0, 1), corner(1, 1), corner(1, -1)], y, chips, gravelUV)
}

/** The part of an outline between two distances along the direction n. */
function slice(ring: Vec2[], n: Vec2, from: number, to: number) {
  let points = ring
  for (const [limit, side] of [
    [from, 1],
    [to, -1],
  ]) {
    const gap = ([x, z]: Vec2) => (x * n[0] + z * n[1] - limit) * side
    points = points.flatMap((p, i) => {
      const q = points[(i + 1) % points.length],
        [a, b] = [gap(p), gap(q)],
        kept = a >= 0 ? [p] : []
      if (a * b < 0) kept.push([p[0] + ((q[0] - p[0]) * a) / (a - b), p[1] + ((q[1] - p[1]) * a) / (a - b)])
      return kept
    })
  }
  return points.filter((p, i) => length(p, points[(i + 1) % points.length]) > 1e-3)
}

/** A mown lawn in stripes along the avenue, 3 cm above the gravel with a clean cut edge. */
function* mown(k: Kit, ring: Vec2[], width = 2.6) {
  const n: Vec2 = [0.5235, 0.852],
    along = ring.map(([x, z]) => x * n[0] + z * n[1])
  const last = Math.max(...along)
  let i = 0
  for (let from = Math.min(...along); from < last; from += width) {
    const part = slice(ring, n, from, Math.min(last, from + width))
    if (part.length > 2) yield* spread(k, part, [], lawn, i % 2 ? light : dark)
    i++
  }
  const reverse = ShapeUtils.area(ring.map(([x, z]) => new Vector2(x, z))) > 0
  terrain(k, () =>
    ring.forEach((p, j) => {
      const q = ring[(j + 1) % ring.length]
      // Only the east return grades into the gravel instead of a vertical cut.
      if (eastReturn.includes(p) && eastReturn.includes(q)) return
      // The outline may run either way. Face the edge away from the lawn.
      const [a, b] = reverse ? [q, p] : [p, q]
      k.groundWall(
        [a[0], bed - 0.02, a[1]],
        [a[0], lawn, a[1]],
        [b[0], lawn, b[1]],
        [b[0], bed - 0.02, b[1]],
        soil
      )
    })
  )
  yield
}

/** Fluted iron column with a tapering glazed lantern, 3.7 m high. */
function lamp(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z) - 0.03, () =>
    k.at(x, 0, z, 0.5, () => {
      k.cyl(0, 0.06, 0, 0.16, 0.19, 0.12, iron, 12)
      k.cyl(0, 0.2, 0, 0.1, 0.15, 0.18, iron, 12)
      k.cyl(0, 1.5, 0, 0.058, 0.082, 2.5, iron, 8)
      for (let i = 0; i < 4; i++) k.box(0, 1.5, 0, 0.142 - i * 0.004, 2.46, 0.03, iron, 0, (i * Math.PI) / 4)
      k.cyl(0, 2.77, 0, 0.1, 0.06, 0.1, iron, 12)
      k.cyl(0, 2.88, 0, 0.05, 0.09, 0.12, iron, 12)
      k.cyl(0, 3.0, 0, 0.12, 0.05, 0.12, iron, 12)
      k.cyl(0, 3.23, 0, 0.19, 0.115, 0.34, 'glass:#c9c8b8', 12)
      k.cyl(0, 3.42, 0, 0.21, 0.205, 0.05, iron, 12)
      k.cyl(0, 3.52, 0, 0.07, 0.19, 0.16, iron, 12)
      k.cyl(0, 3.63, 0, 0.02, 0.055, 0.12, iron, 8)
    })
  )
}

function bench(k: Kit, [x, z]: Vec2, yaw: number) {
  rigid(k, k.ground(x, z) - 0.03, () =>
    k.at(x, 0, z, yaw, () => {
      for (const s of [-1, 1]) {
        k.box(s * 0.84, 0.46, 0.12, 0.07, 0.92, 0.06, teak)
        k.box(s * 0.84, 0.32, 0.6, 0.07, 0.64, 0.06, teak)
        k.box(s * 0.84, 0.64, 0.36, 0.08, 0.04, 0.56, teak)
      }
      for (const d of [0.22, 0.34, 0.46, 0.58]) k.box(0, 0.43, d, 1.7, 0.03, 0.09, teak)
      for (const y of [0.6, 0.88]) k.box(0, y, 0.12, 1.62, 0.08, 0.04, teak)
      for (let i = -4; i <= 4; i++) k.box(i * 0.17, 0.73, 0.12, 0.05, 0.22, 0.025, teak)
    })
  )
}

type Point = [number, number, number]
const tips = ['#91aa45', '#aabe51', '#92ad48', '#8aa149']
type Random = ReturnType<typeof rng>

/** Narrow blades at the lime walk and around the flowers. The low roots
 * disappear into the turf and the tips lean with the longer grass. */
function grass(k: Kit, x: number, z: number, h: number, rand: Random) {
  const y = k.ground(x, z) + lawn - 0.008
  const angle = rand(2 * Math.PI)
  const half = 0.006 + rand(0.009),
    dx = half * Math.sin(angle),
    dz = half * Math.cos(angle)
  const sway = h * (0.16 + rand(0.29))
  k.tri(
    [x - dx, y, z - dz],
    [x + dx, y, z + dz],
    [x + sway * (0.6 - Math.cos(angle)), y + h, z + sway * Math.sin(angle)],
    tips[Math.floor(rand(tips.length))],
    undefined,
    [0.51, 0.54, 1.1]
  )
}

/** A softer lip where the corner has worn away, 4–11 cm into the gravel. */
function wornEdge(k: Kit) {
  const rand = rng(27558380)
  const top = eastReturn.map(([x, z]): Point => [x, lawn, z])
  const toe = eastReturn.map(([x, z], i): Point => {
    if (!i || i === eastReturn.length - 1) return [x, bed - 0.004, z]
    const p = eastReturn[i - 1],
      q = eastReturn[i + 1]
    const scale = (0.04 + rand(0.07)) / length(p, q)
    return [x - (q[1] - p[1]) * scale, bed - 0.004, z + (q[0] - p[0]) * scale]
  })
  terrain(k, () => {
    for (let i = 1; i < top.length; i++) {
      const turf = i % 3 ? 'grass:#8e9c48' : 'grass:#8c893f'
      k.tri(top[i - 1], toe[i - 1], top[i], turf)
      k.tri(top[i], toe[i - 1], toe[i], 'aggregate:#9c815d')
    }
  })
  absolute(k, () => {
    for (let i = 1; i < eastReturn.length; i++) {
      const p = eastReturn[i - 1],
        q = eastReturn[i]
      const n = Math.ceil(length(p, q) * 11)
      for (let j = 0; j < n; j++) {
        const t = (j + rand()) / n
        grass(k, p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, 0.05 + rand(0.06), rand)
      }
    }
  })
}

/** Dark turf and short flaring roots at the foot of each of the avenue limes. */
function limeFoot(k: Kit, x: number, z: number) {
  const rand = rng(Math.round(x * 71 + z * 43))
  const foot: Point = [x, k.ground(x, z) + 0.065, z]
  const ring = Array.from({ length: 12 }, (_, i): Point => {
    const a = (i * Math.PI) / 6,
      d = 0.84 + rand(0.23)
    const u = x + Math.cos(a) * d,
      v = z + Math.sin(a) * d
    return [u, k.ground(u, v) - 0.01, v]
  })
  ring.forEach((p, i) => k.tri(foot, ring[(i + 1) % ring.length], p, dark, undefined, [0.025, 1, 1]))
  for (let i = 0; i < 5; i++) {
    const a = 1.257 * i + rand(0.6),
      c = Math.cos(a),
      s = Math.sin(a)
    const root = (out: number, across: number, h: number): Point => {
      const u = x + c * out - s * across,
        v = z + s * out + c * across
      return [u, k.ground(u, v) + h, v]
    }
    const high = root(0.17, 0, 0.18 + rand(0.12)),
      tip = root(0.5 + rand(0.18), rand(0.12) - 0.06, -0.015)
    const bark = 'bark:#514534'
    k.tri(
      high,
      tip,
      root(0.28, -0.13, -0.015),
      bark,
      [
        [0.1, 0.22],
        [0.09, -0.14],
        [0, 0],
      ],
      [1, 0.55, 0.35]
    )
    k.tri(
      high,
      root(0.28, 0.13, -0.015),
      tip,
      bark,
      [
        [0.1, 0.22],
        [0.2, 0],
        [0.09, -0.14],
      ],
      [1, 0.35, 0.55]
    )
  }
  for (let i = 0; i < 28; i++) {
    const a = i * 2.4,
      d = 0.34 + rand(0.31)
    grass(k, x + Math.cos(a) * d, z + Math.sin(a) * d, 0.105 + rand(0.075), rand)
  }
}

/** The flowering pockets are visible in March. Estimate small cream and
 * yellow flowers in the longer summer grass without the spring trumpets. */
function flowers(k: Kit, x: number, z: number, rand: Random) {
  const tint = rand() < 0.35 ? '#fff7d8' : '#ffda50'
  for (let i = 0; i < 5; i++) {
    const u = x + rand(0.48) - 0.24,
      v = z + rand(0.43) - 0.215
    const y = k.ground(u, v),
      h = 0.194 + rand(0.121),
      lean = rand(0.138) - 0.069
    const centre: Point = [u + lean, y + h, v + lean * 0.52]
    k.tri([u - 0.004, y - 0.012, v + 0.002], [u + 0.004, y - 0.012, v - 0.002], centre, '#83983b')
    const angle = rand(6.28),
      size = 0.024 + rand(0.014)
    const edge = (a: number): Point => [
      centre[0] + Math.cos(a) * size,
      centre[1] + size * (0.43 + 0.72 * Math.sin(a - angle)),
      centre[2] + Math.sin(a) * size,
    ]
    for (let j = 0; j < 4; j++) {
      const a = angle + (j * Math.PI) / 2
      k.tri(centre, edge(a + 0.72), edge(a - 0.72), tint, undefined, [0.64, 1, 1])
    }
  }
}

/** Longer grass between the east limes. */
function* eastGrass(k: Kit) {
  const rand = rng(134800859)
  for (let row = 0; row < 13; row++) {
    absolute(k, () => {
      for (let i = 0; i < 140; i++) {
        // Metres south-east and south-west from the mapped corner. Follow
        // the gravel return, thinning out before the regularly mown centre.
        const u = row + 0.13 + rand()
        const edge = u < 8.12 ? 3.28 - 0.09 * u : 0.15
        const v = edge + (11.3 - edge) * rand() ** 1.3
        if (u > 10.8 + rand(2.5) || v > 8 + rand(3.3)) continue
        // Loose folds of longer grass along the limes. Keep the first blades
        // inside the gravel return, with short growth in the thinner patches.
        const phase = 3.1 * v + 1.7 * Math.sin(2.3 * u)
        const offset = v + Math.min(0.22, (v - edge) * 0.6) * Math.sin(phase)
        const h = 0.066 + rand(0.086) - 0.024 * Math.cos(phase)
        grass(k, 452.2 + 0.526 * u - 0.85 * offset, 325.5 + 0.85 * u + 0.526 * offset, h, rand)
      }
    })
    yield
  }
  absolute(k, () => {
    for (const [x, z] of [
      [452.1, 335.48],
      [448.93, 334.2],
      [454.68, 334.38],
      [455.24, 333.98],
      [449.56, 330.67],
      [454.31, 335.71],
      [448.35, 332.54],
      [442.88, 331.87],
    ])
      flowers(k, x, z, rand)
  })
}

/** Loose drifts of longer blades in the summer grass. */
function drift(k: Kit, a: Vec2, b: Vec2, count: number) {
  const rand = rng(Math.round(a[0] * 31 + a[1] * 17))
  absolute(k, () => {
    for (let i = 0; i < count; i++) {
      const t = rand(),
        x = a[0] + (b[0] - a[0]) * t + rand(1.2) - 0.6,
        z = a[1] + (b[1] - a[1]) * t + rand(1.2) - 0.6
      for (let j = 0; j < 6; j++) {
        grass(k, x + rand(0.54) - 0.27, z + rand(0.54) - 0.27, 0.105 + rand(0.09), rand)
      }
    }
  })
}

const place: Place = {
  ribbon(k, f, i, section) {
    // The long west end of the avenue path crosses the ground of Kenny Court. The rest is below.
    if (f.id === 'w28344638' && !i) strip(k, section, -1.3, 1.3, gravel, -0.03)
  },
  *paint(k) {
    yield* spread(k, quad, islands.map(outline), bed, chips)
    if (walk)
      for (let i = 0; i < walk.points.length - 1; i++) {
        gravelWalk(k, roadSection(walk, i), -0.015)
        yield
      }
    gravelWalk(k, roadSection({ id: 'south', tags: {}, points: south }, 0), -0.014)
    for (const id of islands) yield* mown(k, outline(id))
    wornEdge(k)
    yield
    yield* mown(k, outline('w134800850'))
    // The lawn north of the library runs on to the drive without a cut edge.
    pave(
      k,
      [
        [489.9, 268.9],
        [484.9, 264.7],
        [481, 263.2],
        [478.8, 262.7],
        [477, 263.2],
        [454.5, 275.7],
        [453.2, 278],
        [450.87, 273.02],
        [471.72, 260.96],
        [477.36, 259.23],
        [482.4, 259.83],
        [486.39, 262.86],
        [490.9, 269.3],
      ],
      lawn - 0.002,
      'grass:#7fac5b'
    )
    // Stone in front of the library
    pave(
      k,
      [
        [475, 302],
        [477.1, 306.2],
        [478.6, 308.9],
        [495.7, 299.4],
        [493.8, 295.9],
        [491.7, 292.3],
        [487.3, 294.7],
        [489.5, 298.4],
        [481.9, 302.6],
        [479.9, 299.3],
      ],
      bed,
      flags
    )
    yield
    // The mapped steps along the east wall of the library, laid flat so that they stay open.
    // Their real rise is unknown.
    const treads: [Vec2, Vec2] = [
      [483.9, 279],
      [480.75, 273.5],
    ]
    for (let i = 0; i < 6; i++) {
      const at = (t: number, out: number): Vec2 => [
        treads[0][0] + (treads[1][0] - treads[0][0]) * t + 0.868 * out,
        treads[0][1] + (treads[1][1] - treads[0][1]) * t - 0.497 * out,
      ]
      const [t, u] = [i / 6, (i + 1) / 6]
      pave(k, [at(t, 0.05), at(t, 1.5), at(u, 1.5), at(u, 0.05)], 0, i % 2 ? 'flags:#cfc6b6' : 'flags:#beb4a3')
    }
    yield
    // Path between the corner range and the library lawn, and the one through the corner
    pave(
      k,
      [
        [467.3, 308.9],
        [470.9, 309.7],
        [453.9, 281],
        [453.2, 278],
        [450.2, 271.6],
        [446.9, 273.3],
        [453.2, 284.4],
      ],
      bed,
      gravel
    )
    pave(
      k,
      [
        [436.3, 283.9],
        [441.1, 291.7],
        [442.8, 290.7],
        [440.7, 287.2],
        [436.9, 279.6],
        [434.4, 280.9],
      ],
      bed,
      gravel
    )
    pave(
      k,
      [
        [416.9, 277.4],
        [418.5, 276.3],
        [425.4, 286],
        [423.8, 287.2],
      ],
      bed,
      gravel
    )
    yield
    for (const [[x, z], yaw] of doors) {
      rigid(k, k.ground(x, z) - 0.03, () => k.at(x, 0, z, yaw, () => flight(k, 0, 2.1, 2, grey)))
    }
    for (const p of lamps) lamp(k, p)
    for (const [p, yaw] of benches) bench(k, p, yaw)
    yield
    for (const [x, z, , , genus] of plan.trees) {
      if (genus !== 'Tilia') continue
      absolute(k, () => limeFoot(k, x, z))
      yield
    }
    yield* eastGrass(k)
    for (const [a, b, count] of [
      [[472.2, 360.1], [456.1, 334.4], 22],
      [[491, 394.5], [480, 376.5], 26],
      [[392, 364], [446, 331.2], 34],
      [[386, 359], [411, 343.6], 16],
      [[456.25, 334.99], [447.34, 337.21], 12],
      [[451.47, 332], [440.4, 335.5], 11],
      [[431.06, 329.53], [422.28, 335.08], 12],
    ] as [Vec2, Vec2, number][]) {
      drift(k, a, b, count)
      yield
    }
  },
}
export default place
