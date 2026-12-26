import {
  board,
  both,
  buff,
  course,
  crestOf,
  dark,
  lamp,
  mews,
  oriel,
  pane,
  portHole,
  portRoom,
  rainpipe,
  range,
  ridges,
  roofs,
  roofTile,
  type Hole,
  type P2,
} from '../regional/honeyMews'
import { levels, orielDeep, ports } from '../regional/honeyMewsPlan'
import type { BuildingDetail } from './types'

// Honey Hill Mews, the range above the cobbled lane: a long front with boxed oriels over the
// terrace garden, and a double gable with car ports and a dark glazed door to the mews.
// Agents' photographs, looked at only: rightmove.co.uk/properties/159609680 (reduced
//   16 January 2026), mews side; School House from the air (August 2025), terrace front
// https://www.geograph.org.uk/photo/4949668 (14 May 2016), window, oriel and wisteria. The
//   joinery was brown then. It is grey on the photographs of 2025 and 2026.
// Openings of the terrace front were measured across the view from the air, to about 0.5 m.
// The small sides to both courts were not seen, so their openings are estimates.
//
// The frame runs along the terrace front, with z towards the lane.
const eaves = 6.75,
  tilt = 0.52,
  back = 0.35,
  step = 8.4
const p: P2[] = [
  [20.87, 0],
  [20.39, -12.92],
  [7.58, -13.5],
  [7.45, -7.64],
  [0.04, -7.88],
  [-0.11, -1.88],
  [0, 0],
]
const rear = (x: number): P2 => [x, -7.88 + x * 0.0115],
  low: [number, number] = [eaves, tilt],
  mid: P2 = [14, -13.21]
const all = [
  range([[-0.03, -back], [step, -back], rear(step), p[4]], [[eaves + back * tilt, tilt], 'open', low, 'open']),
  range([[step, 0], p[0], rear(20.6), rear(step)], [low, 'open', low, 'open']),
  range([mid, p[2], [7.38, -3.88], [14, -3.88]], ['gable', [eaves, 0.62], 'open', [7.5, 0.39]]),
  range([p[1], mid, [14, -3.88], [20.55, -3.88]], ['gable', [7.5, 0.39], 'open', [eaves, 0.62]]),
]
const pair = (x: number, w: number, tall = 1.32): Hole[] => [
  { x, y: 2.85 - tall, w, h: tall },
  { x, y: 6.1 - tall, w, h: tall },
]
const glass: P2[] = [
  [0.62, 2.85],
  [3.72, 6.12],
]

