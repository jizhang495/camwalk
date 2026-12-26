import type { Vec2 } from '../../geo'
import { terrainHeight } from '@camwalk/shared'
import { bayRing, frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plots round the north end of Trafalgar Road and Ferry Path. Each plan starts
// at the left end of a front, seen from the street: u runs along it and v into
// the plot, in metres. The corners are those of the outlines on the map. This
// file holds no drawing code, because the route planner loads it.
const fronts = {
  // The Old Spring, from the party wall with 2 Ferry Path to the north.
  spring: [
    [710.7, -1151],
    [710.6, -1158.7],
  ],
  // The cycle shop, from the corner of the splay along Chesterton Road.
  cycles: [
    [709.3, -1191.4],
    [701.2, -1188.8],
  ],
  // Its workshop, along Ferry Path from the south.
  workshop: [
    [714.6, -1169.2],
    [714.4, -1187.4],
  ],
  // The new block at the corner of Trafalgar Road, and 52 Chesterton Road next to it.
  corner: [
    [640.9, -1168.7],
    [629.7, -1164.6],
  ],
  // The old shops of Nelson Court, from the pub garden to Trafalgar Road.
  parade: [
    [679.9, -1181.7],
    [648.5, -1171.3],
  ],
  // The flats behind them, along the courtyard from the north.
  court: [
    [656.6, -1164.6],
    [662, -1147.8],
  ],
  // 2a Trafalgar Road, from the gate of the courtyard to the south.
  cottage: [
    [648.7, -1156.8],
    [648.5, -1149.5],
  ],
  // Springfield Court, along Chesterton Road from the west.
  springfield: [
    [622.7, -1192.5],
    [632.8, -1196.1],
  ],
} satisfies Record<string, [Vec2, Vec2]>
export type Front = keyof typeof fronts

/** Position on the map and turn of a front. */
export function place(front: Front) {
  const [[x, z], [s, t]]: [Vec2, Vec2] = fronts[front]
  return { x, z, yaw: Math.atan2(z - t, s - x) }
}
export function onMap(front: Front) {
  const { x, z, yaw } = place(front)
  const at = frameAt([x, z], yaw)
  return (u: number, v: number): Vec2 => at(u, -v)
}

/** Forecourt of the pub: wall, railings with their gate, and the lamp. */
export const forecourt = {
  line: -3.62,
  wall: [0.62, 2.02] as Vec2,
  rails: [
    [2.2, 3.55],
    [4.75, 7.78],
  ] as Vec2[],
  lamp: [2.1, -3.3] as Vec2,
}

/** The Old Spring: its house, the dining room in front, the porch between, and the rooms behind. */
export const pub = {
  long: 12.75,
  deep: 6.1,
  room: { from: 7.85, gable: 12.5, to: 17.2, out: -3.75, back: 0.4 },
  porch: { l: 3.27, r: 4.93, out: 1.1, cheek: 0.2 },
  /** Kitchens across the back, stores to the south and a range in the middle of the yard. */
  kitchens: { from: -0.2, to: 10.55 },
  stores: { from: -0.3, side: 4.1, far: 23.15 },
  range: { side: 9.1, far: 17.05 },
  /** Boarded fence round the open yard. */
  fence: [
    [17.1, 10.7],
    [16.1, 13],
    [9.2, 13.05],
  ] as Vec2[],
  /** A table with four chairs, and two pots of bamboo. */
  table: { u: 6.3, out: 1.9, turn: 0.5 },
  pots: { at: [3.0, 5.2], out: 1.45 },
}

/** Set-back shop in the row of Nelson Court: its ends and how far its front stands behind the others. */
export const setBackShop = { from: 10.2, to: 15.4, set: 0.95 }
/** North block of the flats, its front bent twice, then the south block up to its tall corner. */
export const courtFlats = {
  deep: 10.4,
  rooms: { w: 2.2, front: 0.02 },
  north: [
    [2.2, 1.0],
    [5.7, 1.35],
    [10.4, 0.95],
  ] as Vec2[],
  /** The white stair between the blocks. */
  stair: 2.6,
  south: [
    [12.2, 1.25],
    [14.95, 1.0],
    [17.6, 0.05],
  ] as Vec2[],
  /** Wall of the passage to the cycles, beside that corner. */
  passage: [
    [17.6, 1.72],
    [21.5, 1.82],
  ] as Vec2[],
  /** The lower wing in the south-east corner. */
  wing: [
    [17.35, 10.4],
    [21.6, 10.4],
    [21.95, 17.3],
    [17.27, 17.15],
  ] as Vec2[],
}

/** Ground floor of 56-58 Chesterton Road, from Trafalgar Road round to the main road. */
const bend: [Vec2, Vec2, Vec2] = [
  [-0.93, 3.15],
  [-1.92, 0],
  [1, 0],
]
export const cornerBlock = { wide: 11.93, back: 6.45, side: 0.12 }
export const cornerSteps = 10
export const cornerCurve = Array.from({ length: cornerSteps + 1 }, (_, i): Vec2 => {
  const t = i / cornerSteps
  const mix = (n: 0 | 1) => (1 - t) ** 2 * bend[0][n] + 2 * t * (1 - t) * bend[1][n] + t * t * bend[2][n]
  return [mix(0), mix(1)]
})
/** Its two-storey end on Trafalgar Road. */
export const cornerWing = { front: 15.66, step: 21.7, far: 26.08, inner: 6.35, outer: 5.72, west: 12.02 }

type Bed = { front: Front; from: Vec2; to: Vec2; high: number; n: number }
/** Close rows of shrubs before that wing, and in the court of Nelson Court. */
export const cornerBeds: Bed[] = [
  { front: 'corner', from: [5.15, 15.9], to: [5.15, 19.7], high: 0.8, n: 5 },
  { front: 'corner', from: [5.75, 22], to: [5.85, 25.8], high: 0.8, n: 5 },
]
export const courtBed: Bed = { front: 'court', from: [20.6, -7.6], to: [21.6, -1.6], high: 1.05, n: 5 }

/** Rear wall of 2a Trafalgar Road and its two ends, which follow the outline. */
export const cottageBack = 7.15
export const cottageNorth = (v: number) => -0.3 * v
export const cottageSouth = (v: number) => 7.3 - 0.05 * v

/** Gate and post boxes of Nelson Court between its wing and 2a Trafalgar Road. */
export const nelsonGate = { u: 35.2, v: [11.68, 13.93] as Vec2 }

/** Garden walls of Springfield Court: a tall one to the west and a low one along the street. */
export const springfieldYard = -2.9
export const springfieldWall: { side: Vec2[]; front: Vec2[]; pier: Vec2 } = {
  side: [
    [-1.5, 25],
    [-1.5, 5.4],
    [-0.12, 5.4],
  ],
  front: [
    [0, springfieldYard],
    [8.7, springfieldYard],
  ],
  pier: [8.7, springfieldYard],
}
/** Stone bays on its street front: their middles, half the width at the wall and in front, and depth. */
export const springfieldBays = { at: [2.9, 6.6], half: 1.28, front: 0.74, out: 0.95 }
/** The house of Springfield Court, the link behind it and the flats which stand over the parking. */
export const springfieldPlan = {
  wide: 10.6,
  deep: 8.3,
  link: 5.4,
  east: 7.5,
  from: 9.6,
  to: 24.6,
  /** Ceiling of the parking, and how far its rear wall stands inside the end of the flats. */
  floor: 2.85,
  end: 0.25,
  piers: [9.85, 14.4, 19.6, 24.35],
  /** Three stone bays on the west side. */
  towers: { at: [14.2, 18.3, 22.4], half: 1.18, front: 0.66, out: 0.85 },
  store: { u: [9.55, 11.15] as Vec2, v: [18.6, 24.6] as Vec2, high: 2.75 },
}
/** Bench and young tree in the court of Nelson Court, in the frame of its flats. */
export const courtBench = { u: 19.2, v: -6.6, turn: 0.5, w: 2.1, d: 0.5 }
export const courtTree: Vec2 = [17.9, -3.9]
/** Boarded screen from the back of 2a Trafalgar Road towards the court: its start and length. */
export const cottageScreen = { u: 6.9425, v: 7.15, long: 1.6 }

const spring = onMap('spring'),
  parade = onMap('parade'),
  springfield = onMap('springfield'),
  court = onMap('court'),
  cottage = onMap('cottage'),
  corner = onMap('corner')

/** Walls which people meet, where they leave the mapped outlines. */
export const trafalgarRings: [id: string, ring: Vec2[]][] = [
  [
    'w110256313',
    (
      [
        [0, 0],
        [pub.room.from, 0],
        [pub.room.from, pub.room.out],
        [pub.room.to, pub.room.out],
        [pub.room.to, pub.kitchens.to],
        ...pub.fence,
        [pub.range.side, pub.fence[2][1]],
        [pub.range.side, pub.range.far],
        [pub.stores.side, pub.range.far],
        [pub.stores.side, pub.stores.far],
        [pub.stores.from, pub.stores.far],
        [pub.kitchens.from, pub.kitchens.to],
        [pub.kitchens.from, pub.deep],
        [0, pub.deep],
      ] as Vec2[]
    ).map(([u, v]) => spring(u, v)),
  ],
  [
    'w166374878',
    [
      ...(
        [
          [33.08, 0],
          [36.49, 11.6],
          [29.45, 11.72],
          [29.3, 8.94],
          [27.5, 8.92],
        ] as Vec2[]
      ).map(([u, v]) => parade(u, v)),
      ...(
        [
          [0, courtFlats.rooms.front],
          [courtFlats.rooms.w, courtFlats.rooms.front],
          ...courtFlats.north,
          [courtFlats.north[2][0], courtFlats.stair],
          [courtFlats.south[0][0], courtFlats.stair],
          ...courtFlats.south,
          ...courtFlats.passage,
          ...courtFlats.wing.slice(1),
          courtFlats.wing[0],
          [13.4, courtFlats.deep],
        ] as Vec2[]
      ).map(([u, v]) => court(u, v)),
      ...(
        [
          [16.6, 22.4],
          [11.4, 22.35],
          [11, 12.8],
          [4.71, 12.95],
          [0, 0],
          [setBackShop.from, 0],
          [setBackShop.from, setBackShop.set],
          [setBackShop.to, setBackShop.set],
          [setBackShop.to, 0],
        ] as Vec2[]
      ).map(([u, v]) => parade(u, v)),
    ],
  ],
  [
    'w879332859',
    (
      [
        [cornerBlock.side, cornerBlock.back],
        ...cornerCurve,
        [cornerBlock.wide, 0],
        [cornerBlock.wide, cornerBlock.back - 0.2],
      ] as Vec2[]
    ).map(([u, v]) => corner(u, v)),
  ],
  [
    'w879332856',
    (
      [
        [cornerWing.outer, cornerWing.front],
        [cornerWing.outer, cornerWing.step],
        [cornerWing.inner, cornerWing.step],
        [cornerWing.inner, cornerWing.far],
        [cornerWing.west, cornerWing.far],
        [cornerWing.west, cornerWing.front],
      ] as Vec2[]
    ).map(([u, v]) => corner(u, v)),
  ],
  [
    'w166374926',
    (
      [
        [0, 0],
        [cottageSouth(0), 0],
        [cottageSouth(cottageBack), cottageBack],
        [cottageNorth(cottageBack), cottageBack],
      ] as Vec2[]
    ).map(([u, v]) => cottage(u, v)),
  ],
  // The parking under the flats is open to the yard, between its two brick ends.
  [
    'w179632963',
    (({ wide, deep, link, east, from, to, end }) =>
      (
        [
          [0, 0],
          [wide, 0],
          [wide, deep],
          [link, deep],
          [link, from],
          [east, from],
          [east, from + 0.05],
          [0.05, from + 0.05],
          [0.05, to - end],
          [east, to - end],
          [east, to],
          [0, to],
        ] as Vec2[]
      ).map(([u, v]) => springfield(u, v)))(springfieldPlan),
  ],
]
/** The flats over the parking of Springfield Court, as a ceiling for the camera. */
export const springfieldCeiling = (() => {
  const { east, from, to, floor } = springfieldPlan
  const roof = (
    [
      [0, from],
      [east, from],
      [east, to],
      [0, to],
    ] as Vec2[]
  ).map(([u, v]) => springfield(u, v))
  const ground = terrainHeight(...springfield(east / 2, (from + to) / 2))
  return { roof, low: ground + floor, high: ground + 7.3 }
})()

/** A row of shrubs so close that nobody steps between them. */
const bedSolid = (id: string, { front, from, to, high, n }: Bed) =>
  solidLine(
    id,
    [from, to].map(([u, v]) => onMap(front)(u, v)),
    0.7 * Math.min(1.3, (1.25 * Math.hypot(to[0] - from[0], to[1] - from[1])) / n),
    high
  )
const onPub = (() => {
  const { x, z, yaw } = place('spring')
  return frameAt([x, z], yaw)
})()
const tableAt = frameAt(onPub(pub.table.u, pub.table.out), place('spring').yaw + pub.table.turn)

export const trafalgarSolids: Solid[] = [
  // Brick cheeks of the porch, the table with a chair on each side, and the pots.
  ...[pub.porch.l + pub.porch.cheek / 2, pub.porch.r - pub.porch.cheek / 2].map((u, i) =>
    solidBox('spring-porch-' + i, onPub, u, pub.porch.out / 2, pub.porch.cheek, pub.porch.out, 2.2)
  ),
  solidBox('spring-table-0', tableAt, 0, 0, 1.86, 0.76, 0.9),
  solidBox('spring-table-1', tableAt, 0, 0, 0.76, 1.86, 0.9),
  ...pub.pots.at.map((u, i) => solidPost('spring-pot-' + i, onPub(u, pub.pots.out), 0.42, 1.17, place('spring').yaw)),
  ...cornerBeds.flatMap((bed, i) => bedSolid('corner-bed-' + i, bed)),
  ...bedSolid('nelson-bed', courtBed),
  // Under and beside the flats of Springfield Court.
  ...springfieldPlan.piers.map((v, i) =>
    solidQuad(
      'springfield-pier-' + i,
      (
        [
          [springfieldPlan.east - 0.6, v - 0.25],
          [springfieldPlan.east, v - 0.25],
          [springfieldPlan.east, v + 0.25],
          [springfieldPlan.east - 0.6, v + 0.25],
        ] as [Vec2, Vec2, Vec2, Vec2]
      ).map(([u, w]) => springfield(u, w)) as [Vec2, Vec2, Vec2, Vec2],
      springfieldPlan.floor
    )
  ),
  ...springfieldPlan.towers.at.map((v, i) => {
    const [a, b, c, d] = bayRing(v, springfieldPlan.towers).map(([along, out]) => springfield(out, along))
    return solidQuad('springfield-tower-' + i, [a, b, c, d], 8)
  }),
  (() => {
    const {
      u: [l, r],
      v: [near, far],
      high,
    } = springfieldPlan.store
    return solidQuad(
      'springfield-store',
      [springfield(l, near), springfield(r, near), springfield(r, far), springfield(l, far)],
      high
    )
  })(),
  ...solidLine(
    'spring-wall',
    forecourt.wall.map((u) => spring(u, forecourt.line)),
    0.24,
    0.95
  ),
  ...forecourt.rails.flatMap((run, i) =>
    solidLine(
      `spring-rails-${i}`,
      run.map((u) => spring(u, forecourt.line)),
      0.07,
      0.95
    )
  ),
  solidPost('spring-lamp', spring(...forecourt.lamp), 0.16, 2.6),
  ...solidLine(
    'nelson-gate',
    nelsonGate.v.map((v) => parade(nelsonGate.u, v)),
    0.14,
    2.5
  ),
  ...solidLine(
    'springfield-side',
    springfieldWall.side.map(([u, v]) => springfield(u, v)),
    0.24,
    2.05
  ),
  ...solidLine(
    'springfield-front',
    springfieldWall.front.map(([u, v]) => springfield(u, v)),
    0.26,
    0.72
  ),
  ...springfieldBays.at.map((x, i) => {
    const [a, b, c, d] = bayRing(x, springfieldBays).map(([u, v]) => springfield(u, v))
    return solidQuad('springfield-bay-' + i, [a, b, c, d], 3)
  }),
  solidBox(
    'nelson-bench',
    frameAt(court(courtBench.u, courtBench.v), place('court').yaw + courtBench.turn),
    0,
    0,
    courtBench.w,
    courtBench.d,
    0.5
  ),
  solidPost('nelson-tree', court(...courtTree), 0.7, 2, place('court').yaw),
  ...solidLine(
    'cottage-screen',
    [0, cottageScreen.long].map((d) => cottage(cottageScreen.u + d, cottageScreen.v)),
    0.1,
    1.8
  ),
]
