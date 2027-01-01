import { entrance, stack } from '../../blocks/grantchesterCottages'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import type { Place } from '../placePainters'
import { alongParts, garageDoor, glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard, stand } from '../yardParts'
import {
  gateZ,
  rectory as origin,
  rectoryYaw,
  twelve,
  twelveYaw,
  twentyTwo,
  twentyTwoYaw,
  twentyFour,
  twentyFourYaw,
  yard,
} from './plans/fenFlendyshe'

// Flendyshe House, known as the Rectory in the listing. The entrance
// faces into the angle of the house. Its nineteenth-century gault differs
// from the earlier patterned brickwork of the gable next to the pavement.
// https://historicengland.org.uk/listing/the-list/list-entry/1127398
// https://www.geograph.org.uk/photo/6464173
const tile = 'agedClay:#72614e'
const gault = 'stock:#c5b391'
const old = 'mixedStock:#ba8167:#d3bd8b:0.327'
const stone = 'stone:#c8b596'
const milk = '#efece0'
const black = 'metal:#383834'
const turn = Math.PI / 2

function sash(k: Kit, x: number, y: number, width = 1.081) {
  const h = 1.527
  k.box(x, y, 0.019, width + 0.064, h + 0.083, 0.055, '#594f46')
  sashWindow(k, x, y, 0.054, width, h, 3, milk)
  k.box(x, y - h / 2 - 0.064, 0.073, width + 0.174, 0.098, 0.199, stone)
  k.box(x, y + h / 2 + 0.128, 0.019, width + 0.115, 0.168, 0.055, 'stock:#b19974')
}

function canopy(k: Kit, x: number) {
  entrance(k, x, 0.108, '#e9e7db')
  for (const side of [-1, 1]) {
    const a = x + side * 0.181
    panel(k, a, 1.614, 0.106, 0.298, 0.885, 'glass:#b6bcbd')
    for (const y of [1.469, 1.756]) panel(k, a, y, 0.118, 0.298, 0.023, milk)
    k.rod(x + side * 0.622, 1.867, 0.128, x + side * 0.622, 2.231, 0.753, 0.019, black, 6)
    k.rod(x + side * 0.622, 2.203, 0.079, x + side * 0.622, 2.203, 0.769, 0.027, black, 6)
    k.rod(x + side * 0.622, 1.924, 0.109, x + side * 0.622, 2.286, 0.109, 0.023, black, 6)
  }
  const arc = (i: number, z: number): [number, number, number] => [
    x + 0.719 * Math.sin(0.225 * i),
    2.041 + 0.594 * Math.cos(0.225 * i),
    z,
  ]
  for (let j = -5; j < 5; j++) {
    sheet(k, [arc(j, 0.031), arc(j, 0.804), arc(j + 1, 0.804), arc(j + 1, 0.031)], 'metal:#656560')
    k.rod(...arc(j, 0.819), ...arc(j + 1, 0.819), 0.031, black, 6)
    if (j % 2 === 0) k.rod(...arc(j, 0.026), ...arc(j, 0.811), 0.018, black, 5)
  }
}

// Three square shafts stand on the diagonal above each gable stack.
function shafts(k: Kit, x: number, z: number, angle: number, top: number) {
  k.at(x, 0, z, angle, () => {
    k.box(0, top - 1.753, 0, 2.157, 1.188, 0.771, old)
    k.box(0, top - 1.17, 0, 2.264, 0.109, 0.852, gault)
    for (const u of [-0.723, 0, 0.723])
      k.at(u, 0, 0, Math.PI / 4, () => {
        k.box(0, top - 0.759, 0, 0.439, 0.819, 0.439, gault)
        k.box(0, top - 0.365, 0, 0.546, 0.14, 0.546, old)
        k.box(0, top - 0.289, 0, 0.591, 0.067, 0.591, gault)
        k.cyl(0, top - 0.117, 0, 0.108, 0.132, 0.291, '#a9744c', 9)
        k.cyl(0, top + 0.016, 0, 0.121, 0.119, 0.058, '#a2714b', 9)
        k.cyl(0, top + 0.047, 0, 0.079, 0.079, 0.008, '#453933', 9)
      })
  })
}

