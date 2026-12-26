import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  backWall,
  banhamsBrick,
  banhamsLook,
  banhamsSlate,
  bronze,
  brickWall,
  coping,
  dormer,
  endWalls,
  frontAt,
  gable,
  garden,
  parapet,
  porch,
  rearAt,
  slates,
  terraceRail,
} from '../regional/banhamsClose'
import { slab } from '../regional/boathouseParts'
import { creeper, slope, type Point } from '../regional/defrevilleParts'
import { coat } from '../regional/homeFinish'
import { stand, type Grade } from '../regional/kimberleyBoats'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The last row of river houses at Banhams Close: a pair of dark brick, and a lower
// house of pale brick which stands forward beside it. The river front follows a
// photograph of 23 June 2023 (https://www.geograph.org.uk/photo/7521342), when a
// scaffold hid the left house: its windows are taken from the houses next to it.
// Size, ridges and dormers come from the height survey of December 2019. The side
// towards Banhams Close has not been photographed and is an estimate.
const east = 10.4,
  party = 5.2
/** The front steps out in the middle of the right house, and its low room stands before it. */
const [fa, fb] = [-0.6, -1],
  step = 6.9,
  room: Vec2 = [7.3, 10],
  out = fb - 1.1
const [ta, tb] = [6.2, 6.35]
/** The pale house: its sides, front and back wall, eaves and ridge. */
const pale = { l: 12.2, r: 17.8, front: -3.4, back: 6.6, top: 6.5, ridge: 7.65 }
const paleLook = { ...banhamsLook, brick: coat('brick:#8a785c') }

