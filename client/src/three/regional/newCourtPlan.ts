import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidQuad, solidShrub, type Solid } from './solidSpans'

// The plan of New Court at St John’s College, for its painters and for the
// people who walk through its cloister. Nothing here draws. U runs east along
// the south front and V runs south, out onto the lawn of the Backs.
export const origin: Vec2 = [-175.7, -508.8]
export const yaw = -Math.PI / 12
const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)]
export const toMap = ([u, v]: Vec2): Vec2 => [origin[0] + u * cos + v * sin, origin[1] - u * sin + v * cos]
export const toPlan = ([x, z]: Vec2): Vec2 => [
  (x - origin[0]) * cos - (z - origin[1]) * sin,
  (x - origin[0]) * sin + (z - origin[1]) * cos,
]
/** Map height of zero on the measured heights of both buildings. */
export const datum = 2.15

/** The walk runs from the west pavilion to the east one, with the gatehouse across it. */
export const cloister = {
  west: -36.05,
  east: 34.95,
  /** Outer faces of the south wall and of the piers beside the court, and their thickness. */
  south: 2,
  north: -2.8,
  thick: 0.6,
  bays: 7,
  /** Clear half width of the court arches and of the windows in the south wall. */
  arch: 1.5,
  window: 0.92,
}
export const gatehouse = {
  west: -4.7,
  east: 4.6,
  middle: -0.05,
  south: 3.62,
  north: -4.2,
  /** Clear half widths of the arch to the Backs, to the court and across the walk. */
  front: 1.97,
  back: 1.75,
  side: 1.62,
  /** Thickness of the walls, and how far the mouldings widen both arches at their outer face. */
  thick: 0.6,
  deep: 0.62,
  splay: 0.58,
  slope: 0.42,
}
/** The gates fold back against the side walls: distance from the wall, their depth and thickness. */
export const gates = { gap: 0.34, depth: 1.92, thick: 0.09 }

/** The square block in the middle of the ranges, with the way through it from the gate to the garden. */
export const tower = {
  axis: -0.2,
  west: -10.1,
  east: 9.67,
  south: -19.42,
  north: -38.2,
  /** Where the way comes out, and its clear half width. */
  walk: -0.2,
  half: 0.93,
}

const eighth = Math.PI / 4
/** Buttresses across the corners of the ranges: place and turn. */
export const corners: Record<'west' | 'front' | 'east', [u: number, v: number, turn: number][]> = {
  west: [
    [-50.15, 4.4, -eighth],
    [-36.05, 4.4, eighth],
    [-36.05, -21.25, 3 * eighth],
  ],
  /** Along the west front: the pavilion and the block at its north end. */
  front: [
    [-50.15, -21.25, -3 * eighth],
    [-51.3, -49.1, -3 * eighth],
    [-51.3, -40.4, -eighth],
  ],
  east: [
    [34.95, 4.5, -eighth],
    [49.2, 4.5, eighth],
    [34.95, -21.25, -3 * eighth],
  ],
}
export const corner = { wide: 0.62, out: 0.95 }
/** Bay in the middle of the west front, with a buttress at each end. V is the middle of it. */
export const westBay = { face: -50.15, v: -8.4, half: 3.1, forward: 0.45, wide: 0.6, out: 0.7 }
/** Buttresses along the wing to the north of it, from its end at V. */
export const wing = { u: -48.45, v: -40.4, at: [4.4, 7.9, 11.4, 15.0], wide: 0.55, out: 0.7 }
/** Bay with the door of the tower, and the foot of the buttresses in front of it and at its sides. */
export const doorBay = { half: 3.7, forward: 0.45, at: 3.22, wide: 0.62, out: 0.95, side: 0.56, back: -0.18 }
/** Square foot of the turrets towards the garden: spacing from the axis and half its sides. */
export const turrets = { span: 9.8, v: tower.north + 0.55, a: 1.76, b: 1.72 }