function serviceWing(k: Kit) {
  // The first part of the north wing is almost as high as the main
  // range. There is another, much longer run about 1.6 m lower.
  k.box(3.618, 2.386, -9.619, 7.236, 5.633, 6.272, gault)
  k.at(3.618, 0, -8.004, turn, () =>
    pitched(k, {
      w: 4.751,
      d: 3.618,
      eaves: 5.203,
      ridge: 7.941,
      wall: gault,
      finish: tile,
      over: 0.085,
      verge: 0.062,
    })
  )
  stack(k, 4.097, -6.261, 9.723, 2, gault)
  k.box(9.2045, 2.357, -8.578, 3.937, 5.526, 4.19, old)
  k.at(9.2045, 0, -8.578, 0, () =>
    pitched(k, {
      w: 1.9685,
      d: 2.095,
      eaves: 5.12,
      ridge: 7.022,
      wall: old,
      finish: tile,
      over: 0.122,
      verge: 0.051,
    })
  )
  k.box(3.618, 2.154, -21.99, 7.236, 5.104, 18.47, gault)
  k.at(3.618, 0, -21.99, turn, () =>
    pitched(k, {
      w: 9.235,
      d: 3.618,
      eaves: 4.706,
      ridge: 6.451,
      wall: gault,
      finish: tile,
      over: 0.122,
      verge: 0.087,
    })
  )
  k.box(14.576, 2.099, -4.486, 1.881, 4.947, 5.386, old)
  k.box(14.576, 4.601, -4.486, 1.994, 0.107, 5.739, '#6b6056')
  k.at(0, 0, 0, -turn, () => {
    for (const x of [-2.127, -8.571, -11.417]) {
      sash(k, x, 1.441)
      sash(k, x, 3.917)
    }
  })
  for (const east of [true, false]) {
    const sign = east ? 1 : -1
    k.at(east ? 7.236 : 0, 0, 0, sign * turn, () => {
      for (const x of [14.616, 18.735, 22.923, 27.503]) {
        glazed(k, x * sign, 0.948, 1.056, 1.189, { transom: 0.652 })
        glazed(k, x * sign, 3.046, 1.038, 1.115, { transom: 0.642 })
      }
      downpipe(k, 29.79 * sign, 0.116, 4.619, black)
    })
  }
  k.at(0, 0, -31.225, Math.PI, () => glazed(k, -3.184, 1.037, 1.164, 1.434, { transom: 0.711 }))
}

function dormer(k: Kit) {
  const left = 5.548,
    right = 6.989
  const z = -0.396
  // The sash stands above the eave. Its short roof falls only a little
  // before it meets the longer slope, with pale boards on both cheeks.
  k.box((left + right) / 2, 6.252, z - 0.723, right - left, 1.439, 1.446, gault)
  for (const x of [left, right])
    sheet(
      k,
      [
        [x, 6.941, z],
        [x, 6.941, z - 1.659],
        [x, 7.211, z - 1.659],
        [x, 7.013, z],
      ],
      milk
    )
  sheet(
    k,
    [
      [left - 0.108, 7.003, z + 0.083],
      [right + 0.108, 7.003, z + 0.083],
      [right + 0.106, 7.209, z - 1.668],
      [left - 0.106, 7.209, z - 1.668],
    ],
    tile
  )
  k.box((left + right) / 2, 6.983, z + 0.056, right - left + 0.125, 0.078, 0.122, '#948c7c')
  k.at((left + right) / 2, 0, z, 0, () => {
    const width = 1.148,
      y = 6.381
    windowGlass(k, 0, y, 0.039, width, 0.912, 48)
    for (const side of [-1, 1]) {
      k.box((side * width) / 2, y, 0.072, 0.073, 0.973, 0.064, milk)
      k.box(0, y + side * 0.466, 0.072, width + 0.124, 0.056, 0.067, milk)
      panel(k, (side * width) / 6, y, 0.058, 0.023, 0.915, milk)
    }
    k.box(0, y, 0.071, width, 0.061, 0.068, milk)
  })
}

