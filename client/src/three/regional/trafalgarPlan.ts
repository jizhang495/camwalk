import type { Vec2 } from '../../geo'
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
/** Bench and young tree in the court of Nelson Court, in the frame of its flats. */
export const courtBench = { u: 19.2, v: -6.6, turn: 0.5, w: 2.1, d: 0.5 }
export const courtTree: Vec2 = [17.9, -3.9]
/** Boarded screen from the back of 2a Trafalgar Road towards the court: its start and length. */
export const cottageScreen = { u: 6.9425, v: 7.15, long: 1.6 }

const spring = onMap('spring'),
  parade = onMap('parade'),
  springfield = onMap('springfield'),
  court = onMap('court'),
  cottage = onMap('cottage')
export const trafalgarSolids: Solid[] = [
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