/** Floor of the walk above the datum. It falls a little from the gate to both ends. */
export const paved = (u: number) =>
  0.21 - 0.12 * Math.max(0, Math.min(1, -(u - gatehouse.west) / 31)) - 0.02 * Math.max(0, (u - 4.6) / 30)

/** The middle of each pier, from the gatehouse to the pavilion. Both ends are half piers. */
export function piers(side: -1 | 1): number[] {
  const [from, to] = side < 0 ? [cloister.west, gatehouse.west] : [gatehouse.east, cloister.east]
  return Array.from({ length: cloister.bays + 1 }, (_, i) => from + ((to - from) * i) / cloister.bays)
}

const rect = (w: number, e: number, n: number, s: number): Vec2[] =>
  [
    [w, n],
    [w, s],
    [e, s],
    [e, n],
  ].map((p) => toMap(p as Vec2))

/** Everything in the cloister and the gatehouse that stands on the ground. */
const solid: Vec2[][] = []
for (const side of [-1, 1] as const) {
  const [from, to] = side < 0 ? [cloister.west, gatehouse.west] : [gatehouse.east, cloister.east]
  solid.push(rect(from, to, cloister.south - cloister.thick, cloister.south + 0.5))
  const middles = piers(side),
    bay = middles[1] - middles[0]
  middles.forEach((u, i) => {
    const l = i ? u - bay / 2 + cloister.arch : u,
      r = i < cloister.bays ? u + bay / 2 - cloister.arch : u
    solid.push(rect(l, r, cloister.north - 0.55, cloister.north + cloister.thick))
  })
  const g = gatehouse,
    out = side < 0 ? g.west - 0.2 : g.east + 0.2,
    wall = side < 0 ? g.west + g.thick : g.east - g.thick,
    leaf = wall - side * (gates.gap + gates.thick / 2),
    aside = (u: number) => g.middle + side * u
  const walk = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
  const s = g.south - g.deep,
    n = g.north + g.thick
  // Both corners follow the splays of the arches and leave the hall open up to its walls.
  const corners: Vec2[][] = [
    [
      [out, g.south + 0.9],
      [aside(g.front + g.splay), g.south + 0.9],
      [aside(g.front + g.splay), g.south],
      [aside(g.front), s],
      [leaf, s],
      [leaf, s - 0.05 - gates.depth],
      [wall, s - 0.05 - gates.depth],
      [wall, walk + g.side],
      [out, walk + g.side],
    ],
    [
      [out, walk - g.side],
      [wall, walk - g.side],
      [wall, n],
      [aside(g.back), n],
      [aside(g.back + g.slope), g.north + 0.14],
      [aside(3.74), g.north],
      [aside(3.74), g.north - 0.8],
      [out, g.north - 0.8],
    ],
  ]
  for (const ring of corners) solid.push(ring.map(toMap))
}
const middle = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
/** The ways through the walls: along the walk, through the gate and on through the tower. */
const line = (...points: Vec2[]) => points.map(toMap)
const along = line([cloister.west + 0.7, middle], [gatehouse.middle, middle], [cloister.east - 0.7, middle]),
  gateWay = line([gatehouse.middle, 7.4], [gatehouse.middle, middle], [gatehouse.middle, -9]),
  towerWay = line([tower.walk, tower.south + 1.9], [tower.walk, tower.north - 1.6])

/** What is left of an outline on one side of a line that runs north and south. */
function beside(outline: Vec2[], u: number, side: -1 | 1): Vec2[] {
  const out = (p: Vec2) => (p[0] - u) * side
  return outline.flatMap((a, i) => {
    const b = outline[(i + 1) % outline.length],
      [d, e] = [out(a), out(b)],
      t = d / (d - e)
    const cut: Vec2[] = d > 0 !== e > 0 ? [[u, a[1] + t * (b[1] - a[1])]] : []
    return d > 0 ? [a, ...cut] : cut
  })
}
const ranges = (region.buildings.find((b) => b.id === 'w158913912')?.points ?? []).map(toPlan)
/**
 * Garden side of the link east of the tower, with the corner of the river end. Between these
 * points newCourtRanges.ts draws straight walls where the map has a step, so the outline of
 * the walkers takes the drawn corners.
 */