function projectingWing(k: Kit) {
  const left = 9.155,
    right = 13.636,
    face = 5.573
  const side = right - left,
    x = (left + right) / 2
  k.box(x, 2.537, 0.924, side, 5.875, 9.298, old)
  k.at(x, 0, 0.924, turn, () =>
    pitched(k, {
      w: 4.649,
      d: side / 2,
      eaves: 5.474,
      ridge: 8.064,
      wall: old,
      finish: tile,
      over: 0.134,
      verge: 0.016,
      trim: '#6e5942',
    })
  )
  k.at(left, 0, 0, -turn, () => {
    sash(k, 2.101, 1.366)
    sash(k, 2.101, 3.916)
    downpipe(k, 4.782, 0.143, 5.419, black)
  })
  k.at(right, 0, 0, turn, () => {
    sash(k, -1.698, 3.982)
    downpipe(k, -5.201, 0.113, 5.416, black)
  })
  // Local brick colours alternate at the end of the wing. The wide
  // chimney base rises from the pavement edge.
  k.at(x, 0, face, 0, () => {
    k.box(0, 4.001, -0.298, 2.17, 8.705, 0.822, old)
    k.box(0, 0.147, 0.053, 2.257, 0.614, 0.253, gault)
    // Yellow headers pick out linked diamonds against the red base.
    const headers = [
      [0, 0.224],
      [0.126, 0.112],
      [0.252, 0],
      [0.126, -0.112],
      [0, -0.224],
      [-0.126, -0.112],
      [-0.252, 0],
      [-0.126, 0.112],
    ]
    for (const u of [-0.672, 0, 0.672]) {
      for (let i = 0; i < 10; i++) {
        for (const [dx, dy] of headers) panel(k, u + dx, 0.937 + i * 0.733 + dy, 0.119, 0.137, 0.079, '#ae906b')
      }
    }
    k.box(1.375, 4.071, 0.037, 0.193, 0.494, 0.088, '#624d38')
    panel(k, 1.375, 4.067, 0.086, 0.097, 0.407, '#353537')
  })
  shafts(k, x, face - 0.336, 0, 9.845)
}

function rectory(k: Kit) {
  k.box(6.809, 2.455, -3.2415, 13.618, 5.71, 6.483, gault)
  k.at(6.818, 0, -3.2415, 0, () =>
    pitched(k, {
      w: 6.818,
      d: 3.2415,
      eaves: 5.31,
      ridge: 8.235,
      wall: gault,
      finish: tile,
      over: 0.149,
      verge: 0.072,
      trim: '#77644f',
    })
  )
  for (const u of [3.013, 6.441]) sash(k, u, 3.926)
  sash(k, 3.013, 1.415)
  canopy(k, 6.441)
  k.box(4.604, 5.132, 0.144, 9.208, 0.091, 0.128, black)
  downpipe(k, 8.839, 0.133, 5.11, black)
  dormer(k)
  projectingWing(k)
  shafts(k, 13.492, -3.216, turn, 9.982)
  serviceWing(k)
}

// The two brick walls enclose later, lower houses. Each ridge and short
// return is fitted to the 2022 Environment Agency surface. The screened
// openings and the positions of the garage doors are approximate.
function bungalow(k: Kit, no: 12 | 22) {
  const first = no === 12,
    width = first ? 16.918 : 14.453
  const d = first ? 3.634 : 3.692
  const back = first ? 8.984 : 8.605
  const face = first ? 'stock:#dfc6a5' : 'stock:#ddd1b2'
  const tiles = first ? 'concreteTile:#746050' : 'concreteTile:#635752'
  const frame = first ? '#534535' : '#eee8d7'
  const eaves = first ? 2.826 : 2.576
  const ridge = first ? 5.145 : 5.011
  const door = first ? 6.548 : 5.113
  const mid = width / 2
  k.box(mid, eaves / 2 - 0.234, -d, width, eaves + 0.468, 2 * d, face)
  k.at(mid, 0, -d, 0, () =>
    pitched(k, {
      w: mid,
      d,
      eaves,
      ridge,
      wall: face,
      finish: tiles,
      over: 0.215,
      verge: 0.106,
      trim: '#5d523f',
    })
  )
  k.box(mid, eaves - 0.155, 0.218, width + 0.223, 0.089, 0.119, black)
  houseDoor(k, door, 0.111, first ? '#4c473b' : '#354c47', frame)
  garageDoor(k, first ? 3.103 : 2.437, 0.081, 3.232, first ? '#746658' : '#635947', frame)
  for (const x of first ? [9.025, 12.652, 15.369] : [8.068, 11.728]) {
    const narrow = x === 15.369
    glazed(k, x, narrow ? 1.348 : 0.871, narrow ? 1.124 : 2.312, narrow ? 0.796 : 1.293, {
      frame,
      lights: narrow ? 2 : 3,
      transom: 0.727,
    })
  }
  for (const u of [0.151, width - 0.147]) downpipe(k, u, 0.166, eaves - 0.178, black)
  // A shallow return falls below the main eaves along the garden side.
  k.box(mid, 1.071, -back / 2 - d, width, 2.713, back - 2 * d, face)
  k.box(mid, 2.389, -back / 2 - d, width + 0.154, 0.152, back - 2 * d + 0.287, '#70685a')
  k.at(0, 0, -back, Math.PI, () => {
    for (const u of [0.186, 0.453, 0.812])
      glazed(k, -width * u, 0.921, 2.371, 1.198, { frame, lights: 3, transom: 0.711 })
  })
  if (first) {
    k.box(2.561, 1.446, -6.291, 5.104, 3.578, 5.392, face)
    k.at(2.561, 0, -6.291, turn, () =>
      pitched(k, {
        w: 2.696,
        d: 2.552,
        eaves: 3.235,
        ridge: 5.735,
        wall: face,
        finish: tiles,
        over: 0.106,
        verge: 0.093,
      })
    )
  } else {
    k.at(5.113, 0, -1.253, turn, () =>
      pitched(k, {
        w: 1.797,
        d: 1.169,
        eaves: 2.556,
        ridge: 3.913,
        wall: face,
        finish: tiles,
        over: 0.07,
        verge: 0.109,
      })
    )
  }
}

