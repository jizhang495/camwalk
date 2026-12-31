import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { climber } from '../../blocks/queensWest'
import { sashWindow } from '../../blocks/sashWindow'
import { facing, masonry, pitched, plane, tower, type Hole } from '../carlyleParts'
import { coat, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gardenWall, gravelUV, hedge, pave, shrub } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { offset, parallel } from '../yardPlan'
import {
  at,
  gate,
  house,
  left,
  north,
  right,
  wing,
  yaw,
  path,
  pathLeft,
  pathRight,
  returnWall,
  posts,
  finger,
  pathYaw,
} from './plans/grantchesterVicarage'

// D04 B804. The public view across Mill Way, Magnus Manske, 17 April 2017.
// https://commons.wikimedia.org/wiki/File:Old_Vicarage.jpg
// Howard Somerville, 7 October 2012, shows the tiled south side and the wall.
// https://commons.wikimedia.org/wiki/File:Old_Vicarage,_Grantchester_in_2012.jpg
// The two dormers, sash pattern, canted bay, paired end stacks with
// diagonal outer shafts and lower crosswing agree with list entry 1127790.
// https://historicengland.org.uk/listing/the-list/list-entry/1127790
const red = coat('brick:#804c39:#987f66:0.94'),
  clay = coat('agedClay:#71604a'),
  dark = 'matte:#332d29',
  cream = 'matte:#e5dfce',
  iron = 'enamel:#242529'

function dormer(k: Kit, x: number) {
  k.at(x, 5.87, -0.57, 0, () => {
    k.box(0, 0.44, -0.43, 1.14, 0.94, 0.88, 'render:#ba8f61')
    k.box(0, 0.45, 0.025, 1.08, 0.93, 0.07, dark)
    for (const sign of [-1, 1]) {
      k.box(sign * 0.254, 0.45, 0.062, 0.46, 0.81, 0.035, 'leaded:#788896')
      plane(
        k,
        [
          [sign * 0.69, 0.96, 0.12],
          [sign * 0.69, 0.96, -1.05],
          [0, 1.28, -1.05],
          [0, 1.28, -0.4],
        ],
        clay
      )
    }
    plane(
      k,
      [
        [-0.69, 0.96, 0.12],
        [0.69, 0.96, 0.12],
        [0, 1.28, -0.4],
      ],
      clay
    )
    k.box(0, 0.925, -0.43, 1.35, 0.07, 1.09, dark)
  })
}

function stacks(k: Kit) {
  // Heights estimated from the two chimney crowns against the surveyed ridge.
  for (const v of [0.68, 12.6]) {
    tower(k, 6.2, v, 1.96, 0.93, [7.33, 9.64], red, 'brick:#79503f')
    for (const i of [-1, 0, 1]) {
      const u = 6.2 + 0.668 * i,
        yaw = i ? Math.PI / 4 : 0
      k.box(u, 10.43, v, 0.54, 1.5, 0.54, 'brick:#bc886f:#96725c:0.89', 0, yaw)
      k.box(u, 11.17, v, 0.61, 0.14, 0.61, 'brick:#ab8068', 0, yaw)
    }
  }
}

function front(k: Kit, w: number) {
  const sash = (x: number, y: number): Hole => ({
    x,
    y,
    w: 1.22,
    h: 1.61,
    fill: (z) => sashWindow(k, x, y + 0.805, z, 1.22, 1.61, 3, cream),
  })
  masonry(k, [0, w], [-0.35, 5.26], red, [sash(3.96, 0.72), sash(3.96, 3.14), sash(9.11, 3.14)], 0.115)
  k.box(w / 2, 2.682, 0.036, w, 0.153, 0.098, 'brick:#a9765e')
  for (const s of [-1, 1]) k.box(3.96 + s * 0.866, 1.53, 0.041, 0.49, 1.71, 0.067, 'matte:#3b3931')
  // The three faces of the canted window share a low brick plinth.
  const bay: Vec2[] = [
    [7.99, 0],
    [8.45, 0.44],
    [9.77, 0.44],
    [10.23, 0],
  ]
  for (let i = 1; i < bay.length; i++)
    facing(k, bay[i - 1], bay[i], (width) => {
      panel(k, 0, width, -0.25, 0.68, 0, red)
      sashWindow(k, width / 2, 1.51, 0, width, 1.66, i === 2 ? 3 : 1, cream)
    })
  k.box(9.11, 2.4, 0.253, 2.36, 0.106, 0.56, 'metal:#56564f')
  for (const x of [4.42, 9.45]) dormer(k, x)
  k.cyl(6.25, 2.39, 0.082, 0.054, 0.054, 5.33, dark, 7)
  k.box(6.25, 4.95, 0.145, 0.16, 0.11, 0.23, dark)
}

