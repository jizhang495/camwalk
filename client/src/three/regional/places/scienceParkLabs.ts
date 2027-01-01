import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import { cycleStand, hedge, pave, sheet } from '../placeParts'
import { picnic } from '../scienceParkParts'
import {
  apex,
  arm,
  back,
  bays,
  front,
  hedges,
  numberLine,
  picnicPoints,
  sign,
  turn,
  half,
  storeLeft,
  storeRight,
} from './plans/scienceParkLabs'

const zinc = 'metal:#b3b6b8',
  letters = { font: 'Arial,sans-serif', height: 0.941, weight: 500 }
const white = '#ecede6',
  ink = '#272d35'

// A low brick marker and a separate sign almost edge-on to the drive.
function board(k: Kit, [a, b]: Vec2[], number: boolean) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      if (number) {
        k.box(0, 0.233, 0, 1.636, 0.762, 0.344, 'stock:#bd9e7a')
        k.box(0, 0.606, 0, 1.673, 0.069, 0.379, 'castConcrete:#dfdccc')
        k.box(0, 0.358, 0.177, 0.655, 0.379, 0.025, white)
        k.sign(0, 0.358, 0.194, 0.59, 0.324, '181', 'transparent', '#1e3568', 0, { ...letters, weight: 700 })
      } else {
        for (const x of [-0.281, 0.281]) k.box(x, 0.292, 0, 0.046, 0.789, 0.052, zinc)
        k.box(0, 0.509, 0, 0.621, 0.333, 0.057, white)
        k.sign(0, 0.53, 0.034, 0.388, 0.13, '181', 'transparent', '#1e3568', 0, letters)
      }
    })
  )
}

function forecourt(k: Kit) {
  hedges.forEach((line, i) => hedge(k, line, i < 2 ? 0.873 : 0.798, 0.918, i < 2 ? '#485d39' : '#60753d'))
  board(k, numberLine, true)
  board(k, sign, false)
  pave(
    k,
    [
      [6.921, 2.938],
      [20.181, 2.94],
      [20.181, 6.119],
      [14.145, 6.119],
      [13.71, 12.593],
      [7.136, 12.592],
      [7.301, 8.13],
    ],
    0.019,
    'asphalt:#86827b'
  )
  for (const x of [14.173, 15.257, 16.341, 17.425, 18.509])
    for (const s of [-1, 1]) {
      const u = x + 0.787 + s * 0.714,
        v = x + 0.787 - s * 0.714
      pave(
        k,
        [
          [u, 3.178],
          [u + 0.068, 3.178],
          [v + 0.068, 5.993],
          [v, 5.993],
        ],
        0.026,
        '#d4bf74'
      )
    }
  pave(
    k,
    [
      [6.431, 0.013],
      [13.784, 0.013],
      [14.021, 3.121],
      [6.53, 3.115],
    ],
    0.028,
    'flags:#aaa89c'
  )
}

// Preserve the gap to w53024386. The signs and the curb are within
// the planted strip on the building side of the two bays.
function visitors(k: Kit) {
  const l = bays[0] - 1.24,
    r = bays[1] + 1.24
  pave(
    k,
    [
      [l, 1.386],
      [r, 1.386],
      [r, 6.277],
      [l, 6.277],
    ],
    0.017,
    'asphalt:#918983'
  )
  for (const u of [l, l + 2.48, r])
    pave(
      k,
      [
        [u - 0.047, 1.482],
        [u + 0.047, 1.482],
        [u + 0.047, 6.267],
        [u - 0.047, 6.267],
      ],
      0.028,
      '#e8e5d8'
    )
  pave(
    k,
    [
      [l - 0.327, 0.047],
      [r + 0.588, 0.047],
      [r + 0.588, 1.354],
      [l - 0.327, 1.354],
    ],
    0.019,
    'aggregate:#856d50'
  )
  for (let i = 0; i < 6; i++) {
    const x = l + 0.141 + i * 1.018
    k.box(x, 0.018, 1.337, 1.015, 0.107, 0.114, 'castConcrete:#a49c8c')
    for (let j = 0; j < 2; j++) {
      const u = x + j * 0.478,
        z = 0.52 + 0.147 * ((i + j) % 3)
      rigid(k, k.ground(u, z), () =>
        leafyShrub(k, [u, 0.016, z], 0.792, 0.541 + 0.127 * Math.sin(u), foliage(j ? '#576f31' : '#3f5928'), {
          seed: u,
          size: 0.159,
          cards: 73,
        })
      )
    }
  }
  for (const x of bays)
    rigid(k, k.ground(x, 1.16), () => {
      k.box(x, 0.386, 1.137, 0.041, 0.981, 0.023, zinc)
      k.box(x, 0.822, 1.16, 0.502, 0.379, 0.025, white)
      for (const [i, word] of ['Visitor', 'Parking'].entries())
        k.sign(x, 0.923 - i * 0.117, 1.179, 0.327, 0.092, word, 'transparent', ink, 0, letters)
      k.sign(x, 0.689, 1.179, 0.166, 0.027, 'OWLSTONE', 'transparent', '#273553', 0, letters)
    })
}

// Small curved shelter at left in Fig. 9.3. Its use as a cycle
// store, the number of hoops and exact dimensions are estimates.
function rear(k: Kit) {
  const l = storeLeft,
    r = storeRight
  rigid(k, k.ground((l + r) / 2, 9.53), () => {
    k.box((l + r) / 2, -0.081, 9.55, r - l, 0.26, 2.334, 'castConcrete:#ada99b')
    const arc = (i: number): Vec2 => [
      0.277 + 1.812 * Math.sin((i * Math.PI) / 12),
      10.674 - 2.231 * Math.cos((i * Math.PI) / 12),
    ]
    for (let i = 0; i < 6; i++) {
      const [y, z] = arc(i),
        [h, v] = arc(i + 1)
      sheet(
        k,
        [
          [l, y, z],
          [r, y, z],
          [r, h, v],
          [l, h, v],
        ],
        'plateGlass:#91b0b2'
      )
      for (const x of [l, (l + r) / 2, r]) k.rod(x, y, z, x, h, v, 0.033, zinc, 6)
    }
    for (const x of [l, (l + r) / 2, r]) {
      k.rod(x, 0.044, 10.674, x, 2.113, 10.674, 0.031, zinc, 6)
      k.rod(x, 0.044, 8.443, x, 0.29, 8.443, 0.031, zinc, 6)
    }
    k.box((l + r) / 2, 2.089, 10.674, r - l, 0.069, 0.073, zinc)
    for (let i = 0; i < 4; i++) cycleStand(k, l + 0.494 + i * 0.947, 9.565)
  })
  picnicPoints.forEach(([x, z]) => picnic(k, x, z))
}

function arrival(k: Kit) {
  pave(
    k,
    [
      [-4.108, -1.746],
      [0, -0.021],
      [4.107, -1.746],
      [3.312, 2.709],
      [-3.312, 2.709],
    ],
    0.019,
    'flags:#b6b4aa'
  )
  pave(
    k,
    [
      [-1.912, 2.706],
      [1.918, 2.706],
      [1.918, 6.258],
      [-1.912, 6.914],
    ],
    0.019,
    'flags:#b6b4aa'
  )
}

export default {
  *paint(k) {
    k.at(front[0], 0, front[1], turn + Math.PI, () => forecourt(k))
    k.at(back[0], 0, back[1], turn, () => rear(k))
    yield
    k.at(apex[0], 0, apex[1], arm - half, () => arrival(k))
    k.at(apex[0], 0, apex[1], arm, () => visitors(k))
  },
} satisfies Place