function twentyFourth(k: Kit) {
  const face = 'stock:#d7ac87'
  const tiles = 'concreteTile:#715548'
  const frame = '#494333'
  k.box(7.387, 1.049, -7.255, 14.774, 3.031, 6.536, face)
  k.at(7.387, 0, -7.255, 0, () =>
    pitched(k, {
      w: 7.387,
      d: 3.268,
      eaves: 2.565,
      ridge: 4.817,
      wall: face,
      finish: tiles,
      over: 0.153,
      verge: 0.114,
    })
  )
  k.box(2.441, 1.049, -1.997, 4.882, 3.031, 3.994, face)
  k.at(2.441, 0, -3.212, turn, () =>
    pitched(k, {
      w: 3.212,
      d: 2.441,
      eaves: 2.565,
      ridge: 3.761,
      wall: face,
      finish: tiles,
      over: 0.158,
      verge: 0.113,
    })
  )
  garageDoor(k, 2.438, 0.092, 3.539, '#82634b', frame)
  k.at(0, 0, -3.987, 0, () => {
    houseDoor(k, 6.292, 0.146, '#524138', frame)
    for (const x of [8.974, 12.547]) glazed(k, x, 0.884, 2.317, 1.295, { frame, lights: 3, transom: 0.718 })
    downpipe(k, 14.661, 0.161, 2.507, black)
  })
  k.at(0, 0, -10.523, Math.PI, () => {
    for (const x of [-2.521, -7.835, -12.457]) glazed(k, x, 0.901, 2.273, 1.272, { frame, lights: 3 })
  })
}

function gate(k: Kit) {
  const span = 1.683
  for (const x of [7.554, 9.144]) {
    k.box(x, 0.929, 0, 0.071, 1.974, 0.071, black)
    k.cyl(x, 1.972, 0, 0.018, 0.056, 0.133, black, 7)
  }
  for (const y of [0.139, 1.778]) k.box(8.302, y, 0, span, 0.047, 0.049, black)
  for (let j = -5; j <= 5; j++) k.box(8.349 + j * 0.13, 0.991, 0.003, 0.024, 1.769, 0.027, black)
  k.box(7.813, 1.281, 0.031, 0.184, 0.103, 0.032, 'metal:#a68d68')
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, origin, rectoryYaw, () => k.at(0, 0, gateZ, 0, () => gate(k)))
    // Both listed boundaries have a brick plinth and half-round coping.
    for (const edge of yard.edges || []) {
      if (edge.kind !== 'wall') continue
      const depth = edge.depth ?? 0.272
      yield* alongParts(k, edge.line, 3, (size) => {
        k.box(0, 0.082, 0, size + 0.008, 0.365, depth + 0.046, edge.tint)
        k.rod(-size / 2, edge.height + 0.027, 0, size / 2, edge.height + 0.027, 0, 0.414 * depth, '#b2a082', 8)
      })
    }
  },
  homes: {
    w211724278: (k) => rigid(k, 7.546, () => k.at(origin[0], 0, origin[1], rectoryYaw, () => rectory(k))),
    w211724261: (k) => rigid(k, 8.012, () => k.at(twelve[0], 0, twelve[1], twelveYaw, () => bungalow(k, 12))),
    w211724198: (k) =>
      rigid(k, 7.383, () => k.at(twentyTwo[0], 0, twentyTwo[1], twentyTwoYaw, () => bungalow(k, 22))),
    w211724271: (k) =>
      rigid(k, 6.956, () => k.at(twentyFour[0], 0, twentyFour[1], twentyFourYaw, () => twentyFourth(k))),
  },
} satisfies Place
