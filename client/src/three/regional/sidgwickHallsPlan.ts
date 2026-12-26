import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Frame, type Solid } from './solidSpans'

// Lady Mitchell Hall, Little Hall and the car park before them, as walkers and
// routes meet them: columns, rails, bollards, the ramp and parked cars. The
// painters read the same figures. Nothing here draws.
//
// Both halls stand square to the Raised Faculty Building. The plan has one frame:
// U runs east along its north front, V runs south, from its north-west corner.
export const hallOrigin: Vec2 = [-612.6, 283.6],
  hallTurn = Math.atan2(7.7, 73.5)
export const hallPlan: Frame = frameAt(hallOrigin, hallTurn)
/** Paving north of both halls, laid with the steps of the Raised Faculty Building. */
export const terraceLevel = 4.94

export const mitchell = 'w26987090',
  little = 'w132558146'

/**
 * Corners of Lady Mitchell Hall in the frame, from the mapped outline. The hall is
 * the same on both sides, so each corner has a partner. `n` is where the north
 * chamfer ends behind the glass foyer, as on both photographs.
 */
export const mitchellCorners = {
  east: { s: [30.42, 96.39], se: [35.29, 93.08], e: [37.49, 78.84], ne: [37.34, 70.68], n: [32.2, 66.8] },
  west: { s: [21.68, 96.38], se: [17.64, 92.64], e: [14.85, 78.98], ne: [15.18, 70.06], n: [20.87, 66.8] },
} satisfies Record<string, Record<string, Vec2>>
/** Steel and glass foyer: north-east and north-west corner, and its back edge. */
export const foyer = { ne: [33.17, 60.59] as Vec2, nw: [18.72, 60.28] as Vec2, back: 65.8, hall: 67.45 }

/** Corners of Little Hall in the frame, in the order of the map. */
export const littleCorners: Vec2[] = [
  [76.62, 77.71],
  [78.94, 82.47],
  [87.25, 82.74],
  [90.18, 77.82],
  [90.2, 67.06],
  [76.74, 66.96],
]
/** Glass porch before the north wall, between two columns of the canopy. */
export const porch = { west: 80.3, east: 84.4, front: 65.95 }
/** Flat canopy from the terrace to the steps south of the Lecture Block. */
export const canopy = { west: 70, east: 87.05, north: 60.6, south: 66.6, low: 2.8, top: 3.55 }
export const canopyColumns: Vec2[] = [72.15, 78.95, 85.75].flatMap((u): Vec2[] => [
  [u, 61.3],
  [u, 65.95],
])
export const columnSize = 0.44

/** Ramp down along the west wall, between two brick walls with level copings. */
export const ramp = { west: 73.72, east: 75.52, head: 71.45, foot: 81.4, wall: 0.27, coping: 0.14 }
const down = (v: number) => (v - ramp.head) / (ramp.foot - ramp.head)
/** Height of the ramp above the sea at V. It ends on the paving. */
export const rampLevel = (u: number, v: number) =>
  terraceLevel + (terrainHeight(...hallPlan(u, ramp.foot)) + 0.012 - terraceLevel) * down(v)
export const rampFloors: Floor[] = [
  {
    way: 'little-hall-ramp',
    corners: (
      [
        [ramp.west, ramp.foot],
        [ramp.east, ramp.foot],
        [ramp.east, ramp.head],
        [ramp.west, ramp.head],
      ] as Vec2[]
    ).map(([u, v]) => {
      const [x, z] = hallPlan(u, v)
      return [x, rampLevel(u, v), z]
    }) as Floor['corners'],
    rails: 3,
  },
]
/** Side walls of the ramp, by the middle of each. */
export const rampWalls = [ramp.west - ramp.wall / 2, ramp.east + ramp.wall / 2]