export const eastLink: Vec2[] = [
  [36, -44.1],
  [37, -38.6],
  [37, -37.45],
  [11.51, -37.45],
]
if (ranges.length) ranges.splice(35, 5, ...eastLink)

/** Walkers can pass through both buildings. Each entry lists the parts of its outline that stay solid. */
export const newCourtOpen: Record<string, OpenFloor> = {
  w158913917: { solid, ceilings: [], walks: [along, gateWay] },
  w158913912: {
    solid: ([-1, 1] as const).map((s) => beside(ranges, tower.walk + s * tower.half, s).map(toMap)),
    ceilings: [],
    walks: [towerWay],
  },
}

/** Treads in front of the gate, from the gravel up to the hall. */
export const steps = { half: 2.25, foot: 6.35, tread: 0.62, count: 3, top: gatehouse.south + 0.55 }
const lawn = -0.17

/** Paving of the walk and the gate hall, with the flight up to it from the Backs. */
export const cloisterFloors: Floor[] = [
  // Anticlockwise from above, with the open court side as the edge c–d.
  ...(
    [
      [cloister.west + 0.05, gatehouse.west],
      [gatehouse.west, gatehouse.east],
      [gatehouse.east, cloister.east - 0.05],
    ] as Vec2[]
  ).map(([w, e], i): Floor => {
    const hall = i === 1,
      s = hall ? steps.top : cloister.south - cloister.thick,
      n = hall ? gatehouse.north - 0.35 : cloister.north - 0.1
    return { way: 'w158913917-floor', corners: plate(w, e, s, n, (u) => paved(u)), rails: 0 }
  }),
  {
    way: 'w158913917-steps',
    corners: plate(
      gatehouse.middle - steps.half,
      gatehouse.middle + steps.half,
      steps.foot,
      steps.top,
      (_, v) => (v > steps.top + 0.01 ? lawn : paved(0))
    ),
    rails: 0,
  },
]
function plate(
  w: number,
  e: number,
  s: number,
  n: number,
  height: (u: number, v: number) => number
): Floor['corners'] {
  return [
    [w, s],
    [e, s],
    [e, n],
    [w, n],
  ].map(([u, v]) => {
    const [x, z] = toMap([u, v])
    return [x, datum + height(u, v), z]
  }) as Floor['corners']
}

/**
 * What closes the ways through both buildings from above, as ceilings for the camera, in map
 * metres. Each stands a little below the crown of the vault that is drawn there.
 */
export const newCourtCeilings = (
  [
    [[tower.walk - tower.half, tower.walk + tower.half], [tower.north, tower.south + 0.45], 2.75, 17],
    [[gatehouse.west, gatehouse.east], [gatehouse.north, gatehouse.south], 6.5, 12],
    [[cloister.west, gatehouse.west], [cloister.north, cloister.south], 4.8, 6.6],
    [[gatehouse.east, cloister.east], [cloister.north, cloister.south], 4.8, 6.6],
  ] as [Vec2, Vec2, number, number][]
).map(([[w, e], [n, s], low, high]) => ({
  roof: [[w, s] as Vec2, [e, s] as Vec2, [e, n] as Vec2, [w, n] as Vec2].map(toMap),
  low: datum + low,
  high: datum + high,
}))

