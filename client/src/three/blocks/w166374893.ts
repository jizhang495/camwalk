import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  backWall,
  brickWall,
  banhamsBrick,
  coping,
  dormer,
  endWalls,
  frontAt,
  gable,
  parapet,
  porch,
  rearAt,
  section,
  slates,
  terraceRail,
  type Sliding,
} from '../regional/banhamsClose'
import { slab } from '../regional/boathouseParts'
import { creeper } from '../regional/defrevilleParts'
import { banhamsHedges, banhamsRoses } from '../regional/kimberleyBoatsPlan'
import { stand, type Grade } from '../regional/kimberleyBoats'
import { hedge } from '../regional/newnhamPlanting'
import type { BuildingDetail } from './types'

// The pair of river houses at the end of Banhams Close, beside the boathouse of
// Fitzwilliam College. The river front follows photographs of 15 March 2014
// (https://www.geograph.org.uk/photo/3964395), 28 October 2018
// (https://www.geograph.org.uk/photo/6450219), 7 July 2019
// (https://www.geograph.org.uk/photo/6217452) and 23 June 2023
// (https://www.geograph.org.uk/photo/7521342). Ridge, eaves and the dormers at the
// back come from the height survey of December 2019. The side towards Banhams
// Close has not been photographed: its windows, doors and porches are estimates.
const [west, party, east] = [-0.7, 8.5, 13.9]
/** Fronts of the set-back part, the two wide bays and the house beside the boathouse. */
const [fa, fb, fc] = [-0.6, -1.2, -0.6]
const step = 1.45
const { mid, ridge } = section
const [ta, tb, tc] = [6.2, 6.45, 6.3]
const leaves = ['#a9c480', '#93b06f', '#b8cb8c']

function river(k: Kit, foot: number) {
  // Left house: a set-back part, then two wide bays with the creeper between them.
  brickWall(k, [west, fa], [step, fa], ta, foot, [
    { x: 1.3, w: 1.55, low: 1.7, top: 2.18, lights: 1, fill: '#e9e8e3' },
  ])
  brickWall(k, [step, fa], [step, fb], tb, foot)
  const x = (u: number) => u - step
  const bays: Sliding[] = [
    { x: x(3.1), w: 2.2, low: 1.75, top: 2.9 },
    { x: x(6.9), w: 2.2, low: 1.75, top: 2.9 },
    { x: x(3.1), w: 2.2, low: 3.95, top: 5.6, rail: 4.52, fill: 'glass:#56646d' },
    { x: x(6.9), w: 2.2, low: 4.0, top: 5.75, fill: 'glass:#5c7384' },
  ]
  brickWall(k, [step, fb], [party, fb], tb, foot, bays, () => {
    k.box(2.2, 6.0, 0.02, 0.12, 0.12, 0.04, '#2f2724')
    // Creeper between the bays up to the dormer, over a few thick stems.
    for (const [a, b, c, d] of [
      [3.55, foot + 0.3, 3.75, 6.2],
      [3.85, foot + 0.3, 3.6, 6.4],
    ])
      k.rod(a, b, 0.05, c, d, 0.06, 0.035, '#5b4a3b', 5)
    k.box(3.72, 3.4, 0.05, 1.35, 6.0, 0.12, 'foliage:#6d8f48')
    creeper(
      k,
      [
        [3.7, 0.6],
        [3.55, 3.2],
        [3.75, 6.3],
      ],
      1.8,
      420,
      ['#a8c27a', '#93b069', '#b5c98b', '#84a05c'],
      0.55,
      0.1
    )
    creeper(
      k,
      [
        [4.2, 3.5],
        [4.75, 3.65],
      ],
      0.8,
      40,
      ['#a8c27a', '#93b069'],
      0.4,
      0.08
    )
    creeper(
      k,
      [
        [4.1, 6.0],
        [5.0, 6.1],
      ],
      0.7,
      50,
      ['#a8c27a', '#b5c98b'],
      0.4,
      0.08
    )
  })
  k.at(step, 0, -0.05, 0, () => {
    k.box(3.75, 7.3, 0.05, 1.4, 2.0, 0.2, 'foliage:#6d8f48')
    creeper(
      k,
      [
        [3.75, 6.4],
        [3.7, 8.05],
      ],
      1.6,
      130,
      ['#a8c27a', '#93b069', '#b5c98b'],
      0.46,
      0.14
    )
  })
  brickWall(k, [party, fb], [party, fc], tb, foot)
  // Right house, with a low room built out in front.
  brickWall(k, [party, fc], [east, fc], tc, foot, [
    { x: 11.98 - party, w: 2.5, low: 4.0, top: 5.55, rail: 4.5 },
    { x: 9.25 - party, w: 1.05, low: 1.72, top: 2.14, lights: 1 },
  ])
  const [a, b, out] = [9.9, 13.35, fc - 1.2]
  brickWall(k, [a, fc], [a, out], 3.85, foot)
  brickWall(k, [a, out], [b, out], 3.85, foot, [{ x: 12.1 - a, w: 2.05, low: 1.75, top: 2.87 }])
  brickWall(k, [b, out], [b, fc], 3.85, foot)
  slab(k, [a + 0.02, b - 0.02], [out + 0.02, fc], 3.82, 0.1, '#5a5650')
  k.box((a + b) / 2, 3.85, -out - 0.12, b - a + 0.02, 0.1, 0.27, '#46382f')
  for (const u of [a + 0.12, b - 0.12]) k.box(u, 3.85, -(out + fc) / 2, 0.27, 0.1, 1.2, '#46382f')
  parapet(k, [west, fa], [step, fa], ta)
  parapet(k, [step, fb], [party, fb], tb)
  parapet(k, [party, fc], [east, fc], tc)
}

