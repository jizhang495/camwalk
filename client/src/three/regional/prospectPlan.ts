import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frontFrame } from './parkerPlan'
import { solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for the three public houses at the end of
// Prospect Row, the row between them and the south end of City Road. Distances run from the left
// end of a mapped front as seen from the street, then out from it. Eaves, ridges and the
// distances of the real fronts from the mapped ones follow the 2022 height survey. This file
// holds no drawing code, because the planner loads it first.
export const elmId = 'w145160320',
  cricketId = 'w171421239',
  shopId = 'w171230694',
  rowId = 'w171230695',
  pressId = 'w171285867'
const corners = new Map<string, Vec2[]>()
export function points(id: string) {
  let p = corners.get(id)
  if (!p) corners.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
const onMap = (id: string, edge: number, line: Vec2[]): Vec2[] => {
  const at = frontFrame(points(id), edge)
  return line.map(([u, v]) => at(u, v))
}

/** The Elm Tree along Elm Street, from the corner of Eden Street. */
export const elm = {
  edge: 1,
  deep: 6.09,
  /** The corner room, the gable with the great arch, the link and the wing beyond it. */
  main: -0.9,
  gable: [3.25, 10.35, -0.72] as [number, number, number],
  link: -1.15,
  splay: [11.75, 12.35] as Vec2,
  wing: -0.1,
  end: 17.86,
}
const elmWalls: Vec2[] = [
  [0, elm.main],
  [elm.gable[0], elm.main],
  [elm.gable[0], elm.gable[2]],
  [elm.gable[1], elm.gable[2]],
  [elm.gable[1], elm.link],
  [elm.splay[0], elm.link],
  [elm.splay[1], elm.wing],
  [elm.end, elm.wing],
  [elm.end - 0.02, -elm.deep],
  [0, -elm.deep],
]
/** Tall iron vent of the sewer before the link, and the post of the sign by the south corner. */
export const elmPipe: Vec2 = [11.3, -0.42]
export const elmSign: Vec2 = [-0.3, -6.5]
export const elmPost: Vec2 = [-0.32, -0.62]

/** The Cricketers along Prospect Row, from its east end: the bar, the house and the low wings behind. */
export const cricket = { edge: 5, bar: 3.5, house: 13.7, splay: 1.2, high: 3.4 }
export const cricketSign: Vec2 = [6.95, 0.42]
/** Wall of the yard beside the bar, on the map, with its gate as distances along it. */
export const yardWall: Vec2[] = [
  [828.75, -108.12],
  [832, -105.5],
  [837, -101.6],
]
export const yardGate: Vec2 = [5.2, 6.35]
/** Barrels with plants and the tables along the side of the public house. */
export const cricketTubs: Vec2[] = [
  [6.62, -8.9],
  [6.62, -13.1],
]

/** 1 Prospect Row: the front stands back like the houses beside it, with the door across the corner. */
/** Recess of the shop door between both windows. */
export const shopDoor = { l: 3.35, r: 5.35, deep: 0.95 }
export const shop = { edge: 0, front: -1.6, right: 8.55, side: -3.1 }
const shopWalls = (): Vec2[] => [
  [0, shop.front],
  [shopDoor.l, shop.front],
  [shopDoor.l, shop.front - shopDoor.deep],
  [shopDoor.r, shop.front - shopDoor.deep],
  [shopDoor.r, shop.front],
  [shop.right, shop.front],
  [8.55, -9.4],
  [8.81, -9.93],
  [-1.97, -8.87],
  [-1.49, shop.side],
]

/** 1 to 6 Prospect Row from the corner shop: how far the wall stands behind the railings. */
/** `short` is the depth of No. 3 and of No. 5, and `wing` the west side of the wing behind No. 6. */
export const row = { edge: 19, back: 1.6, deep: 7.75, rail: 1.5, short: [6.85, 5.05], wing: 41.86 }
/** The houses from the west: 1, 1a, 2, 3, 4, 5 and 6. */
export const rowLines = [0, 6.2, 16.5, 22.8, 31, 37, 41.3, 45.5]
/** Middle of the raised doors and the height of their steps above the pavement. */
export const rowSteps = [4.95, 10.95, 17.75, 24.1].map((at) => ({ at, half: 0.6, top: 1.2 }))

/**
 * Railings close the strip before 1 to 4. The door of No. 4 and the paving before 5 and 6 stand
 * open as far as the low wall of a bin store.
 */
export const rowGate: Vec2 = [31.45, 32.75]
export const rowOpen = 37.05
export const binWall: Vec2[] = [
  [42.75, -0.1],
  [45.38, -0.1],
  [45.38, -1.5],
]
const rowFront: Vec2[] = [
  [0, 0],
  [rowGate[0], 0],
  [rowGate[0], -row.back],
  [rowGate[1], -row.back],
  [rowGate[1], 0],
  [rowOpen, 0],
  [rowOpen, -row.back],
  [45.52, -row.back],
]

/** 25b and 25c City Road: the walls stand behind low planters, with paving at the doors. */
export const cityB = 'w172019941',
  cityC = 'w172019953',
  cityBack = 0.7
const cityRings: [string, Vec2[]][] = [
  [
    cityB,
    [
      [0, 0],
      [2.38, 0],
      [2.38, -cityBack],
      [3.78, -cityBack],
      [4.84, -12.41],
      [1.12, -12.41],
    ],
  ],
  [
    cityC,
    [
      [0.1, -cityBack],
      [1.57, -cityBack],
      [1.57, 0],
      [3.67, 0],
      [6.16, -17],
      [2.1, -17.48],
    ],
  ],
]

/** The Free Press: the bar stands before the wall of the house and has its door across the corner. */
export const press = { edge: 5, w: 9.76, wall: -0.95, bar: 6.4, corner: [1.3, -1.2] as Vec2, side: -1.75, deep: 8.3 }
const pressWalls: Vec2[] = [
  [press.corner[0], 0],
  [press.bar, 0],
  [press.bar, press.wall],
  [press.w, press.wall],
  [9.77, -12.51],
  [5.59, -12.54],
  [5.65, -17.23],
  [0.08, -17.2],
  [-0.1, press.side],
  [-0.1, press.corner[1]],
]
/** Fences of its garden beside the pavement, in the frame of its front. */
export const pressFence = {
  boards: [
    [9.76, -5.1],
    [12.7, -5.1],
    [12.7, -1.2],
  ] as Vec2[],
  pales: [
    [12.7, -1.2],
    [21.4, -1.2],
  ] as Vec2[],
}
export const pressTables: [Vec2, number][] = [
  [[11.2, -1.1], Math.PI / 2],
  [[11.2, -3.6], Math.PI / 2],
]

export const prospectRings: [string, Vec2[]][] = [
  [elmId, onMap(elmId, elm.edge, elmWalls)],
  [
    cricketId,
    (() => {
      const p = points(cricketId),
        [u, v] = [6.35 - cricket.splay, -cricket.splay],
        at = frontFrame(p, cricket.edge)
      return [...p.slice(0, 6), at(u, 0), at(6.33, v), p[7]]
    })(),
  ],
  [shopId, onMap(shopId, shop.edge, shopWalls())],
  [pressId, onMap(pressId, press.edge, pressWalls)],
  [rowId, [...onMap(rowId, row.edge, rowFront), ...points(rowId).slice(1, 19)]],
  ...cityRings.map(([id, line]): [string, Vec2[]] => [id, onMap(id, 0, line)]),
]

const frame = (id: string, edge: number): Frame => frontFrame(points(id), edge)
export const elmFrame = frame(elmId, elm.edge),
  cricketFrame = frame(cricketId, cricket.edge),
  shopFrame = frame(shopId, shop.edge),
  rowFrame = frame(rowId, row.edge),
  pressFrame = frame(pressId, press.edge)
const along = ([a, ...rest]: Vec2[], s: number): Vec2 => {
  for (const b of rest) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (s <= d || b === rest.at(-1)) return [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
    s -= d
    a = b
  }
  return a
}
/** Both parts of the yard wall and its gate between them. */
export const yardParts: [Vec2[], Vec2[], Vec2[]] = [
  [yardWall[0], yardWall[1], along(yardWall, yardGate[0])],
  [along(yardWall, yardGate[0]), along(yardWall, yardGate[1])],
  [along(yardWall, yardGate[1]), yardWall[2]],
]
const place = (at: Frame, line: Vec2[]) => line.map(([u, v]) => at(u, v))
export const prospectSolids: Solid[] = [
  solidPost('elm-pipe', elmFrame(...elmPipe), 0.3, 7),
  solidPost('elm-sign', elmFrame(...elmSign), 0.16, 3),
  solidPost('elm-post', elmFrame(...elmPost), 0.18, 1.1),
  solidPost('cricket-sign', cricketFrame(...cricketSign), 0.24, 3.3),
  ...cricketTubs.map((p, i) => solidPost('cricket-tub-' + i, cricketFrame(...p), 0.56, 1)),
  ...yardParts.flatMap((line, i) => solidLine('cricket-yard-' + i, line, 0.24, i === 1 ? 2.1 : 2.45)),
  ...solidLine('row-bins', place(rowFrame, binWall), 0.24, 0.92),
  ...solidLine('row-bin', place(rowFrame, [[43.3, -0.88], [44.65, -0.88]]), 0.66, 1.05),
  ...solidLine('press-boards', place(pressFrame, pressFence.boards), 0.1, 1.9),
  ...solidLine('press-pales', place(pressFrame, pressFence.pales), 0.1, 1.2),
  ...pressTables.flatMap(([[u, v]], i) =>
    solidLine('press-table-' + i, [pressFrame(u, v - 0.85), pressFrame(u, v + 0.85)], 1.3, 0.76)
  ),
].map((s) => ({ ...s, id: 'prospect-' + s.id }))
