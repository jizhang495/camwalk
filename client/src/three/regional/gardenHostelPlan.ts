import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Walls and hedges around Garden Hostel of King's College, off West Road. The
// painter in blocks/w26194150.ts and the route planner both read these lines.
// The hedges are seen in the architects' undated photograph of the finished
// building. Lines and heights come from the Environment Agency 1 m survey.
// https://find-an-architect.architecture.com/owers-warwick-architects/cambridge/kings-college-garden-hostel

/** Clipped hedges on the east and south sides of the car park. */
export const hedges: Vec2[][] = [
  [
    [-543.7, -19.4],
    [-544.2, -4],
    [-545, 17.7],
  ],
  [
    [-578, 18.8],
    [-545.4, 19.6],
    [-538.6, 20.6],
  ],
]
export const hedgeSize = { h: 2.65, d: 1.15 }

/** Garden walls north of the car park, w133762464 on the map. The brick is an estimate. */
export const gardenWalls: { line: Vec2[]; h: number }[] = [
  {
    line: [
      [-579.4, -6.9],
      [-571.9, -7.2],
      [-570.1, -8.6],
      [-569.3, -11],
      [-570.6, -48.7],
    ],
    h: 1.9,
  },
  {
    line: [
      [-541.3, -48.7],
      [-542.6, -30],
      [-543.5, -20.2],
    ],
    h: 2.8,
  },
]

/** Low wall of the south terrace, with steps at both ends of the long piece. */
export const terraceWalls: Vec2[][] = [
  [
    [-566.2, 41.15],
    [-539.4, 40.35],
  ],
  [
    [-536.4, 41.1],
    [-529.4, 40.95],
  ],
]
export const terraceSteps: Vec2[] = [
  [-567.7, 41.2],
  [-537.9, 40.55],
]
export const terraceHeight = 0.72