function roofs(k: Kit) {
  slates(k, west, east)
  // Terrace behind the parapet of the left house.
  slab(k, [west + 0.2, party - 0.1], [-1.0, 0.1], 6.17, 0.12, '#77736c')
  terraceRail(k, [west + 0.15, ta, fa + 0.12], [step, ta, fa + 0.12])
  terraceRail(k, [step + 0.05, tb, fb + 0.12], [party - 0.1, tb, fb + 0.12])
  coping(k, west + 0.12, gable(fa, ta))
  coping(k, party, gable(fc, tb))
  coping(k, east - 0.12, gable(fc, tc))
  dormer(k, {
    u: [1.2, 7.7],
    front: 0.08,
    back: frontAt(8.5),
    foot: 6.1,
    top: 8.5,
    windows: [
      { x: 2.1, w: 1.05, low: 6.25, top: 8.3, lights: 1, fill: '#d9d8d2' },
      { x: 3.2, w: 1.15, low: 6.25, top: 8.3, lights: 1, fill: 'glass:#6f7d86' },
      { x: 6.6, w: 1.5, low: 6.25, top: 8.3, lights: 1, fill: 'glass:#8593a0' },
    ],
  })
  dormer(k, {
    u: [10.2, 13.45],
    front: frontAt(6.98),
    back: frontAt(8.45),
    foot: 6.98,
    top: 8.45,
    windows: [{ x: 11.85, w: 2.35, low: 7.14, top: 8.22 }],
  })
  for (const [a, b] of [
    [2.4, 6.4],
    [11.4, 13.4],
  ])
    dormer(k, {
      u: [a, b],
      front: rearAt(6.9),
      back: rearAt(8.4),
      foot: 6.9,
      top: 8.4,
      windows: [{ x: (a + b) / 2, w: b - a - 0.9, low: 7.1, top: 8.15, lights: b - a > 3 ? 3 : 2 }],
    })
  // Flues beside the gable between the houses.
  for (const u of [9.0, 9.32, 9.64]) {
    k.cyl(u, ridge - 0.45, -mid + 0.55, 0.075, 0.075, 0.9, '#a8a49a', 8)
    k.cyl(u, ridge + 0.02, -mid + 0.55, 0.11, 0.11, 0.06, '#8d8a82', 8)
  }
  k.cyl(8.1, ridge + 0.3, -mid - 0.2, 0.09, 0.11, 0.7, '#9a5a43', 8)
}

function close(k: Kit, foot: number, grade: Grade) {
  endWalls(
    k,
    [west, fa, ta],
    [east, fc, tc],
    foot,
    [{ x: section.back - 2.1, w: 1.35, low: 4.3, top: 5.45 }],
    [{ x: 4.35 - fc, w: 0.62, low: 7.3, top: 7.95, lights: 1, fill: 'glass:#b9c6cc' }]
  )
  backWall(
    k,
    west,
    east,
    foot,
    [
      { x: 12.4, w: 1.5, low: 3.95, top: 5.1 },
      { x: 9.9, w: 1.2, low: 3.95, top: 5.1 },
      { x: 6.6, w: 1.8, low: 3.95, top: 5.1 },
      { x: 3.4, w: 1.8, low: 3.95, top: 5.1 },
      { x: 0.6, w: 1.0, low: 3.95, top: 5.1, lights: 1 },
      { x: 6.9, w: 1.6, low: 1.5, top: 2.65 },
    ],
    [8.3, 0]
  )
  porch(k, [1, 5.2], foot, grade)
  porch(k, [9.4, 13.4], foot, grade)
}

function garden(k: Kit) {
  const shrub = (u: number, v: number, wide: number, high: number, tint: string, seed: number) =>
    rigid(k, k.ground(u, -v), () => leafyShrub(k, [u, 0, -v], wide, high, foliage(tint), { seed }))
  terrain(k, () => {
    banhamsHedges.forEach(({ l, r: end, high, kind }) => {
      if (kind === 'clipped')
        return hedge(k, [l[0], -l[1]], [end[0], -end[1]], high, 0.7, leaves, 'grass:#7d9a58')
      // Loose shrubs with some red leaves screen the corner.
      for (let i = 0; i < 4; i++) {
        const t = i / 3
        const [u, v] = [l[0] + (end[0] - l[0]) * t, l[1] + (end[1] - l[1]) * t + (i % 2) * 0.35]
        shrub(
          u,
          v,
          1.75 - 0.2 * (i % 3),
          high * [0.72, 1, 0.8, 0.94][i],
          ['#54663a', '#6a4c38', '#4c6035', '#5d5a38'][i],
          i
        )
      }
    })
    banhamsRoses.forEach(([u, v], i) => shrub(u, v, 1.1, 0.95, i % 2 ? '#4c6b35' : '#5a7540', i))
  })
}

const model: BuildingDetail = {
  id: 'w166374893',
  name: 'River houses, Banhams Close',
  view: [807.22, -880.53, 810.34, -890.45, 4.2],
  wall: banhamsBrick.tint,
  roof: 'slate:#54585c',
  eaves: 6,
  mass(k, site) {
    stand(k, site, 'banhams', (grade, slip) => {
      const foot = Math.min(-0.3, grade(0, -1.6), grade(12, -2.2), grade(-1, 5), grade(6, 12.8)) - 0.3
      river(k, foot)
      roofs(k)
      close(k, foot, grade)
      if (k.scope === 'district') k.at(0, -slip, 0, 0, () => garden(k))
    })
    return true
  },
}
export default model