function gable(k: Kit, w: number) {
  panel(k, 0, w, -0.35, 4.55, 0, red)
  const x = w / 2
  k.box(x, 4.38, 0.049, 2.05, 1.32, 0.115, dark)
  for (const i of [-1, 0, 1]) {
    const c = x + 0.634 * i
    k.box(c, 4.38, 0.116, 0.63, 1.21, 0.06, cream)
    k.box(c, 4.38, 0.148, 0.52, 1.07, 0.025, 'glass:#394654')
    k.box(c, 4.38, 0.169, 0.019, 1.07, 0.02, cream)
    for (const h of [4.2, 4.56]) k.box(c, h, 0.169, 0.52, 0.021, 0.02, cream)
  }
  k.box(x, 5.058, 0.112, 2.22, 0.072, 0.25, 'metal:#7c8077')
  k.box(x, 3.704, 0.112, 2.11, 0.08, 0.27, dark)
  sashWindow(k, 1.22, 1.4, 0.045, 0.98, 1.49, 3, cream)
  sashWindow(k, 3.87, 1.4, 0.045, 0.98, 1.49, 3, cream)
  // The climber follows the verges, trained away from the casements.
  climber(k, [
    [0.27, 0.05, 0.57],
    [2.16, 0.05, 0.55],
    [3.03, 0.05, 1.43],
    [4.7, 0.34, 1.47],
    [5.24, 0.88, 1.57],
  ])
  climber(k, [
    [0.15, 4.62, 5.25],
    [2.58, 4.67, 5.11],
    [3.91, 3.97, 5.12],
    [5.28, 3.94, 4.47],
  ])
  climber(k, [
    [5.49, 1.16, 4.16],
    [5.96, 1.62, 3.79],
    [6.54, 2.12, 3.21],
    [7.02, 2.54, 2.88],
  ])
  climber(k, [
    [0.2, 2.37, 2.87],
    [2.24, 1.93, 2.88],
    [2.91, 1.31, 3.72],
    [3.34, 1.65, 3.12],
  ])
}

function home(k: Kit) {
  // Keep the two roofs distinct. The shorter crosswing has its ridge at
  // right angles to the street range. Return walls are simplified.
  pitched(k, house, [5.26, 8.9], clay, { wall: red, over: 0.19 })
  pitched(k, wing, [4.55, 7.4], clay, { wall: red, over: 0.16 })
  facing(k, house[0], house[1], (w) => front(k, w))
  facing(k, wing[3], wing[0], (w) => gable(k, w))
  for (const [ring, top] of [
    [house, 5.26],
    [wing, 4.55],
  ] as const)
    for (const i of ring === house ? [1, 2, 3] : [0, 1, 2])
      facing(k, ring[i], ring[(i + 1) % 4], (w) => panel(k, 0, w, -0.35, top, 0, red))
  const [x, z] = at(0, 0)
  k.at(x, 0, z, yaw, () => stacks(k))
}