/** Black guard rails square to a front: position along it, near and far post. */
export const guards: { hall: 'mitchell' | 'little'; u: number; v: Vec2 }[] = [
  ...[27.75, 25.95, 24.15].map((u) => ({ hall: 'mitchell' as const, u, v: [59.15, 60.05] as Vec2 })),
  ...[80.25, 81.35, 83.35, 84.45].map((u) => ({ hall: 'little' as const, u, v: [64.75, 65.6] as Vec2 })),
]
/** Rough concrete bollards along the head of the south steps and beside the hall. */
export const cones: Vec2[] = [
  [39.6, 70.75],
  [42.9, 70.75],
  [46.2, 70.75],
  [52.8, 70.75],
  [59.4, 70.75],
  [66, 70.75],
  [70.6, 70.75],
  [12.2, 70.6],
  [36.2, 93.9],
  [32.9, 96.9],
  [30.6, 97.2],
  [55.9, 103.2],
  [57, 107.2],
]
/** Handrail down the steps beside the hall. */
export const stepRail = { u: 40.55, head: 71.2, foot: 75 }
/** Brown cabinet against the north-east wall, September 2018. */
export const cabinet = { along: 3.75, wide: 1.05, deep: 0.62, high: 1.12 }

/** Grit bin against the north-west wall, September 2024. */
export const gritBin = { along: 2.4, wide: 1.35, deep: 0.62, high: 0.74 }
/** Place on the wall between the corners `ne` and `n`, metres along it and out from it. */
const onChamfer = (side: 'east' | 'west', along: number, out: number): Vec2 => {
  const { ne, n } = mitchellCorners[side],
    w = Math.hypot(n[0] - ne[0], n[1] - ne[1]),
    [s, t] = [(n[0] - ne[0]) / w, (n[1] - ne[1]) / w]
  return [
    ne[0] + s * along + Math.abs(t) * (side === 'east' ? out : -out),
    ne[1] + t * along - Math.abs(s) * out,
  ]
}

/** Parked cars with their noses to the east, 14 April 2008, and a few more. U, V, turn, paint. */
export const cars: [number, number, 0 | 1, number][] = [
  [51.6, 98.75, 1, 3],
  [51.4, 96.25, 1, 0],
  [51.7, 91.2, 1, 4],
  [51.5, 88.7, 1, 1],
  [51.6, 83.7, 0, 2],
  [6.4, 91.1, 0, 5],
  [6.2, 96, 1, 6],
]
export const carHeading = (nose: 0 | 1) => hallTurn + (nose ? Math.PI / 2 : -Math.PI / 2)
/** Marked bays, 2.5 m wide and 4.8 m deep, by their north end and their west edge. */
export const bays = [
  { u: 49.2, from: 82.45, count: 7 },
  { u: 3.9, from: 87.3, count: 5 },
]

/** Asphalt from the hall and the steps to the verge of Sidgwick Avenue. */
export const verge = 392.35
const edge = (x: number): Vec2 => {
  // Turn a point on the verge line into the frame.
  const [du, dv] = [x - hallOrigin[0], verge - hallOrigin[1]],
    [c, s] = [Math.cos(hallTurn), Math.sin(hallTurn)]
  return [du * c - dv * s, du * s + dv * c]
}
const { east: E, west: W } = mitchellCorners
export const asphalt: Vec2[] = [
  [38.7, 75.5],
  [63.4, 75.5],
  edge(-538.4),
  edge(-606.4),
  [-2.45, 82.3],
  [W.e[0] + 0.2, 81.6],
  [W.se[0] + 0.2, W.se[1] - 0.2],
  [W.s[0] + 0.2, W.s[1] - 0.2],
  [E.s[0] - 0.2, E.s[1] - 0.2],
  [E.se[0] - 0.2, E.se[1] - 0.2],
  [E.e[0] - 0.2, E.e[1]],
]
/** Slabs at the foot of the south steps, and from there to the ramp and the path. */
export const slabs: Vec2[][] = [
  [
    [37.42, 74.5],
    [38.75, 75.5],
    [63.4, 75.5],
    [63.4, 74.5],
  ],
  [
    [63.4, 74.5],
    [63.4, 84.8],
    [77.5, 85.05],
    [76.2, 81.3],
    [73.4, 81.3],
    [73.4, 74.5],
  ],
]
/** Kerbed corner beside the entrance with the board of 2008. */
export const island: Vec2[] = [
  [49.6, 102.6],
  [56.4, 102.6],
  [57.7, 108.8],
  [50.2, 108.4],
]
/** University board and black map case on the island, by their middle and width. */
export const boards = { sign: { u: 52, v: 105.2, w: 2.2 }, map: { u: 52.4, v: 103.4, w: 1.15 } }

