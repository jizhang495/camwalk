import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import { length, yawOf } from '../roadPlan'
import { plot, type Floor } from './placeFloors'
import { frameAt, frameOf } from './solidSpans'

// Memorial Court of Clare College as walkers and routes meet it: the way through
// the memorial arch, the passage below the Ashby Court range, the cheeks of the
// front steps, the sculptures and the planters. The models in blocks/ and the
// painter in places/ read the same figures. Nothing here draws.
const site = (id: string) => region.buildings.find((b) => b.id === id)
const east = site('w139285980'),
  ashby = site('w98523434')

/** Corners of the east range in the order of the map: south-west, south-east, north-east, north-west. */
export const eastRing: Vec2[] = east?.points ?? [
  [-497.2, -90.5],
  [-488.3, -90.5],
  [-490, -154.8],
  [-498.5, -154.8],
]
const [sw, se, ne, nw] = eastRing

/** Outline of the south range, whose canted corner takes both roofs round the bend. */
export const southRing = site('w139285981')?.points ?? []
export const ashbyRing = ashby?.points ?? []

// The survey shows the arch set about a metre back on both sides, 9 m wide and
// centred on the mapped steps. Local x runs north and local z runs out to the east.
export const archYaw = yawOf(se, ne)
const across = (a: Vec2, b: Vec2, z: number): Vec2 => [a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]), z]
const axis = -123
export const archCentre: Vec2 = [(across(se, ne, axis)[0] + across(sw, nw, axis)[0]) / 2, axis]
export const archAt = frameAt(archCentre, archYaw)
export const arch = {
  /** From the axis to the ends of the recess and to the sides of the passage. */
  half: 4.65,
  way: 2.42,
  /** From the middle of the range to its main walls and to the recessed fronts. */
  wall: length(across(se, ne, axis), across(sw, nw, axis)) / 2,
  front: 3.5,
  /** Half the clear width of the doorway in the east front and between the columns in the west one. */
  door: 1.03,
  /** Leaves of its iron gate, folded back along the passage: width, and hinge behind the recessed front. */
  leaf: { w: 1, back: 0.52 },
  open: 1.2,
}
/** Distance of the three-storey part from the arch to its ends, and to the middle of its door and centrepiece. */
export const tall = 27.3,
  centreBay = 16.1
/** Piers beside the doors to the court: metres from the middle, width and front. */
export const porchPier = { x: 1.75, w: 0.76, front: 0.41 }
/** Sill of the centrepieces towards the gardens. */
export const centreSill = { w: 2.02, front: 0.43 }

/** Passage below the Ashby Court range, in line with the mapped paths on both sides. */
export const ashbyPassage = { x: -556.9, half: 0.64, head: 2.55 }
/** The two doors of that range towards the great court. Each stands in a bay of this half width and depth. */
export const ashbyDoors = [-547.5, -569]
export const doorBay = { half: 2.85, out: 0.32 }
/** Stone feet of the two columns on the end of a pavilion: metres from its middle, width and front. */
export const columnBase = { x: 1.28, w: 0.72, front: 0.37 }
/** The ends that carry them. */
const columnEnds = [
  [ashbyRing, 11],
  [southRing, 1],
  [southRing, 5],
] satisfies [Vec2[], number][]

type Open = { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }
/**
 * Ground floors with a way through, for navigation. The passage below the Ashby Court range
 * has its ceiling here, the higher arch in `memorialCeilings`.
 */