// Two red-banded posts flank the path. The blade points along the path,
// independent of the closed garden gate on the other side of the corner.
function* footpath(k: Kit) {
  const wood = 'weatheredOak:#887d6c'
  for (const [x, z] of posts)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, pathYaw, () => {
        k.box(0, 0.315, 0, 0.12, 0.83, 0.12, wood)
        for (const y of [0.478, 0.565]) k.box(0, y, 0, 0.124, 0.026, 0.124, 'matte:#bc443a')
      })
    )
  rigid(k, k.ground(...finger), () =>
    k.at(finger[0], 0, finger[1], pathYaw + Math.PI, () => {
      const green = 'enamel:#234638'
      k.cyl(0, 1.251, 0, 0.079, 0.093, 2.74, wood, 10)
      k.box(-0.396, 2.433, 0, 0.71, 0.195, 0.045, green)
      for (const v of [-0.023, 0.023]) k.tri([-0.751, 2.335, v], [-0.751, 2.531, v], [-0.899, 2.433, v], green)
      for (const [i, line] of ['Public', 'Footpath'].entries())
        k.sign(-0.414, 2.475 - 0.085 * i, 0.028, 0.56, 0.09, line, 'transparent', '#f2f0df', 0, {
          weight: 600,
          border: false,
          pixelsPerMetre: 560,
        })
    })
  )
  yield
  // Pale high wall opposite the lower wall beneath the crosswing.
  // The south return also appears in the 11 February 2024 Mill Way view.
  // https://www.geograph.org.uk/photo/7753769
  gardenWall(k, pathLeft, 1.72, 'brick:#c9baa6:#aa9986:0.92', 'stone:#b3a189', 0.3)
  gardenWall(k, [returnWall[1], ...pathRight], 2.08, 'stock:#ebdcb8:#b0a894:0.84', 'stock:#d1bf91', 0.33)
  yield
  // Looking back to the road, David P Howard, 21 April 2013.
  // https://www.geograph.org.uk/photo/3423753. Two diamond wall ties and
  // a line of ivy above the high wall. Keep branches clear of head level.
  const turn = Math.atan2(-11.1, 35.5)
  for (const s of [34.27, 35.64]) {
    const [x, z] = offset(path, s, 1.196)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn + Math.PI, () => {
        k.box(0, 1.69, 0, 0.211, 0.211, 0.024, iron, 0, 0, Math.PI / 4)
        k.ball(0, 1.69, 0.02, 0.019, 0.019, 0.024, iron)
      })
    )
  }
  thicket(k, parallel(path, 16.1, 34.2, -2.51), 1.43, 2.74, { sprays: 3 })
  yield
  thicket(k, parallel(path, 30.2, 47.4, 2.31).reverse(), 1.54, 2.34, { sprays: 3 })
  yield
  for (const [s, r] of [
    [25.4, -3.18],
    [30.55, 3.3],
  ]) {
    const [x, z] = offset(path, s, r)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn, () => {
        const bark = 'bark:#63584a',
          leaves = foliage(r > 0 ? '#546b40' : '#435d38')
        k.rod(0, 1.84, 0, 0.2, 3.95, -r * 0.61, 0.089, bark, 8)
        k.rod(0.2, 3.95, -r * 0.61, 0.6, 5.51, -r, 0.051, bark, 7)
        k.rod(0.2, 3.95, -r * 0.61, -1.23, 4.92, -r * 1.31, 0.038, bark, 6)
        leafyShrub(k, [0.6, 4.12, -r], 3.63, 2.83, leaves, { seed: r, cards: 88 })
        leafyShrub(k, [-1.23, 3.88, -r * 1.31], 2.69, 2.16, leaves, { seed: s, cards: 64 })
      })
    )
  }
  yield
  for (const [s, r, size] of [
    [7.8, 1.63, 0.51],
    [9, 1.75, 0.85],
    [9.67, 1.62, 0.7],
    [10.5, 1.73, 0.52],
    [13.14, -1.23, 0.54],
  ]) {
    shrub(k, ...offset(path, s, r), size, '#536438')
    yield
  }
  for (let j = 0; j < 30; j++)
    tuft(
      k,
      ...offset(path, 6.91 + j * 0.316, j % 2 ? -1.15 : 1.38),
      0.13 + 0.11 * Math.cos(j * 4.8) ** 2,
      'grass:#778455'
    )
}

// One narrow strip for the curls in each wrought-iron leaf.
function scroll(k: Kit, x: number, y: number, r: number, hand: number) {
  const atAngle = (i: number, offset: number): [number, number, number] => {
    const a = i * 0.5,
      radius = r * (1 - 0.055 * i) + offset
    return [x + hand * Math.cos(a) * radius, y + Math.sin(a) * radius, 0.036]
  }
  for (let i = 1; i <= 14; i++) {
    const a = atAngle(i - 1, -0.009),
      b = atAngle(i - 1, 0.009),
      c = atAngle(i, 0.009),
      d = atAngle(i, -0.009)
    k.tri(a, b, c, iron)
    k.tri(a, c, d, iron)
  }
}