/** Small trees in the asphalt south of the hall, by the survey of 2022. */
export const parkTrees: Vec2[] = [
  [14.4, 104.2],
  [25.3, 104.9],
  [38.6, 106.2],
]
/** Evergreen against the south wall, on the photographs of 2000 and 2008. */
export const evergreen: Vec2 = [26.6, 98.6]
/** Bush beside the black doors, 17 June 2000. Metres along the east wall. */
export const bush = 4.75
export const bushSize = 1.75
export const bushAt: Vec2 = (() => {
  const { se, e } = mitchellCorners.east,
    t = bush / Math.hypot(e[0] - se[0], e[1] - se[1])
  return [se[0] + (e[0] - se[0]) * t + 0.75, se[1] + (e[1] - se[1]) * t]
})()
const mapped = region.buildings.find((b) => b.id === mitchell)?.points ?? []
/** Walking outline: the south wall stands back between the corners. A resurvey falls back to the map. */
export const mitchellRing =
  mapped.length === 12
    ? [
        ...mapped.slice(0, 3),
        ...([W.s, E.s] as Vec2[]).map(([u, v]) => hallPlan(u, v - 0.5)),
        ...mapped.slice(3),
      ]
    : undefined

/** Hedge along the west edge, about 1.9 m high in the survey of 2022. Map metres. */
export const parkHedge: [Vec2, Vec2] = [
  [-608.4, 382.6],
  [-609.7, 367.2],
]
/** Cycle stands beside Little Hall, first and last. */
export const littleHoops: [Vec2, Vec2] = [
  [72.35, 76.7],
  [72.35, 79.55],
]

const at = (p: Vec2) => hallPlan(...p)
const line = (id: string, a: Vec2, b: Vec2, deep: number, high: number) =>
  solidLine('halls-' + id, [at(a), at(b)], deep, high)
export const sidgwickHallSolids: Solid[] = [
  ...canopyColumns.map((p, i) => solidPost('halls-column-' + i, at(p), columnSize, 2.8, hallTurn)),
  solidBox(
    'halls-porch',
    hallPlan,
    (porch.west + porch.east) / 2,
    (porch.front + 67.1) / 2,
    porch.east - porch.west,
    67.1 - porch.front,
    2.5
  ),
  ...rampWalls.flatMap((u, i) => line('ramp-' + i, [u, ramp.head], [u, ramp.foot], ramp.wall, 1.05)),
  ...guards.flatMap(({ u, v }, i) => line('guard-' + i, [u, v[0]], [u, v[1]], 0.08, 0.95)),
  ...(
    [
      ['cabinet', 'east', cabinet],
      ['grit-bin', 'west', gritBin],
    ] as const
  ).flatMap(([id, side, { along, wide, deep, high }]) =>
    line(
      id,
      onChamfer(side, along - wide / 2, deep / 2),
      onChamfer(side, along + wide / 2, deep / 2),
      deep,
      high
    )
  ),
  ...cones.map((p, i) => solidPost('halls-bollard-' + i, at(p), 0.42, 0.72, hallTurn)),
  ...line('step-rail', [stepRail.u, stepRail.head], [stepRail.u, stepRail.foot], 0.06, 0.95),
  ...cars.map(([u, v], i) => solidBox('halls-car-' + i, hallPlan, u, v, 4.5, 1.78, 1.45)),
  solidBox(
    'halls-hoops',
    hallPlan,
    littleHoops[0][0],
    (littleHoops[0][1] + littleHoops[1][1]) / 2,
    1.7,
    littleHoops[1][1] - littleHoops[0][1] + 0.5,
    1
  ),
  ...parkTrees.map((p, i) => solidPost('halls-tree-' + i, at(p), 0.2, 2, hallTurn)),
  // The evergreen has leaves down to the ground.
  solidPost('halls-evergreen', at(evergreen), 2.3, 2, hallTurn),
  ...solidShrub('halls-bush', at(bushAt), bushSize, bushSize),
  ...solidLine('halls-hedge', parkHedge, 0.95, 1.85),
  solidBox('halls-sign', hallPlan, boards.sign.u, boards.sign.v, boards.sign.w, 0.12, 1.35),
  solidBox('halls-map', hallPlan, boards.map.u, boards.map.v, boards.map.w, 0.14, 2.1),
]