export const memorialPassages = new Map<Feature, Open>()
if (east?.points.length === 4) {
  const { half, way, wall, front, door, open } = arch
  const side = (s: -1 | 1): Vec2[] => {
    const inner = [
      archAt(s * half, wall),
      archAt(s * half, front),
      archAt(s * way, front),
      archAt(s * way, -front),
      archAt(s * half, -front),
      archAt(s * half, -wall),
    ]
    return s < 0 ? [sw, se, ...inner] : [ne, nw, ...inner.reverse()]
  }
  const post = (from: number, to: number, z0: number, z1: number) =>
    [
      [from, z0],
      [from, z1],
      [to, z1],
      [to, z0],
    ].map(([x, z]) => archAt(x, z))
  memorialPassages.set(east, {
    solid: [
      side(-1),
      side(1),
      ...([-1, 1] as const).flatMap((s) => [
        post(s * door, s * way, front - 0.65, front + 0.05),
        post(s * open, s * way, -front - 0.05, 0.6 - front),
      ]),
    ],
    ceilings: [],
    walks: [[archAt(0, 9), archAt(0, -9)]],
  })
}
if (ashby?.points.length === 18) {
  const p = ashby.points,
    { x, half } = ashbyPassage
  const [w, e] = [x - half, x + half]
  const north = across2(p[15], p[16]),
    south = across2(p[4], p[5])
  memorialPassages.set(ashby, {
    solid: [
      [...p.slice(0, 5), [w, south(w)], [w, north(w)], p[16], p[17]],
      [[e, south(e)], ...p.slice(5, 16), [e, north(e)]],
    ],
    ceilings: [
      [
        [w, north(w)],
        [e, north(e)],
        [e, south(e)],
        [w, south(w)],
      ],
    ],
    walks: [
      [
        [x, north(x) - 2.5],
        [x, south(x) + 2.5],
      ],
    ],
  })
}
function across2(a: Vec2, b: Vec2) {
  return (x: number) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
}

/**
 * The front steps climb from the drive to the terrace: five risers, a paved landing and
 * four more between two stone cheeks, as the views of 2016 and 2022 show. The shared
 * ground is an even slope here, so the flights stand on it as raised floors.
 */
export const frontSteps = {
  foot: -474.6,
  landing: [-476.7, -480.1],
  head: -481.8,
  back: -488.2,
  north: 128.65,
  south: 117.42,
  /** Middle of each cheek. Both stand clear of the mapped steps. */
  cheeks: [-129.02, -117.05],
  cheekWidth: 0.72,
  low: terrainHeight(-474.6, axis),
  high: terrainHeight(-488.6, axis) + 0.045,
  risers: [5, 4],
}
export const stepRise = (frontSteps.high - frontSteps.low) / 9
export const landingLevel = frontSteps.low + 5 * stepRise
/** Walking floors of the flights. Each slopes through the middle of its treads. */
export const memorialFloors: Floor[] = (() => {
  const { foot, landing, head, back, north, south, low, high } = frontSteps
  const lower = (landing[0] - foot) / 8,
    upper = (head - landing[1]) / 6
  const piece = (from: number, to: number, a: number, b: number) =>
    plot(
      ([u, v]) => [-v, -u],
      'memorial-steps',
      [south, north],
      [-from, -to],
      (_, v) => (v === -from ? a : b),
      ''
    )
  const [a, b, c, d] = [foot - lower, landing[0] + lower, landing[1] - upper, head + upper]
  return [
    piece(a, b, low + 0.032, landingLevel),
    piece(b, c, landingLevel, landingLevel),
    piece(c, d, landingLevel, high),
    piece(d, back, high, high),
  ]
})()
/** Boxed trees on carved plinths in front of the arch, in the frame of the arch. */
export const boxedTrees: Vec2[] = [
  [-5.35, arch.wall + 0.72],
  [5.35, arch.wall + 0.72],
]
/** Middle and bearing of Henry Moore's Falling Warrior, then of the double helix by Charles Jencks. */
export const warrior = { at: [-513.2, -122.8] as Vec2, yaw: 1.48, w: 1.72, d: 0.86 }
export const helix = { at: [-456.7, -88.9] as Vec2, yaw: 0.75 }

/**
 * The door of Thirkill Court stands in a recess 7.7 m wide between two parts of the west
 * range that project by 1.5 m. These are the fronts and ends of both. The photograph of
 * October 2016 and the survey agree on them within half a metre. The mapped outline has
 * each step about 4 m farther from the door.
 */
export const linkFront = -573.2,
  linkRidge = -577.3,
  linkEnd = -84.7,
  southFront = -572.95,
  southEnd = -77.05