// ---- Planting in front of the cloister and of both pavilions
export const noise = (i: number) => {
  const f = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return f - Math.floor(f)
}
/** Flower borders below the cloister: both ends, and the depths at the wall and at the path. */
export const borders = {
  runs: [
    [cloister.west + 0.3, gatehouse.west - 1.1],
    [gatehouse.east + 1.1, cloister.east - 0.3],
  ] as Vec2[],
  back: cloister.south + 0.62,
  front: 6.75,
  /** Front of the tall plants in the back row. */
  tall: 4.9,
}
const westRow = [-50.9, -49.2, -47.3, -45.6, -43.8, -42.1, -40.4, -38.7, -37.2],
  eastRow = [35.3, 37.1, 39, 40.8, 42.6, 44.3]
/** Middle of the shrubs before each pavilion: along the front, out from it, width and height. */
export const shrubs: [x: number, z: number, w: number, h: number][] = [
  // Low and clipped by the path before the west pavilion, and round its corner.
  ...westRow.map((x, i): [number, number, number, number] => [
    x,
    5.45 + 0.2 * noise(i),
    2.7 + 0.5 * noise(i + 5),
    1 + 0.3 * noise(i + 9),
  ]),
  [-51.2, 3.6, 1.9, 1],
  [-51.2, 1.9, 1.7, 0.85],
  // Taller laurels stand from the cloister to the oriel of the east pavilion.
  ...eastRow.map((x, i): [number, number, number, number] => [
    x,
    5.75 + 0.3 * noise(i + 20),
    3.3 + 0.5 * noise(i + 25),
    2.1 + 0.6 * noise(i + 29),
  ]),
  [46.4, 5.6, 2.4, 1.3],
]

/** What stands outside both outlines: buttresses, the bays between them, turrets and planting. */
function solidsOutside(): Solid[] {
  const at = (u: number, v: number, turn: number) => frameAt(toMap([u, v]), yaw + turn)
  /** A piece that stands `out` in front of a wall. */
  const foot = (id: string, frame: ReturnType<typeof frameAt>, x: number, w: number, out: number, from = 0) =>
    solidBox('new-court-' + id, frame, x, from + out / 2, w, out, 3)
  const front = at(westBay.face, westBay.v, -Math.PI / 2),
    side = at(wing.u, wing.v, -Math.PI / 2),
    door = at(tower.axis, tower.south, 0),
    both = [-1, 1]
  return [
    ...Object.entries(corners).flatMap(([name, list]) =>
      list.map((c, i) => foot(`corner-${name}-${i}`, at(...c), 0, corner.wide, corner.out))
    ),
    foot('west-bay', front, 0, 2 * westBay.half, westBay.forward),
    ...both.map((s) =>
      foot(`west-bay${s}`, front, s * westBay.half, westBay.wide, westBay.out, westBay.forward)
    ),
    ...wing.at.map((x, i) => foot('wing-' + i, side, x, wing.wide, wing.out)),
    ...both.flatMap((s) => {
      const { half, forward, at: x, wide, out, side: deep, back } = doorBay
      const inner = tower.walk - tower.axis + s * tower.half
      return [
        foot('door' + s, door, (inner + s * half) / 2, Math.abs(s * half - inner), forward),
        foot('door-buttress' + s, door, s * x, wide, out, forward),
        solidBox(`new-court-door-side${s}`, door, s * (half + out / 4), forward + back, out / 2, deep, 3),
      ]
    }),
    ...both.map((s) => {
      const { span, v, a, b } = turrets,
        u = tower.axis + s * span
      return solidQuad('new-court-turret' + s, rect(u - a, u + a, v - b, v + b) as [Vec2, Vec2, Vec2, Vec2], 3)
    }),
    ...borders.runs.map(([l, r], i) =>
      solidQuad(
        'new-court-border-' + i,
        rect(l, r, borders.back, borders.tall) as [Vec2, Vec2, Vec2, Vec2],
        1.2
      )
    ),
    ...shrubs.flatMap(([x, z, w, h], i) => solidShrub('new-court-shrub-' + i, toMap([x, z]), w, h)),
  ]
}
export const newCourtSolids = solidsOutside()