const model: BuildingDetail = {
  id: 'w192246622',
  name: 'Honey Hill Mews, range above the lane',
  partOf: 'w146351814',
  view: [-306.4, -794, -313.4, -793.1, 3.4],
  wall: buff,
  roof: roofTile,
  eaves,
  mass(k, site) {
    mews(k, site, 6, levels.back, (s) => {
      // Terrace front. The first part stands a little behind the rest.
      const a: P2 = [0, -back],
        b: P2 = [step, -back],
        first = pair(2.2, 1.35, 1.52)
      s.wall({ a, b, top: crestOf(all, a, b), holes: first }, (w, grade) => {
        first.forEach((o, i) => pane(k, o, { net: i + 1 }))
        oriel(k, 6.3, 2.3, 0.34, eaves + 0.14, glass, { lights: 3, out: orielDeep })
        rainpipe(k, 0.2, eaves, grade(0.2) - 0.05)
        lamp(k, 0.75, 2.2)
        course(k, 0.02, 5.1, 3)
        course(k, 7.5, w - 0.02, 3)
      })
      s.wall({ a: b, b: [step, 0], top: eaves + 0.05 })
      const c: P2 = [step, 0],
        windows = [...pair(14.75 - step, 0.98), ...pair(16.2 - step, 0.98)]
      s.wall({ a: c, b: p[0], top: crestOf(all, c, p[0]), holes: windows }, (w, grade) => {
        windows.forEach((o, i) => pane(k, o, { net: (i * 3) % 4 }))
        oriel(k, 11.1 - step, 2.3, 0.34, eaves - 0.04, glass, { lights: 3, out: orielDeep, net: 2 })
        oriel(k, 19.1 - step, 2.2, 0.34, eaves - 0.04, glass, { lights: 3, out: orielDeep })
        rainpipe(k, 0.24, eaves - 0.1, grade(0.24) - 0.05)
        course(k, 0.02, 11.1 - step - 1.16, 3)
        course(k, 11.1 - step + 1.16, 19.1 - step - 1.12, 3)
        course(k, 19.1 - step + 1.12, w, 3)
      })
      s.wall({ a: p[5], b: [0, -back], top: crestOf(all, [0.02, -1.88], [0.02, -back]) })
      // Double gable to the mews
      const own = ports.filter(({ id }) => id === site.id),
        road = s.ground(14, -13.6),
        door = { x: 5.5, y: s.foot, w: 1.8, h: road + 2.2 - s.foot, deep: 0.1 },
        tall: Hole[] = [2.15, 5.55, 9.45].map((x) => ({ x, y: 3.72, w: 1.35, h: 2.16 }))
      s.wall({ a: p[1], b: p[2], top: crestOf(all, p[1], p[2]), holes: [door, ...tall, ...own.map((o) => portHole(o, road, s.foot))] }, (w, grade) => {
        tall.forEach((o, i) => pane(k, o, { rail: 0.46, net: i + 1 }))
        for (const o of own) portRoom(k, { ...o, ceiling: o.ceiling + road - grade((o.from + o.to) / 2) }, s.foot, (x) => grade(x))
        sharedDoor(k, door.x, grade(door.x) + 0.03, road + 2.2)
        lamp(k, 6.72, road + 2.02)
        k.box(6.75, road + 1.72, 0.012, 0.36, 0.11, 0.024, '#17191b')
        k.box(6.72, road + 1.2, 0.02, 0.1, 0.26, 0.04, '#aeb1b3')
        rainpipe(k, 6.42, eaves - 0.2, road + 2.75, 0)
        course(k, door.x - 0.95, door.x + 0.95, road + 2.2)
      })
      s.wall({ a: p[2], b: p[3], top: crestOf(all, p[2], p[3]) }, (_, grade) => {
        rainpipe(k, 0.35, eaves - 0.1, grade(0.35) - 0.05)
        lamp(k, 2.6, 2.35)
      })
      // Courts beside the double gable: estimates
      const inner = [...pair(2, 1.1), ...pair(5.6, 1.1).slice(1)],
        way = { x: 5.6, y: s.foot, w: 1, h: 2.2 + s.ground(1.9, -8) - s.foot, deep: 0.12 }
      s.wall({ a: p[3], b: p[4], top: crestOf(all, p[3], p[4]), holes: [...inner, way] }, (_, grade) => {
        inner.forEach((o, i) => pane(k, o, { net: i }))
        plainDoor(k, way.x, grade(way.x) + 0.03, way.y + way.h)
      })
      const e: P2 = [20.6, -7.57],
        end = pair(2.6, 1.2)
      s.wall({ a: e, b: p[1], top: crestOf(all, e, p[1]), holes: end }, (_, grade) => {
        end.forEach((o, i) => pane(k, o, { net: i * 2 }))
        rainpipe(k, 5, eaves - 0.1, grade(5) - 0.05)
      })
      roofs(k, all)
      ridges(k, all, [
        [[0, -3.93], [20.75, -3.85]],
        [[10.78, -13.3], [10.78, -4]],
        [[17.2, -13.1], [17.2, -4]],
      ])
      // Verge at the free corner beside the taller block
      k.rod(-0.05, eaves + 0.02, 0.02, -0.12, eaves + 1.9 * tilt, -1.9, 0.05, dark, 6)
    })
    return true
  },
}

type Pen = Parameters<NonNullable<BuildingDetail['mass']>>[0]
/** Frosted side light beside a leaf with four upright strips of glass. */
function sharedDoor(k: Pen, x: number, y: number, top: number) {
  const z = -0.06,
    h = top - y,
    v = (y + top) / 2
  k.box(x, v, z - 0.03, 1.8, h, 0.02, 'glass:#5a666a')
  for (const t of [-0.86, 0.02, 0.86]) k.box(x + t, v, z, 0.08, h, 0.08, dark)
  for (const t of [y + 0.05, top - 0.04]) k.box(x, t, z, 1.8, 0.09, 0.08, dark)
  k.box(x + 0.44, y + 0.16, z, 0.8, 0.14, 0.07, board)
  for (let i = 0; i <= 4; i++) k.box(x + 0.09 + i * 0.176, v, z + 0.002, i % 4 ? 0.075 : 0.09, h - 0.12, 0.07, dark)
  k.box(x + 0.13, y + 1.05, z + 0.08, 0.05, 0.3, 0.05, 'metal:#b5b8ba')
  k.box(x, y - 0.1, -0.02, 1.86, 0.2, 0.24, dark)
}
export function plainDoor(k: Pen, x: number, y: number, top: number) {
  const h = top - y
  for (const t of both) k.box(x + t * 0.465, y + h / 2, -0.07, 0.07, h, 0.08, dark)
  k.box(x, top - 0.035, -0.07, 0.86, 0.07, 0.08, dark)
  k.box(x, y + h / 2 - 0.03, -0.09, 0.86, h - 0.06, 0.05, board)
  k.box(x, y + h * 0.66, -0.062, 0.3, h * 0.42, 0.012, 'glass:#5a666a')
  k.box(x + 0.32, y + 1, -0.05, 0.03, 0.14, 0.05, 'metal:#b5b8ba')
}
export default model
