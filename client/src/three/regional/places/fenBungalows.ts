import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { sites, yard } from './plans/fenBungalows'

// The low roofs behind Grassey Cottage as Green End turns northeast.
// https://www.geograph.org.uk/photo/6169491
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=21
// The 2022 surface gives the pitches. The small frontages and especially
// the houses behind trees are estimates. All four addresses are private.
const turn = Math.PI / 2
const white = 'render:#e7e4d7'
const brick = 'stock:#b68e73'
const tile = 'concreteTile:#756653'
const trim = '#e6e4d9'
const iron = 'metal:#373738'

function lowWing(k: Kit, l: number, r: number, front: number, depth: number, height: number, wall: string) {
  const m = (l + r) / 2,
    z = front - depth / 2
  k.box(m, (height - 0.438) / 2, z, r - l, height + 0.438, depth, wall)
  k.box(m, height - 0.05, z, r - l + 0.134, 0.139, depth + 0.148, trim)
  k.box(m, height + 0.033, z, r - l + 0.17, 0.058, depth + 0.183, '#575653')
}

function gardenWindows(k: Kit, depth: number, door: number, windows: number[]) {
  k.at(0, 0, -depth, Math.PI, () => {
    houseDoor(k, -door, 0.116, '#576756')
    for (const x of windows) glazed(k, -x, 0.835, 1.621, 1.303, { lights: 3, transom: 0.721 })
  })
}

function twentyThree(k: Kit) {
  const wall = 'stock:#c6b295'
  k.box(6.602, 1.158, -3.848, 13.204, 3.191, 7.696, wall)
  k.at(6.602, 0, -3.848, 0, () =>
    pitched(k, {
      w: 6.602,
      d: 3.848,
      eaves: 2.754,
      ridge: 4.966,
      wall,
      finish: 'concreteTile:#645d53',
      over: 0.19,
      verge: 0.176,
    })
  )
  for (const x of [2.481, 10.661]) glazed(k, x, 0.763, 2.789, 1.44, { lights: 4, transom: 0.694, lintel: wall })
  houseDoor(k, 7.119, 0.143, '#5a493e')
  glazed(k, 5.98, 0.685, 0.758, 1.556, { lights: 1 })
  k.box(6.756, 2.367, 0.387, 2.344, 0.111, 0.878, trim)
  for (const x of [0.239, 12.861]) downpipe(k, x, 0.023, 2.635, iron)
  lowWing(k, 13.204, 15.759, -0.021, 7.639, 2.513, brick)
  k.at(0, 0, -0.021, 0, () => garageDoor(k, 14.493, 0.064, 2.271, '#45535a'))
  gardenWindows(k, 7.696, 8.124, [1.743, 4.876, 11.171])
}

function twentyFive(k: Kit) {
  const wall = 'paintedStock:#e5e0d0'
  k.box(4.067, 1.216, -4, 8.134, 3.351, 8, wall)
  k.at(4.067, 0, -4, 0, () =>
    pitched(k, {
      w: 4.067,
      d: 4,
      eaves: 2.892,
      ridge: 6.324,
      wall,
      finish: 'concreteTile:#796656',
      over: 0.171,
      verge: 0.084,
      trim,
    })
  )
  stack(k, 0.669, -4.323, 4.893, 6.868, 'stock:#ac947b', 1)
  k.at(0, 0, 0, -turn, () => {
    glazed(k, -4.14, 3.258, 1.489, 1.208, { transom: 0.704 })
    glazed(k, -5.945, 0.922, 1.633, 1.281, { transom: 0.695, lights: 3 })
  })
  k.box(4.067, 0.271, 0.022, 8.134, 0.737, 0.068, 'stock:#b68a6a')
  for (const x of [1.432, 6.711]) glazed(k, x, 0.697, 2.112, 1.522, { transom: 0.76, lights: 3 })
  houseDoor(k, 4.254, 0.126, '#465a65')
  lowWing(k, 8.134, 10.952, -0.184, 7.788, 2.539, white)
  k.at(0, 0, -0.184, 0, () => garageDoor(k, 9.546, 0.066, 2.463, '#eeeeea'))
  gardenWindows(k, 8, 2.029, [4.48, 6.895])
}

function twentySeven(k: Kit) {
  k.box(6.782, 1.134, -4.235, 13.564, 3.269, 8.47, white)
  k.at(6.782, 0, -4.235, 0, () =>
    pitched(k, {
      w: 6.782,
      d: 4.235,
      eaves: 2.769,
      ridge: 5.172,
      wall: white,
      finish: tile,
      over: 0.214,
      hips: [2.118, 3.943],
    })
  )
  garageDoor(k, 1.749, 0.089, 2.57, '#deded9')
  glazed(k, 4.592, 0.768, 1.547, 1.473, { lights: 3, transom: 0.686 })
  houseDoor(k, 6.456, 0.082, '#775b43')
  for (const x of [8.632, 11.796]) glazed(k, x, 0.792, 2.17, 1.383, { lights: 3, transom: 0.744 })
  for (const x of [3.285, 13.424]) downpipe(k, x, 0.083, 2.694, iron)
  lowWing(k, 0.144, 13.53, -8.427, 2.826, 2.594, white)
  gardenWindows(k, 11.253, 5.25, [2.206, 8.375, 11.783])
}

function twentyNine(k: Kit) {
  k.box(4.732, 1.217, -3.435, 9.464, 3.273, 6.87, white)
  k.at(4.732, 0, -3.435, 0, () =>
    pitched(k, {
      w: 4.732,
      d: 3.435,
      eaves: 2.854,
      ridge: 4.938,
      wall: white,
      finish: 'concreteTile:#665746',
      over: 0.154,
      verge: 0.181,
    })
  )
  k.box(4.732, 0.229, 0.027, 9.464, 0.968, 0.073, 'stock:#985e49')
  stack(k, 8.914, -3.108, 4.397, 5.856, 'paintedStock:#e7ddc6', 1)
  houseDoor(k, 1.568, 0.137, '#4d5c56')
  glazed(k, 4.614, 0.731, 2.612, 1.367, { lights: 4, transom: 0.703 })
  glazed(k, 7.962, 0.72, 1.644, 1.398, { lights: 3, transom: 0.722 })
  k.at(0, 0, 0, -turn, () => glazed(k, -4.919, 0.894, 1.72, 1.291, { lights: 3, transom: 0.683 }))
  downpipe(k, 0.151, 0.143, 2.747, iron)
  lowWing(k, 9.464, 16.827, -0.008, 12.366, 2.632, 'stock:#b47e60')
  k.at(0, 0, -0.008, 0, () => {
    garageDoor(k, 11.533, 0.096, 2.874, '#e6e2d7')
    glazed(k, 14.841, 0.726, 2.138, 1.474, { lights: 3, transom: 0.719 })
  })
  gardenWindows(k, 6.87, 3.633, [1.301, 6.273])
  gardenWindows(k, 12.374, 15.439, [10.908, 13.273])
}

function home(index: number, level: number, build: (k: Kit) => void) {
  const [[x, z], yaw] = sites[index]
  return (k: Kit) => rigid(k, level, () => k.at(x, 0, z, yaw, () => build(k)))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211724249: home(0, 2.293, twentyThree),
    w607106572: home(1, 2.265, twentyFive),
    w211724234: home(2, 2.104, twentySeven),
    w211724197: home(3, 2.099, twentyNine),
  },
} satisfies Place
