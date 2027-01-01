import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { one, oneYaw, three, threeYaw, yard } from './plans/fenDittonCorner'

// Nos. 1 and 3, Fen Ditton High Street. The first roof descends almost to
// hedge level at the junction. The taller pale end rises beyond it.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=10
const turn = Math.PI / 2
const pitch = 'slate:#696967'
const brown = '#463a30'
const rose = 'stock:#ffd2b0:#c59076:0.251'
const buff = 'stock:#ffefd5:#c6af91:0.261'
const black = 'metal:#332f2b'

function endSlope(k: Kit) {
  // Continuous low eave over the lean-to at the south-east corner.
  k.box(-7.908, 0.899, -11.118, 2.532, 2.702, 4.708, rose)
  for (const z of [-13.471, -8.764]) k.tri([-9.174, 2.243, z], [-6.642, 2.243, z], [-6.642, 5.017, z], rose)
  sheet(
    k,
    [
      [-9.327, 2.157, -13.633],
      [-9.327, 2.157, -8.599],
      [-6.617, 5.098, -8.599],
      [-6.617, 5.098, -13.633],
    ],
    pitch
  )
  k.box(-9.327, 2.115, -11.116, 0.157, 0.116, 5.119, black)
  // One small rooflight faces the junction on the lower slope.
  const tilt = Math.atan2(2.941, 2.71)
  k.box(-7.469, 4.21, -10.492, 0.878, 0.064, 0.651, '#393736', 0, 0, tilt)
  k.box(-7.494, 4.237, -10.492, 0.782, 0.028, 0.565, 'glass:#879295', 0, 0, tilt)
  k.at(-9.174, 0, 0, -turn, () => glazed(k, -11.639, 0.787, 1.251, 1.104, { frame: brown, transom: 0.718 }))
  k.at(0, 0, -8.764, 0, () => glazed(k, -7.964, 1.015, 1.114, 1.093, { frame: brown }))
}

function corner(k: Kit) {
  k.box(-0.307, 2.332, -6.253, 12.67, 5.436, 5.338, rose)
  k.at(-0.307, 0, -6.253, 0, () =>
    pitched(k, {
      w: 6.335,
      d: 2.669,
      eaves: 5.05,
      ridge: 7.043,
      hips: [2.745, 2.562],
      finish: pitch,
      wall: rose,
      trim: brown,
      over: 0.154,
    })
  )
  k.box(-3.724, 2.332, -11.196, 5.836, 5.436, 4.553, rose)
  k.at(-3.724, 0, -9.863, turn, () =>
    pitched(k, {
      w: 3.61,
      d: 2.918,
      eaves: 5.05,
      ridge: 7.041,
      hips: [0, 0.286],
      finish: pitch,
      wall: rose,
      trim: brown,
      over: 0.149,
      verge: 0.049,
    })
  )
  endSlope(k)
  k.at(-6.642, 0, 0, -turn, () => {
    for (const u of [-8.168, -4.713]) {
      glazed(k, u, 3.517, 0.841, 1.318, { frame: brown, lights: 1 })
      glazed(k, u, 0.847, 1.387, 1.276, { frame: brown, transom: 0.709 })
    }
    downpipe(k, -3.759, 0.135, 4.994, black)
  })
  k.at(0, 0, -3.584, 0, () => {
    for (const u of [-4.211, -1.043, 3.112]) glazed(k, u, 3.491, 1.196, 1.299, { frame: brown })
    glazed(k, -4.287, 0.894, 1.494, 1.282, { frame: brown, transom: 0.726 })
    houseDoor(k, -1.226, 0.094, '#604c3c', brown)
    downpipe(k, -0.406, 0.117, 4.944, black)
  })
  k.at(0, 0, -13.472, Math.PI, () => {
    for (const y of [1.022, 3.356]) glazed(k, 3.706, y, 1.691, 1.243, { frame: brown, transom: 0.718 })
  })
  k.box(3.009, 1.048, -1.793, 6.018, 2.934, 3.586, rose)
  k.at(3.009, 0, -1.793, turn, () =>
    pitched(k, {
      w: 1.793,
      d: 3.009,
      eaves: 2.515,
      ridge: 3.934,
      wall: rose,
      finish: pitch,
      trim: brown,
      over: 0.162,
      verge: 0.091,
    })
  )
  garageDoor(k, 4.429, 0.123, 2.506, '#634838', brown)
  glazed(k, 1.453, 1.025, 1.721, 1.056, { frame: brown })
  k.at(6.029, 0, 0, turn, () => glazed(k, 5.973, 3.529, 1.133, 1.108, { frame: brown }))
}

