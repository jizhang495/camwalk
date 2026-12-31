import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stripedAwning } from '../regional/bridgeLaneParts'
import {
  door,
  eavesBoard,
  flags,
  lights,
  meet,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { cornerRoom } from '../regional/millBarnabasFittings'
import { butcherCase, butcherWindow } from '../regional/millDevonshireDisplays'
import { leaves } from '../regional/tenisonMasonry'
import { length } from '../streetPlan'
import { counter } from './displayJoinery'
import { glass } from './petersfieldBars'
import type { BuildingDetail } from './types'

// No. 36 Grantchester Street. John Sutton's 2018 view shows the gable,
// roller and steel shopfront under the previous operator.
// https://www.geograph.org.uk/photo/5681762
const brick = 'brick:#a5634c:#bfaa92:0.78',
  tile = 'slate:#807366',
  navy = '#242e37',
  steel = 'metal:#babbb5',
  eaves = 3.65,
  peak = 5.18
const bands: Bands = [[6, coat(brick)]]

function shop(k: Kit, s: Site) {
  const [right, turn, , , left] = s.ring
  const w = s.width
  const window = opening(2.1, 3.74, 0.38, 2.58, 0.1)
  const entrance = opening(4.55, 0.94, 0.16, 2.58, 0.15, steel)
  const gable: Vec2[] = [
    [0, eaves],
    [w / 2, peak],
    [w, eaves],
  ]
  wall(k, s, left, right, { tops: gable, bands, ops: [window, entrance] }, () => {
    flags(k, w + 2.24, 1.79)
    lights(k, window, { frame: steel, parts: 2, glass })
    sill(k, window, navy)
    leaves(
      k,
      entrance.x,
      entrance.low,
      entrance.w,
      entrance.top - entrance.low,
      -entrance.deep,
      1,
      steel,
      [
        [0.17, 0.98, true],
        [1.21, 2.29, true],
      ],
      true
    )
    k.box(4.22, 1.26, -0.102, 0.04, 0.31, 0.079, navy)
    k.box(4.55, 0.12, -0.04, 0.97, 0.09, 0.28, '#a29c93')

    verge(k, gable, 0.04, '#704137', 0.23, 0.12)
    verge(k, gable, 0.05, '#594b40', 0.073, 0.16)
    k.box(w / 2, 3.61, 0.027, 0.51, 0.23, 0.055, '#3c342f')
    for (const x of [1.21, 3.94]) k.box(x, 3.42, 0.07, 0.1, 0.23, 0.14, steel)
    k.box(w / 2, 2.85, 0.067, w + 0.025, 0.51, 0.143, navy)
    stripedAwning(k, 0.07, w - 0.19, 3.36, 2.135, 0.899, 'matte:#a4544f')
    k.box(w / 2 - 0.06, 2.434, 2.153, w - 0.18, 0.151, 0.028, navy)
    k.sign(
      w / 2 - 0.06,
      2.434,
      2.172,
      w - 0.46,
      0.141,
      'C L A R K   &   S O N     B U T C H E R S',
      'transparent',
      '#fff4db',
      0,
      {
        font: 'Georgia,serif',
        border: false,
        height: 0.86,
      }
    )
  })
  const side = opening(2.19, 1.36, 1.39, 2.17, 0.119)
  wall(k, s, right, turn, { tops: eaves, bands, ops: [side] }, (w) => {
    flags(k, w, 2.16)
    lights(k, side, { frame: steel, parts: 2, glass })
    sill(k, side, '#603a2f')
    k.box(1.89, 2.85, 0.069, 3.79, 0.51, 0.14, navy)
    k.sign(1.89, 2.85, 0.145, 3.41, 0.38, 'CLARK & SON BUTCHERS', 'transparent', '#fff4db', 0, {
      font: 'Georgia,serif',
      border: false,
    })
    pipe(k, w - 0.55, 0.02, eaves - 0.09)
    k.rod(w - 0.55, eaves - 0.12, 0.07, w - 0.55, eaves - 0.09, 0.24, 0.045, '#252523', 6)
  })
}

function room(k: Kit, w: number) {
  const h = 2.59
  cornerRoom(
    k,
    [
      [0.14, 0.03],
      [w - 0.21, 0.03],
      [w, 0.23],
      [w + 0.62, 5.54],
      [0.68, 5.54],
    ],
    h,
    '#c9bfae',
    '#aaa394'
  )
  // The open sight line from the corner window reaches the tiled prep wall.
  for (let i = 1; i < 10; i++) sheet(k, 0.69, w + 0.59, i * 0.26 - 0.006, i * 0.26 + 0.006, -5.53, '#bab4a8')
  for (let i = 1; i < 13; i++) sheet(k, 0.68 + 0.39 * i, 0.693 + 0.39 * i, 0, h, -5.529, '#bab4a8')
  for (const x of [1.53, 4.14]) {
    k.box(x, h - 0.047, -2.76, 0.155, 0.092, 3.97, steel)
    k.box(x, h - 0.1, -2.76, 0.137, 0.017, 3.91, 'light:#ffefdc')
  }

  k.box(2.1, 0.416, -0.35, 3.62, 0.835, 0.39, navy)
  k.at(2.1, 0, -0.05, 0, () => butcherWindow(k, 3.59))
  k.at(2.41, 0, -3.31, 0, () => butcherCase(k, 2.94))
  k.at(4.54, 0, -3.31, 0, () => counter(k, 1.31, navy, '#b28b5d'))
  k.box(2.99, 0.46, -5.12, 4.1, 0.92, 0.68, '#b39577')
  k.box(2.99, 0.95, -5.12, 4.17, 0.06, 0.73, steel)
  k.box(2.01, 1.031, -5.04, 0.87, 0.102, 0.47, '#c09b6a')
  k.box(3.78, 1.059, -5.06, 0.44, 0.158, 0.42, steel)
  k.cyl(3.78, 1.198, -5.06, 0.293, 0.136, 0.118, steel, 12)
  k.box(3.78, 1.054, -4.847, 0.312, 0.09, 0.015, navy)

  // A paper roll and wrapping station behind the scale.
  k.box(3.73, 1.877, -5.348, 1.025, 0.062, 0.352, steel)
  k.cyl(3.73, 2.028, -5.316, 0.12, 0.12, 0.836, '#efe3ce', 10, 0, 0, Math.PI / 2)
  sheet(k, 3.314, 4.146, 1.602, 2.028, -5.194, '#e9dcc5')
  k.box(1.883, 1.808, -5.47, 1.602, 0.934, 0.081, '#945f42')
  k.box(1.883, 1.808, -5.416, 1.535, 0.876, 0.034, navy)
  k.sign(1.883, 2.049, -5.388, 1.353, 0.217, 'CLARK & SON', 'transparent', '#fff4db', 0, {
    font: 'Georgia,serif',
    border: false,
  })
  for (let i = 0; i < 4; i++) {
    k.box(1.603, 1.845 - i * 0.117, -5.391, 0.767 - i * 0.057, 0.018, 0.01, '#e3dbcc')
    k.box(2.392, 1.845 - i * 0.117, -5.391, 0.214, 0.018, 0.01, '#e3dbcc')
  }
}

// The front pitch ends at the change of alignment on Chedworth Street.
// The rear store follows the narrowing plot at a lower level.
function roofAndStore(k: Kit, s: Site) {
  const [right, turn, rear, party, left] = s.ring
  const joint = meet(left, party, turn, [turn[0] - 1, turn[1]])
  const depth = length(turn, joint)
  wall(k, s, joint, left, { tops: eaves, bands })
  wall(k, s, turn, joint, {
    tops: [
      [0, eaves],
      [depth / 2, peak],
      [depth, eaves],
    ],
    bands,
    base: 2.65,
  })
  const a: Point = [s.width / 2, peak, 0],
    b: Point = [(turn[0] + joint[0]) / 2, peak, turn[1]]
  for (const [p, q] of [
    [left, joint],
    [right, turn],
  ]) {
    const start: Point = [p[0], eaves, p[1]]
    slope(k, s, [start, a, b], coat(tile), eaves)
    slope(k, s, [start, b, [q[0], eaves, q[1]]], coat(tile), eaves)
  }
  ridge(k, a, b, '#705346', 0.066)
  eavesBoard(k, right, turn, eaves, { out: 0.13, drop: 0, trim: '#523c31', gutter: '#2e2823' })

  const h = 2.68
  const store: Bands = [
    [0.24, coat('render:#807969')],
    [3, coat('painted:#ddd5c0')],
  ]
  const backDoor = opening(2.11, 1.02, 0.115, 2.3)
  wall(k, s, turn, rear, { tops: h, bands: store, ops: [backDoor] }, (w) => {
    flags(k, w, 1.99)
    door(k, backDoor, { paint: '#414449' })
    pipe(k, w - 0.34, 0.01, h - 0.04)
  })
  wall(k, s, rear, party, { tops: h, bands: store })
  wall(k, s, party, joint, { tops: h, bands: store })
  slope(
    k,
    s,
    [turn, rear, party, joint].map(([x, z]): Point => [x, h, z]),
    coat('felt:#60584f'),
    h
  )
  eavesBoard(k, turn, rear, h, { out: 0.096, drop: 0, trim: '#534f49' })
}

export default {
  id: 'w174752209',
  name: 'Clark & Son Butchers',
  aliases: ['36 Grantchester Street', 'Newnham butcher'],
  view: [-504.04, 979.37, -493.55, 973.18, 2.55],
  eaves,
  roofRise: peak - eaves,
  wall: brick,
  roof: tile,
  mass(k, building) {
    if (building.points.length !== 5) return false
    onFront(k, building, 4, (s) => {
      shop(k, s)
      roofAndStore(k, s)
      k.at(0, 0.16, 0, 0, () => room(k, s.width))
    })
    return true
  },
} satisfies BuildingDetail
