import type { Kit } from '../kit'
import {
  backWall,
  banhamsBrick,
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
  section,
  slates,
  terraceRail,
} from '../regional/banhamsClose'
import { boatDoor, slab } from '../regional/boathouseParts'
import { creeper } from '../regional/defrevilleParts'
import { stand, type Grade } from '../regional/kimberleyBoats'
import type { BuildingDetail } from './types'

// The middle row of river houses at Banhams Close: three houses under one roof.
// The river front follows a photograph of 23 June 2023
// (https://www.geograph.org.uk/photo/7521342). Length, ridge and the dormers on
// both sides come from the height survey of December 2019. The side towards
// Banhams Close has not been photographed: its windows, doors and porches are
// estimates.
const east = 14.7
/** Each house stands a little closer to the river than the one on its left. */
const [fa, fb, fc] = [-0.6, -1, -1.3]
const [ta, tb, tc] = [6.2, 6.3, 6.4]
/** Recess in the ground floor under the first house. */
const [ra, rb] = [3.9, 5.85],
  lintel = 3.3
/** Left end of the third house, and its low room in front. */
const step = 9.3,
  room = 12.1,
  out = fc - 0.6
const parties = [5.1, 9.7]
const curtain = 'glass:#a9a698',
  vine = ['#a8c27a', '#93b069', '#b5c98b', '#84a05c'],
  rose = ['#e9d9c8', '#93b069', '#d9b8a4', '#84a05c', '#efe4d6', '#7a9656']

function river(k: Kit, foot: number) {
  brickWall(k, [0, fa], [ra, fa], ta, foot, [
    { x: 0.95, w: 0.95, low: 1.75, top: 2.2, lights: 1, fill: '#e9e8e3' },
    { x: 2.6, w: 1.6, low: 1.75, top: 2.9 },
    { x: 2.92, w: 1.85, low: 3.95, top: 5.6, rail: 4.4, fill: 'glass:#6b6048' },
  ])
  brickWall(k, [ra, fa], [rb, fa], ta, lintel)
  const deep = fa + 1
  brickWall(k, [ra, fa], [ra, deep], lintel, foot)
  brickWall(k, [ra, deep], [rb, deep], lintel, foot, [{ x: 1.1, w: 1.2, low: 1.3, top: 2.3 }])
  brickWall(k, [rb, deep], [rb, fa], lintel, foot)
  slab(k, [ra, rb], [fa, deep], lintel + 0.05, 0.05, '#4a4038')
  brickWall(k, [rb, fa], [rb, fb], tb, foot)
  brickWall(k, [rb, fb], [step, fb], tb, foot, [
    { x: 7.25 - rb, w: 1.8, low: 1.75, top: 2.9 },
    { x: 7.28 - rb, w: 1.75, low: 3.95, top: 5.6, fill: 'glass:#4a4c48' },
    { x: 8.85 - rb, w: 0.34, low: 1.4, top: 3.1, lights: 1 },
  ])
  brickWall(k, [step, fb], [step, fc], tc, foot)
  brickWall(k, [step, fc], [east, fc], tc, foot, [
    { x: 10.75 - step, w: 2.2, low: 3.95, top: 5.75, fill: curtain },
    { x: 13.3 - step, w: 1.6, low: 1.75, top: 2.25 },
  ])
  const top = 3.65
  brickWall(k, [step, fc], [step, out], top, foot)
  brickWall(k, [step, out], [room, out], top, foot, [{ x: 10.5 - step, w: 2, low: 1.75, top: 2.87 }])
  brickWall(k, [room, out], [room, fc], top, foot)
  slab(k, [step, room - 0.01], [out + 0.01, fc], top - 0.03, 0.1, '#5a5650')
  k.box((step + room) / 2, top, -out - 0.12, room - step + 0.02, 0.1, 0.27, '#46382f')
  parapet(k, [0, fa], [rb, fa], ta)
  parapet(k, [rb, fb], [step, fb], tb)
  parapet(k, [step, fc], [east, fc], tc)
  climbers(k, foot)
}
/** Roses over the recess, and a vine from the ground to the roof beside the big window. */
function climbers(k: Kit, foot: number) {
  k.at(0, 0, -fa, 0, () => {
    creeper(
      k,
      [
        [4.3, 1],
        [4.7, 3],
        [5.1, 3.9],
      ],
      1.5,
      230,
      rose,
      0.42,
      0.1
    )
    k.rod(4.2, foot + 0.3, 0.05, 4.6, 3.6, 0.06, 0.03, '#5b4a3b', 5)
  })
  k.at(0, 0, -fb, 0, () =>
    creeper(
      k,
      [
        [5.95, 3.3],
        [8.5, 3.45],
        [9.0, 5.4],
      ],
      0.6,
      90,
      rose,
      0.36,
      0.08
    )
  )
  k.at(0, 0, -fc, 0, () => {
    for (const [a, b] of [
      [12.45, 12.6],
      [12.75, 12.5],
    ])
      k.rod(a, foot + 0.3, 0.05, b, 6.2, 0.06, 0.035, '#5b4a3b', 5)
    creeper(
      k,
      [
        [12.5, 0.8],
        [12.6, 4],
        [12.4, 7.4],
      ],
      1.3,
      300,
      vine,
      0.46,
      0.1
    )
    creeper(
      k,
      [
        [9.4, 3.8],
        [14.2, 3.75],
      ],
      0.7,
      130,
      vine,
      0.42,
      0.12
    )
  })
}