/**
 * The two Scots pines of the great court. Heights and crowns are from the 1 m survey, the
 * trunks from the views of 7 September 2013, to about 2 m.
 */
export const pines = [
  { at: [-511.4, -135.6] as Vec2, height: 13.8, crown: 17, girth: 1.05, lean: [0.9, -0.5] as Vec2, seed: 5 },
  { at: [-514.8, -105.6] as Vec2, height: 10.6, crown: 12.5, girth: 0.62, lean: [-0.7, 0.3] as Vec2, seed: 2 },
]

/**
 * What closes the arch from above, for the camera: the vault, the entablature on the columns
 * of both fronts and the lintel of the doorway. Heights are in map metres.
 */
export const memorialCeilings = east
  ? (
      [
        [-arch.front, arch.front, arch.half, 7.9, 13],
        [arch.front - 0.55, arch.front + 0.1, arch.way, 5.27, 6.3],
        [-arch.front - 0.1, 0.55 - arch.front, arch.way, 5.27, 6.3],
        [arch.front - 0.52, arch.front - 0.05, arch.door + 0.4, 3.25, 4.2],
      ] as const
    ).map(([from, to, half, low, high]) => ({
      roof: [archAt(-half, to), archAt(half, to), archAt(half, from), archAt(-half, from)],
      low: foundationLevel(east) + low,
      high: foundationLevel(east) + high,
    }))
  : []

type Quad = [Vec2, Vec2, Vec2, Vec2]
const box = (at: (u: number, v: number) => Vec2, u: number, v: number, w: number, d: number): Quad => [
  at(u - w / 2, v - d / 2),
  at(u + w / 2, v - d / 2),
  at(u + w / 2, v + d / 2),
  at(u - w / 2, v + d / 2),
]

/**
 * Beds along the walls of the great court and of Thirkill Court. Each runs from left to right
 * as seen from the wall, with its depth, the gaps for doors and paths, and the height of its shrubs.
 */
export const courtBeds: { line: [Vec2, Vec2]; deep: number; open: Vec2[]; tall?: number }[] = [
  // Great court, clear of its doors and paths.
  {
    line: [
      [-501.6, -85.9],
      [-532.4, -85.9],
    ],
    deep: 1.9,
    open: [[13.8, 17]],
  },
  {
    line: [
      [-498.1, -117.3],
      [-497.5, -91.6],
    ],
    deep: 1.75,
    open: [[8.6, 12.2]],
  },
  {
    line: [
      [-498.6, -152.6],
      [-498.3, -129.4],
    ],
    deep: 1.75,
    open: [[11.7, 15.3]],
    tall: 1.05,
  },
  // Thirkill Court, both sides of the memorial door, and the front of the south range.
  {
    line: [
      [-574.3, -73.8],
      [-574.3, -84.9],
    ],
    deep: 1.2,
    open: [[5.9, 9.4]],
    tall: 0.95,
  },
  {
    line: [
      [-540.4, -62.9],
      [-569.4, -62.9],
    ],
    deep: 1.1,
    open: [
      [4, 7.4],
      [23.6, 27],
    ],
  },
]
/** A point s metres along a bed and r metres out from the wall, and the stretches between its gaps. */
export function bedRuns({ line: [a, b], open }: (typeof courtBeds)[number]) {
  const long = length(a, b),
    [ux, uz] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  const at = (s: number, r: number): Vec2 => [a[0] + ux * s - uz * r, a[1] + uz * s + ux * r]
  const starts = [0, ...open.map(([, to]) => to)],
    ends = [...open.map(([from]) => from), long]
  return { at, runs: starts.map((from, i): Vec2 => [from, ends[i]]).filter(([from, to]) => to - from > 0.4) }
}