function gateLeaf(k: Kit, w: number) {
  for (const y of [0.07, 0.696, 0.862, 2.02]) k.box(0, y, 0, w, 0.03, 0.04, iron)
  const step = w / 12
  for (let i = 0; i <= 12; i++) {
    const x = (i - 6) * step
    k.box(x, 1.04, 0, i % 6 ? 0.019 : 0.042, 2, 0.034, iron)
    if (i === 12) continue
    k.box(x + step / 2, 0.26, 0, 0.018, 0.39, 0.031, iron)
    k.cyl(x + step / 2, 0.495, 0, 0.002, 0.024, 0.11, iron, 4)
    if (i % 2) scroll(k, x, 0.779, 0.082, 1)
  }
  k.box(0, 2.29, 0, 0.032, 0.6, 0.04, iron)
  for (const s of [-1, 1]) {
    scroll(k, s * 0.203, 2.274, 0.174, -s)
    scroll(k, s * 0.509, 2.155, 0.126, -s)
    scroll(k, s * 0.746, 2.1, 0.081, -s)
    scroll(k, s * 0.117, 1.879, 0.1, -s)
    scroll(k, s * 0.092, 2.462, 0.084, -s)
    scroll(k, s * 0.925, 1.871, 0.098, -s)
    k.rod(s * 0.81, 2.02, 0, 0, 2.513, 0, 0.014, iron, 6)
  }
}
const gardenBrick = 'brick:#c59a7f:#a39777:0.85'
function closedGate(k: Kit, w: number) {
  const stone = 'stone:#a7a08d'
  for (const s of [-1, 1]) {
    const x = (s * w) / 2
    k.box(x, 1.002, 0, 0.442, 2.226, 0.442, gardenBrick)
    k.box(x, 2.124, 0, 0.52, 0.086, 0.52, stone)
    k.cyl(x, 2.249, 0, 0.075, 0.218, 0.164, stone, 4, 0, Math.PI / 4)
    k.ball(x, 2.435, 0, 0.138, 0.138, 0.138, stone)
    const leaf = (w - 0.478) / 2
    k.at(s * (leaf / 2 + 0.009), 0, 0, 0, () => gateLeaf(k, leaf))
  }
}

function* grounds(k: Kit) {
  // Paving stops back from the carriageway. No route through the entrance.
  pave(k, [at(-12.81, 15.71), gate[0], gate[1], right[1], at(-8.16, 19.82)], -0.013, 'setts:#a99d8e')
  pave(
    k,
    [gate[0], at(-4.5, 10.13), at(2.6, 7.12), at(2.6, 11.24), gate[1]],
    -0.018,
    'looseGravel:#b7a488',
    gravelUV
  )
  yield
  for (const line of [left, right]) gardenWall(k, line, 1.71, gardenBrick, 'brick:#c8b296', 0.31)
  along(k, gate, Infinity, (w) => closedGate(k, w))
  yield
  // The creeper runs round the bend to the public path.
  rigid(k, k.ground(...right[1]), () =>
    facing(k, right[1], right[2], (w) => {
      k.at(0, 0, 0.159, 0, () =>
        climber(k, [
          [0.16, 0, w],
          [0.9, 0, w],
          [1.59, 0.08, w - 0.025],
          [1.79, 0.46, w - 0.175],
        ])
      )
    })
  )
  hedge(k, north, 2.23, 0.96, '#4b5931')
  thicket(k, [at(-9.5, 3.91), at(-4.46, 1.56), at(1.8, 0.48)], 1.76, 3.45, { sprays: 3 })
  yield* footpath(k)
  yield
  for (const [u, v, size] of [
    [-3.78, 18.79, 2.59],
    [-2.54, 20.11, 2.84],
    [-1.85, 15.94, 1.9],
    [1.68, 11, 2.15],
    [-9.62, 11.24, 1.61],
  ]) {
    shrub(k, ...at(u, v), size, '#5d7134')
    yield
  }
}

export default {
  homes: { w163695943: home },
  paint: grounds,
} satisfies Place