function roofs(k: Kit) {
  slates(k, 0, east)
  // Terraces behind the parapets.
  for (const [a, b, front, top] of [
    [0.2, parties[0] - 0.1, fa, ta],
    [parties[0] + 0.1, parties[1] - 0.1, fb, tb],
    [parties[1] + 0.1, east - 0.2, fc, tc],
  ]) {
    slab(k, [a, b], [front + 0.2, 0.1], 6.17, 0.12, '#77736c')
    terraceRail(k, [a, top, front + 0.12], [b, top, front + 0.12])
  }
  coping(k, 0.12, gable(fa, ta))
  coping(k, parties[0], gable(fa, ta))
  coping(k, parties[1], gable(fc, tc))
  coping(k, east - 0.12, gable(fc, tc))
  for (const [a, b, x, w, fill] of [
    [2.65, 4.95, 4.05, 1.65, 'glass:#6f7d86'],
    [6.9, 9.55, 8.4, 1.95, 'glass:#b0a98c'],
    [9.95, 13.4, 11.5, 2.6, curtain],
  ] as const)
    dormer(k, {
      u: [a, b],
      front: 0.45,
      back: frontAt(8.5),
      foot: 6.1,
      top: 8.5,
      windows: [{ x, w, low: 6.3, top: 8.25, fill }],
    })
  for (const [a, b] of [
    [2.5, 4.9],
    [7.4, 9.4],
    [9.95, 12.5],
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
  endWalls(
    k,
    [0, fa, ta],
    [east, fc, tc],
    foot,
    [{ x: 7.6, w: 0.7, low: 4.2, top: 4.85, lights: 1 }],
    [{ x: 5.4, w: 0.7, low: 4.1, top: 4.75, lights: 1, fill: 'glass:#b9c6cc' }]
  )
  backWall(
    k,
    0,
    east,
    foot,
    [
      { x: 1.5, w: 1.5, low: 3.95, top: 5.1 },
      { x: 3.7, w: 1.2, low: 3.95, top: 5.1 },
      { x: 6.3, w: 1.5, low: 3.95, top: 5.1 },
      { x: 8.4, w: 1.2, low: 3.95, top: 5.1 },
      { x: 11, w: 1.5, low: 3.95, top: 5.1 },
      { x: 13.2, w: 1.2, low: 3.95, top: 5.1 },
      { x: 7.9, w: 1.6, low: 1.5, top: 2.65 },
      { x: 12.4, w: 1.8, low: 1.5, top: 2.65 },
    ],
    [0.2, 5.1, 9.7]
  )
  porch(k, [0.9, 4.7], foot, grade)
  // The mapped street leaves no room for more porches, so two doors stand under slabs.
  for (const u of [6, 10]) {
    const y = grade(u, 11) + 0.01
    k.at(u, 0, -section.back, Math.PI, () => {
      boatDoor(k, 0, y, y + 2.1, 0.95, '#2f4a3f', { z: 0.02, leaves: 1 })
    })
    slab(k, [u - 0.7, u + 0.7], [section.back, section.back + 0.8], y + 2.45, 0.16, '#dcdbd4')
  }
}

const model: BuildingDetail = {
  id: 'w166374911',
  name: 'Middle row of river houses, Banhams Close',
  view: [796.9, -898.6, 799.5, -904.5, 3.6],
  wall: banhamsBrick.tint,
  roof: 'slate:#54585c',
  eaves: 6,
  mass(k, site) {
    stand(k, site, 'banhamsMiddle', (grade, slip) => {
      const foot = Math.min(-0.3, grade(0, -1.6), grade(12, -2.2), grade(-1, 5), grade(6, 12.8)) - 0.3
      river(k, foot)
      roofs(k)
      close(k, foot, grade)
      if (k.scope === 'district') garden(k, 'banhamsMiddle', slip)
    })
    return true
  },
}
export default model