/** What stands before the walls of the ranges at the height of a body. */
const wallFeet: [name: string, outline: Quad, height: number][] = (() => {
  const share = (a: Vec2, b: Vec2) => ((axis - a[1]) / (b[1] - a[1])) * length(a, b)
  const sides = [-1, 1]
  const { half, out } = doorBay,
    p = ashbyRing,
    north = p.length === 18 ? frameAt(p[15], yawOf(p[15], p[17])) : undefined
  const garden = frameAt(se, yawOf(se, ne)),
    court = frameAt(nw, yawOf(nw, sw))
  return [
    ...sides.flatMap((s): [string, Quad, number][] => [
      [
        'sill-' + s,
        box(garden, share(se, ne) + s * centreBay, centreSill.front / 2, centreSill.w, centreSill.front),
        1.6,
      ],
      ...sides.map((t): [string, Quad, number] => [
        `pier-${s}-${t}`,
        box(
          court,
          share(nw, sw) + s * centreBay + t * porchPier.x,
          porchPier.front / 2,
          porchPier.w,
          porchPier.front
        ),
        5,
      ]),
    ]),
    // The bay of a door in the Ashby Court range, on both sides of the opening.
    ...(north
      ? ashbyDoors.flatMap((x, i) =>
          sides.map((t): [string, Quad, number] => {
            const [from, to] = [1.2, half + 0.1]
            return [
              `bay-${i}-${t}`,
              box(north, p[15][0] - x + (t * (from + to)) / 2, (out + 0.17) / 2, to - from, out + 0.17),
              5,
            ]
          })
        )
      : []),
    ...columnEnds.flatMap(([ring, i], n) =>
      ring[i + 1]
        ? sides.map((s): [string, Quad, number] => [
            `column-${n}-${s}`,
            box(
              frameOf(ring[i], ring[i + 1]),
              s * columnBase.x,
              columnBase.front / 2,
              columnBase.w,
              columnBase.front
            ),
            5,
          ])
        : []
    ),
  ]
})()
/** Everything in the courts that stops a walker, for the plan in places/. */
export const memorialSolids: [name: string, outline: Quad, height: number][] = [
  // Both parts of the west range beside the door of Thirkill Court, beyond the outline.
  [
    'thirkill-north',
    [
      [-574.6, linkEnd],
      [linkFront, linkEnd],
      [linkFront, -89.2],
      [-574.6, -89.2],
    ],
    6,
  ],
  [
    'thirkill-south',
    [
      [-574.4, -73.5],
      [southFront, -73.5],
      [southFront, southEnd],
      [-574.4, southEnd],
    ],
    6,
  ],
  ...boxedTrees.map(([x, z], i): [string, Quad, number] => ['boxed-tree-' + i, box(archAt, x, z, 1, 0.9), 2.4]),
  ...frontSteps.cheeks.map((z, i): [string, Quad, number] => [
    'cheek-' + i,
    box((x, v) => [x, v], (frontSteps.foot + frontSteps.back) / 2 + 1.9, z, 10.4, frontSteps.cheekWidth),
    1.1,
  ]),
  ...[-1, 1].map((s): [string, Quad, number] => [
    'arch-gate-' + s,
    box(archAt, s * (arch.door - 0.02), arch.front - arch.leaf.back - arch.leaf.w / 2, 0.06, arch.leaf.w),
    3.1,
  ]),
  ['falling-warrior', box(frameAt(warrior.at, warrior.yaw), 0, 0, warrior.w, warrior.d), 1.5],
  ...pines.map(({ at: [x, z], girth }, i): [string, Quad, number] => [
    'pine-' + i,
    box((u, v) => [x + u, z + v], 0, 0, girth, girth),
    4,
  ]),
  ['double-helix', box(frameAt(helix.at, helix.yaw), 0, 0, 2.5, 1), 3],
  ...wallFeet,
  // The thick part of the shrubs. Leaves and the grasses along the edge give way.
  ...courtBeds.flatMap((bed, i) => {
    const { at, runs } = bedRuns(bed),
      deep = 0.7 * bed.deep
    return runs.map(([from, to], j): [string, Quad, number] => [
      `bed-${i}-${j}`,
      [at(from + 0.1, 0), at(to - 0.1, 0), at(to - 0.1, deep), at(from + 0.1, deep)],
      1.1,
    ])
  }),
]
