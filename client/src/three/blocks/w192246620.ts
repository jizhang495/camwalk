import {
  buff,
  course,
  crestOf,
  lamp,
  mews,
  oriel,
  pane,
  rainpipe,
  range,
  ridges,
  roofs,
  roofTile,
  type Hole,
  type P2,
} from '../regional/honeyMews'
import { levels, orielDeep } from '../regional/honeyMewsPlan'
import type { BuildingDetail } from './types'
import { plainDoor } from './w192246622'

// Honey Hill Mews, the block at the south-east end, with a hipped wing towards Honey Hill.
// Agents' photographs, looked at only: School House from the air (August 2025), terrace
//   front, corner and hip; rightmove.co.uk/properties/159609680 (reduced 16 January
//   2026), end wall to the mews from afar
// No photograph shows the sides to Honey Hill and to the court squarely. Their windows,
// oriels and the door are estimates in the pattern of the other blocks.
//
// The frame continues the terrace front of w192246622, with z towards the lane.
const eaves = 6.75,
  tilt = 0.54,
  back = 0.35,
  step = 1.2
const p: P2[] = [
  [10.71, 0],
  [10.5, 5.14],
  [17.96, 5.19],
  [18, -13.7],
  [10.59, -14.03],
  [10.54, -7.43],
  [-0.14, -7.57],
  [0, 0],
]
const low: [number, number] = [eaves, tilt]
const all = [
  range([p[7], [step, 0], [step, -7.55], p[6]], [low, 'open', low, 'open']),
  range([[step, -back], [14.2, -back], [14.2, -7.4], [step, -7.55]], [[eaves + back * tilt, tilt], 'open', low, 'open']),
  range([p[1], p[2], p[3], p[4]], [low, low, low, low]),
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
  id: 'w192246620',
  name: 'Honey Hill Mews, south-east block',
  partOf: 'w146351814',
  view: [-288.4, -768.2, -299.8, -770.8, 3.4],
  wall: buff,
  roof: roofTile,
  eaves,
  mass(k, site) {
    mews(k, site, 7, levels.back, (s) => {
      s.wall({ a: p[7], b: [step, 0], top: crestOf(all, p[7], [step - 0.02, 0]) })
      s.wall({ a: [step, 0], b: [step, -back], top: eaves + 0.05 })
      const a: P2 = [step, -back],
        b: P2 = [10.72, -back],
        near = [...pair(6.2 - step, 0.98), ...pair(7.9 - step, 0.98)]
      s.wall({ a, b, top: crestOf(all, a, b), holes: near }, (w, grade) => {
        near.forEach((o, i) => pane(k, o, { net: i }))
        oriel(k, 2.95 - step, 2.2, 0.34, eaves + 0.14, glass, { lights: 3, out: orielDeep })
        rainpipe(k, w - 0.2, eaves, grade(w - 0.2) - 0.05)
        course(k, 2.95 - step + 1.12, w, 3)
      })
      // Wing towards the lane
      const side = pair(3.9, 1.1)
      s.wall({ a: b, b: p[1], top: crestOf(all, b, p[1]), holes: side }, () => side.forEach((o, i) => pane(k, o, { net: i + 1 })))
      const lane = pair(5.4, 1.2)
      s.wall({ a: p[1], b: p[2], top: crestOf(all, p[1], p[2]), holes: lane }, (w, grade) => {
        lane.forEach((o, i) => pane(k, o, { net: 2 - i }))
        oriel(k, 1.95, 2.2, 0.34, eaves - 0.04, glass, { lights: 3, out: orielDeep, net: 3 })
        course(k, 3.1, w, 3)
        rainpipe(k, w - 0.2, eaves - 0.1, grade(w - 0.2) - 0.05)
      })
      // Side to Honey Hill. The ground falls to the south, so the plinth grows.
      const hill = [1.6, 7.3, 8.8, 11.6, 17.3].flatMap((x) => pair(x, x === 7.3 || x === 8.8 ? 0.98 : 1.2))
      s.wall({ a: p[2], b: p[3], top: crestOf(all, p[2], p[3]), holes: hill }, (w, grade) => {
        hill.forEach((o, i) => pane(k, o, { net: (i * 3) % 4 }))
        for (const x of [4.6, 14.5]) oriel(k, x, 2.2, 0.34, eaves - 0.04, glass, { lights: 3, out: orielDeep, net: x > 9 ? 1 : 2 })
        for (const [l, r] of [
          [0.02, 3.48],
          [5.72, 13.38],
          [15.62, w - 0.02],
        ])
          course(k, l, r, 3)
        for (const x of [6.15, 12.9]) rainpipe(k, x, eaves - 0.1, grade(x) - 0.05)
      })
      const end = [...pair(2.1, 1.2), ...pair(5.4, 1.2)]
      s.wall({ a: p[3], b: p[4], top: crestOf(all, p[3], p[4]), holes: end }, () => end.forEach((o, i) => pane(k, o, { net: i % 3 })))
      const north = pair(3.1, 1.2)
      s.wall({ a: p[4], b: p[5], top: crestOf(all, p[4], p[5]), holes: north }, (_, grade) => {
        north.forEach((o, i) => pane(k, o, { net: i }))
        rainpipe(k, 1.1, eaves - 0.1, grade(1.1) - 0.05)
      })
      const g = s.ground(7.6, -7.8),
        door = { x: 2.9, y: s.foot, w: 1, h: g + 2.2 - s.foot, deep: 0.12 },
        court = [...pair(0.95, 1), ...pair(2.9, 0.8).slice(1), ...pair(5.1, 1.2), ...pair(8.6, 1.2)]
      s.wall({ a: p[5], b: p[6], top: crestOf(all, p[5], p[6]), holes: [door, ...court] }, (_, grade) => {
        court.forEach((o, i) => pane(k, o, { net: i % 4, lights: o.w < 0.9 ? 1 : 2 }))
        plainDoor(k, door.x, grade(door.x) + 0.03, g + 2.2)
        lamp(k, 3.75, g + 2)
        rainpipe(k, 6.6, eaves - 0.1, grade(6.6) - 0.05)
      })
      roofs(k, all)
      ridges(k, all, [
        [[0, -3.8], [14.2, -3.85]],
        [[14.25, 1.4], [14.3, -10.1]],
        [[14.25, 1.4], p[1]],
        [[14.25, 1.4], p[2]],
        [[14.3, -10.1], p[3]],
        [[14.3, -10.1], p[4]],
      ])
    })
    return true
  },
}
export default model