function river(k: Kit, foot: number) {
  brickWall(k, [0, fa], [step, fa], ta, foot, [
    { x: 0.85, w: 0.95, low: 1.75, top: 2.2, lights: 1, fill: '#e9e8e3' },
    { x: 2.7, w: 1.7, low: 1.75, top: 2.9 },
    { x: 2.9, w: 1.85, low: 3.95, top: 5.6 },
    { x: 6, w: 1, low: 1.75, top: 2.2, lights: 1 },
  ])
  brickWall(k, [step, fa], [step, fb], tb, foot)
  brickWall(k, [step, fb], [east, fb], tb, foot, [{ x: 8.95 - step, w: 1.75, low: 3.95, top: 5.6 }])
  const top = 3.85
  brickWall(k, [room[0], fb], [room[0], out], top, foot)
  brickWall(k, [room[0], out], [room[1], out], top, foot, [{ x: 1.3, w: 1.55, low: 1.7, top: 2.85 }])
  brickWall(k, [room[1], out], [room[1], fb], top, foot)
  slab(k, [room[0] + 0.02, room[1] - 0.02], [out + 0.02, fb], top - 0.03, 0.1, '#5a5650')
  k.box((room[0] + room[1]) / 2, top, -out - 0.12, room[1] - room[0] + 0.02, 0.1, 0.27, '#46382f')
  for (const u of [room[0] + 0.12, room[1] - 0.12])
    k.box(u, top, -(out + fb) / 2, 0.27, 0.1, fb - out, '#46382f')
  parapet(k, [0, fa], [step, fa], ta)
  parapet(k, [step, fb], [east, fb], tb)
  k.at(0, 0, -fa, 0, () => downpipe(k, step - 0.12, ta - 0.4, foot + 0.4))
  // Roses on the low wall between the houses.
  brickWall(k, [east, fb], [pale.l, fb], 1, foot)
  k.box((east + pale.l) / 2, 1, -fb - 0.02, pale.l - east, 0.08, 0.3, '#46382f')
  k.at(0, 0, -fb, 0, () =>
    creeper(
      k,
      [
        [10.7, 0.5],
        [11.9, 1.1],
      ],
      0.9,
      70,
      ['#eee6da', '#84a05c', '#93b069', '#e8d8cf'],
      0.36,
      0.08
    )
  )
}
function roofs(k: Kit) {
  slates(k, 0, east)
  for (const [a, b, front, top] of [
    [0.2, party - 0.1, fa, ta],
    [party + 0.1, step, fa, ta],
    [step, east - 0.2, fb, tb],
  ]) {
    slab(k, [a, b], [front + 0.2, 0.1], 6.17, 0.12, '#77736c')
    terraceRail(k, [a, top, front + 0.12], [b, top, front + 0.12])
  }
  coping(k, 0.12, gable(fa, ta))
  coping(k, party, gable(fa, ta))
  coping(k, east - 0.12, gable(fb, tb))
  for (const [a, b, x, w] of [
    [0.8, 3.2, 2, 1.5],
    [6.5, 9.7, 8.7, 1.5],
  ])
    dormer(k, {
      u: [a, b],
      front: 0.6,
      back: frontAt(8.5),
      foot: 6.1,
      top: 8.5,
      windows: [{ x, w, low: 6.4, top: 8.25, fill: 'glass:#8b969c' }],
    })
  for (const [a, b] of [
    [0.6, 2.7],
    [7.9, 9.9],
  ])
    dormer(k, {
      u: [a, b],
      front: rearAt(6.9),
      back: rearAt(8.4),
      foot: 6.9,
      top: 8.4,
      windows: [{ x: (a + b) / 2, w: b - a - 0.7, low: 7.1, top: 8.15 }],
    })
}
function close(k: Kit, foot: number, grade: Grade) {
  endWalls(k, [0, fa, ta], [east, fb, tb], foot, [{ x: 7.6, w: 0.7, low: 4.2, top: 4.85, lights: 1 }], [])
  backWall(
    k,
    0,
    east,
    foot,
    [
      { x: 1.5, w: 1.5, low: 3.95, top: 5.1 },
      { x: 3.8, w: 1.2, low: 3.95, top: 5.1 },
      { x: 6.6, w: 1.5, low: 3.95, top: 5.1 },
      { x: 9, w: 1.2, low: 3.95, top: 5.1 },
      { x: 6.3, w: 1.6, low: 1.5, top: 2.65 },
    ],
    [0.2, party]
  )
  porch(k, [0.8, 4.6], foot, grade)
  porch(k, [east + 0.05, 14.4], foot, grade, pale.back, paleLook)
}
/** The pale house, square with a hipped roof behind its parapet, and the low link beside it. */
function forward(k: Kit, foot: number) {
  const { l, r, front, back, top, ridge } = pale
  const wall = (a: Vec2, b: Vec2, ...rest: [windows?: Parameters<typeof brickWall>[5], more?: () => void]) =>
    brickWall(k, a, b, top, foot, rest[0], rest[1], paleLook)
  wall(
    [l, front],
    [r, front],
    [
      { x: 1.4, w: 1.1, low: 4.45, top: 5.7 },
      { x: 3.85, w: 1.9, low: 4.55, top: 5.75 },
      { x: 3.8, w: 1.9, low: 1.0, top: 2.95 },
    ]
  )
  wall(
    [r, front],
    [r, back],
    [
      { x: 8.2, w: 0.8, low: 4.7, top: 5.35, lights: 1 },
      { x: 3.4, w: 1.7, low: 2.2, top: 2.85 },
    ],
    () => downpipe(k, 1.3, top - 0.2, foot + 0.4)
  )
  wall(
    [r, back],
    [l, back],
    [
      { x: 1.6, w: 1.4, low: 3.95, top: 5.1 },
      { x: 4, w: 1.2, low: 3.95, top: 5.1 },
    ]
  )
  wall([l, back], [l, front], [{ x: 8.4, w: 0.9, low: 4.5, top: 5.5 }])
  parapet(k, [l, front], [r, front], top)
  // Slates fall to all four sides.
  const P = (u: number, y: number, v: number): Point => [u, y, -v]
  const [a, b, c, d] = [l - 0.12, r + 0.12, front + 0.24, back + 0.12]
  const low = top - 0.06,
    [m, n] = [front + 3, back - 2.7],
    u = (l + r) / 2
  slope(k, [P(a, low, c), P(b, low, c), P(u, ridge, m)], banhamsSlate)
  slope(k, [P(b, low, c), P(b, low, d), P(u, ridge, n), P(u, ridge, m)], banhamsSlate)
  slope(k, [P(b, low, d), P(a, low, d), P(u, ridge, n)], banhamsSlate)
  slope(k, [P(a, low, d), P(a, low, c), P(u, ridge, m), P(u, ridge, n)], banhamsSlate)
  for (const [p, q] of [
    [P(a, low, c), P(u, ridge, m)],
    [P(b, low, c), P(u, ridge, m)],
    [P(a, low, d), P(u, ridge, n)],
    [P(b, low, d), P(u, ridge, n)],
    [P(u, ridge, m), P(u, ridge, n)],
  ])
    k.rod(...p, ...q, 0.06, '#4b5056', 6)
  for (const x of [a, b]) k.box(x, low - 0.04, -(c + d) / 2, 0.12, 0.13, d - c, bronze)
  k.box(u, low - 0.04, -d, b - a, 0.13, 0.12, bronze)
  // Link with a flat roof.
  brickWall(k, [east, 2], [l, 2], 3.6, foot, [{ x: 0.9, w: 1.1, low: 1.2, top: 3.1, lights: 1 }])
  slab(k, [east, l], [1.9, back], 3.72, 0.2, '#dcdbd4')
}

const model: BuildingDetail = {
  id: 'w166374894',
  name: 'Pale house and pair by the river, Banhams Close',
  view: [787.2, -907, 787.6, -914.6, 3.4],
  wall: banhamsBrick.tint,
  roof: 'slate:#54585c',
  eaves: 6,
  mass(k, site) {
    stand(k, site, 'banhamsEnd', (grade, slip) => {
      const foot = Math.min(-0.3, grade(0, -1.6), grade(9, -2.6), grade(15, -3.9), grade(-1, 5)) - 0.3
      river(k, foot)
      roofs(k)
      close(k, foot, grade)
      forward(k, foot)
      if (k.scope === 'district') garden(k, 'banhamsEnd', slip)
    })
    return true
  },
}
export default model