function neighbour(k: Kit) {
  // The lighter gault range has a gable stack at either end. The tiled
  // return steps down inside the boundary wall against the pub drive.
  k.box(5.064, 2.459, -4.663, 10.128, 5.964, 9.326, buff)
  k.at(5.064, 0, -3.674, 0, () =>
    pitched(k, {
      w: 5.064,
      d: 3.674,
      eaves: 5.441,
      ridge: 7.432,
      wall: buff,
      finish: pitch,
      over: 0.163,
      verge: 0.067,
      trim: '#675b50',
    })
  )
  // The 2022 height profile has two shorter parallel ridges behind the main one.
  for (const x of [2.532, 7.596])
    k.at(x, 0, -6.572, turn, () =>
      pitched(k, {
        w: 2.754,
        d: 2.532,
        eaves: 5.441,
        ridge: 6.884,
        wall: buff,
        finish: pitch,
        over: 0.081,
        verge: 0.127,
        trim: '#675b50',
      })
    )
  for (const x of [0.529, 9.618]) stack(k, x, -3.674, 6.415, 8.524, 'stock:#bdaa8a', 2)
  const frame = '#eee7d4'
  for (const x of [1.633, 5.092, 8.391]) {
    glazed(k, x, 3.372, 1.845, 1.383, { frame, transom: 0.703 })
    if (x !== 5.092) glazed(k, x, 0.905, 2.059, 1.436, { lights: 3, frame, transom: 0.732 })
  }
  houseDoor(k, 5.092, 0.137, '#364745', frame)
  k.box(5.092, 2.422, 0.211, 1.433, 0.153, 0.596, 'stone:#bfac93')
  for (const x of [0.151, 9.978]) downpipe(k, x, 0.126, 5.333, black)
  k.at(0, 0, 0, -turn, () => {
    for (const x of [-2.781, -6.664]) glazed(k, x, 3.49, 0.923, 1.244, { frame, transom: 0.631 })
  })
  k.at(0, 0, -9.326, Math.PI, () => {
    for (const x of [-2.006, -5.033, -8.068])
      for (const y of [1.062, 3.537]) glazed(k, x, y, 1.773, 1.231, { frame, transom: 0.678 })
  })
  k.box(10.977, 0.963, -4.663, 1.698, 2.846, 9.326, buff)
  for (const z of [-9.326, 0]) k.tri([10.128, 2.376, z], [11.826, 2.376, z], [10.128, 4.086, z], buff)
  sheet(
    k,
    [
      [11.921, 2.346, 0.144],
      [11.921, 2.346, -9.478],
      [10.121, 4.137, -9.478],
      [10.121, 4.137, 0.144],
    ],
    'plainClay:#9a7057'
  )
  k.box(11.93, 2.298, -4.662, 0.124, 0.107, 9.683, black)
  glazed(k, 10.947, 1.124, 0.914, 0.967, { frame })
  k.at(11.826, 0, 0, turn, () => {
    for (const x of [2.414, 5.644]) glazed(k, x, 1.335, 1.287, 0.723, { frame })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211713421: (k) => rigid(k, 7.467, () => k.at(one[0], 0, one[1], oneYaw, () => corner(k))),
    w211713402: (k) => rigid(k, 7.557, () => k.at(three[0], 0, three[1], threeYaw, () => neighbour(k))),
  },
} satisfies Place