/** The timber front bends out and round to the north pier here, up to 0.7 m outside the outline. */
export const noseKnots: Vec2[] = [
  [-521.6, -6.6],
  [-520.95, -8],
  [-520.4, -9.2],
  [-520.2, -10.1],
  [-520.45, -10.95],
  [-521.05, -11.55],
  [-521.75, -11.8],
]
/** Points of a Catmull-Rom curve through the knots. */
function smooth(knots: Vec2[], steps: number): Vec2[] {
  const out: Vec2[] = []
  for (let i = 0; i < knots.length - 1; i++) {
    const [a, b, c, d] = [knots[i - 1] ?? knots[i], knots[i], knots[i + 1], knots[i + 2] ?? knots[i + 1]]
    for (let j = 0; j < steps; j++) {
      const t = j / steps
      out.push(
        [0, 1].map(
          (n) =>
            0.5 *
            (2 * b[n] +
              (c[n] - a[n]) * t +
              (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t +
              (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)
        ) as Vec2
      )
    }
  }
  return [...out, knots[knots.length - 1]]
}
/** The timber front round its nose, from one corner of the outline to the other. */
export const noseLine = (from: Vec2, to: Vec2) => smooth([from, ...noseKnots, to], 4)

/** Bedroom doors on the west side. Each stands back in the wall, at these distances from the north corner. */
export const westBays = Array.from({ length: 6 }, (_, i) => 1.8 + i * 4.55)
export const bedroomDoor = { w: 1.76, depth: 0.8 }
/** Set-back wall between the stair tower and the later bays, from x to x, with its face at z. */
export const northLink = { from: -536.6, to: -539.2, z: 26.6 }
/** Slot of glass blocks between the new and the old brickwork, and how far it stands back. */
export const glassSlot = { from: -553.35, to: -555.2, depth: 0.4 }
/** Ground floor of the timber front, in metres from its south end: a deep place beside the brick pier and a store. */
export const timberFront = {
  start: 5.75,
  porch: { from: 1.5, to: 2.95, depth: 1.35 },
  store: { from: 5, depth: 0.75 },
  column: { x: 7.2, back: 0.12, r: 0.07 },
}
/** Stair drums of glass blocks: middle, radius and the two compass angles, measured from +Z towards +X. */
export const drums = {
  south: { at: [-523.72, 7.55] as Vec2, r: 1.78, from: -0.32, to: Math.PI - 0.05 },
  north: { at: [-528.9, -16.5] as Vec2, r: 1.6, from: 0.42, to: Math.PI - 0.42 },
}
export const drumFoot = 0.06
/** Glass lobby beside the north drum, and the return at the north-east corner. */
export const lobby = { x: -528.25, tip: -19.25 }

/** Shrubs before the south wall and along the garden side: place and size. */
export const southShrubs: [x: number, size: number][] = [
  [-564.6, 1.15],
  [-560.6, 1.35],
  [-557.4, 1.05],
  [-552.8, 1.3],
  [-549.6, 1.15],
  [-544.3, 1.45],
  [-542.2, 1.25],
  [-539.2, 1],
]
export const southShrub = ([x, size]: (typeof southShrubs)[number]): Vec2 => [x, 35.5 + size * 0.25]
export const gardenShrubs: [x: number, z: number, size: number, tint: string][] = [
  [-517.6, -13.4, 2.3, '#4f6c39'],
  [-516.6, -16.2, 1.9, '#58753f'],
  [-519, 6.2, 1, '#7f9a5a'],
  [-518.4, 3.1, 0.75, '#6f8452'],
  [-518.2, 0.2, 0.7, '#7c9450'],
  [-517.8, -3, 0.75, '#5d7f45'],
  [-516.6, -7.4, 0.6, '#7c9450'],
]

export const hostelId = 'w26194150'
const p = region.buildings.find((b) => b.id === hostelId)?.points ?? []
/** Place on the wall from p to q, by the metres along it and back from its face. */
const onWall = (p: Vec2, q: Vec2) => {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [u, v] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  return { w, at: (x: number, back = 0): Vec2 => [p[0] + u * x + v * back, p[1] + v * x - u * back] }
}
/** Corners of a place that stands back from the wall. */
const niche = (at: (x: number, back?: number) => Vec2, from: number, to: number, depth: number): Vec2[] => [
  at(from),
  at(from, depth),
  at(to, depth),
  at(to),
]
const round = ({ at: [x, z], r, from, to }: (typeof drums)['south']): Vec2[] =>
  Array.from({ length: 13 }, (_, i) => {
    const t = from + ((to - from) * i) / 12
    return [x + (r + drumFoot) * Math.sin(t), z + (r + drumFoot) * Math.cos(t)]
  })
/** Walls of the ground floor as drawn. The map leaves out the places where they stand back, and the drums. */
function drawnWalls() {
  // The frame of a recessed window stands 8 cm before its glass.
  const frame = 0.08
  const west = onWall(p[17], p[18]),
    north = onWall(p[18], p[19]),
    across = (x: number) => north.at(((p[18][0] - x) / (p[18][0] - p[19][0])) * north.w),
    front = (z: number): Vec2 => [
      p[10][0] + ((z - p[10][1]) / (p[11][1] - p[10][1])) * (p[11][0] - p[10][0]),
      z,
    ],
    east = onWall(front(timberFront.start), p[11]),
    { porch, store } = timberFront
  const slot = across(glassSlot.from)
  const ring: Vec2[] = [
    ...p.slice(0, 9),
    ...round(drums.south),
    front(timberFront.start),
    ...niche(east.at, porch.from, porch.to, porch.depth),
    ...niche(east.at, store.from, east.w, store.depth - 0.02),
    ...noseLine(p[11], p[13]).slice(1),
    p[14],
    p[15],
    [lobby.x, p[15][1]],
    ...round(drums.north),
    [lobby.x, lobby.tip],
    [p[16][0], lobby.tip],
    p[16],
    p[17],
    ...westBays.flatMap((x) => niche(west.at, x, x + bedroomDoor.w, bedroomDoor.depth - frame)),
    p[18],
    across(northLink.from),
    [northLink.from, northLink.z],
    [northLink.to, northLink.z],
    across(northLink.to),
    slot,
    [slot[0] - 0.02, slot[1] + glassSlot.depth],
    [glassSlot.to, p[19][1] + glassSlot.depth],
    ...p.slice(20),
  ]
  return { ring, column: east.at(timberFront.column.x, timberFront.column.back) }
}
const drawn = p.length === 23 ? drawnWalls() : undefined
export const hostelRing = drawn?.ring ?? p

export const gardenHostelEdges: Solid[] = [
  ...(drawn ? [solidPost('garden-hostel-column', drawn.column, 2 * timberFront.column.r, 2.6)] : []),
  ...hedges.flatMap((line, i) => solidLine('garden-hostel-hedge-' + i, line, hedgeSize.d, hedgeSize.h)),
  ...gardenWalls.flatMap(({ line, h }, i) => solidLine('garden-hostel-wall-' + i, line, 0.3, h)),
  ...terraceWalls.flatMap((line, i) => solidLine('garden-hostel-terrace-' + i, line, 0.34, terraceHeight)),
  ...[
    ...southShrubs.map((s): [Vec2, number] => [southShrub(s), s[1]]),
    ...gardenShrubs.map(([x, z, size]): [Vec2, number] => [[x, z], size]),
  ].flatMap(([at, size], i) => solidShrub('garden-hostel-shrub-' + i, at, 1.2 * size, 0.95 * size)),
]
