import type { Vec2 } from '../../../geo'
import { sashWindow } from '../../blocks/sashWindow'
import { entrance, slope, stack } from '../../blocks/grantchesterCottages'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import {
  cottage,
  cottageAngle,
  eight,
  eightAngle,
  farmhouse,
  farmAngle,
  front,
  yard,
} from './plans/fenMusgrave'

// Fen Ditton High Street, Nos. 4–10. The scaffold in November 2025
// conceals some of the earlier horizontal brick bands at Nos. 4 and 6.
// https://www.geograph.org.uk/photo/8191797
// https://www.geograph.org.uk/photo/7346129
// https://www.geograph.org.uk/photo/6464176
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=10
const turn = Math.PI / 2
const wash = 'paintedStock:#f4ead7'
const clunch = 'stone:#e8dfce'
const white = '#f4f2ed'
const buff = 'stock:#c0ae8c'
const brown = 'stock:#897059'
const red = 'render:#bd6956'
const iron = 'metal:#413b35'
const roll = 'pantile:#ad6e4a'
const plain = 'plainClay:#825a46'

function arch(k: Kit, x: number, y: number, w: number) {
  for (let i = -5; i <= 5; i++) {
    const dx = (i * w) / 11
    k.box(
      x + dx,
      y + 0.133 - 0.099 * dx * dx,
      0.014,
      w / 11 - 0.005,
      0.208,
      0.032,
      i % 3 ? '#c6b08a' : '#b8a380',
      0,
      0,
      -0.208 * dx
    )
  }
}

function cottageWindows(k: Kit, x: number, east: boolean) {
  for (const sill of [0.952, 3.229]) {
    // Replacement frames have a narrow return and just two tall panes.
    const h = sill < 2 ? 1.216 : 1.103
    k.box(x, sill + h / 2, 0.038, 1.167, h + 0.084, 0.095, '#b5a891')
    k.at(0, 0, 0.078, 0, () =>
      glazed(k, x, sill, 1.081, h, {
        frame: white,
        sill: white,
        glass: east ? 'glass:#555654' : 'glass:#586266',
      })
    )
    if (sill < 2) k.at(0, 0, 0.036, 0, () => arch(k, x, sill + h, 1.229))
  }
}

function endAddition(k: Kit, east: boolean) {
  const w = east ? 3.732 : 2.648
  // Two independent gable lean-tos. A small window looks through a
  // break in the longer eastern slope, above the garage.
  k.at(east ? 16.148 : 2.648, 0, -2.812, east ? turn : -turn, () => {
    k.box(0, 0.85, w / 2, 5.624, 2.76, w, wash)
    for (const u of [-2.812, 2.812]) {
      k.tri([u, 2.229, 0], [u, 2.229, w], [u, 3.483, 0], wash)
    }
    const side: [number, number] = [2.166, w + 0.139]
    const top: [number, number] = [3.483, 0]
    if (east) {
      slope(k, -2.933, 0.157, side, top, 'pantile:#9e866b')
      slope(k, 1.061, 2.933, side, top, 'pantile:#ae9072')
      slope(k, 0.157, 1.061, side, [2.702, 1.624], 'pantile:#ae9072')
      for (const u of [0.157, 1.061]) k.tri([u, 2.244, 0], [u, 2.699, 1.624], [u, 3.483, 0], wash)
      k.box(0.609, 2.461, 0.811, 0.904, 0.489, 1.622, wash)
      glazed(k, 0.609, 2.732, 0.762, 0.974, { lights: 1 })
    } else slope(k, -2.933, 2.933, side, top, roll)
    k.box(0, 2.118, w + 0.141, 5.914, 0.102, 0.148, iron)
    k.at(0, 0, w, 0, () => {
      downpipe(k, 2.54, 0.126, 2.111, iron)
      if (east) {
        for (const x of [-1.516, 1.461]) glazed(k, x, 1.374, 1.249, 0.662, { frame: white, lights: 2 })
      } else glazed(k, -0.796, 1.043, 1.324, 0.873, { frame: white })
    })
  })
  if (east) {
    garageDoor(k, 17.387, 0.063, 2.193, '#713b31')
    glazed(k, 19.157, 1.013, 0.911, 1.084, { lights: 1, frame: white })
    for (let i = 0; i < 5; i++)
      k.box(17.685 - i * 0.226, 2.298 + i * 0.139, 0.032, 2.916 - i * 0.438, 0.127, 0.058, '#e4dece')
  } else glazed(k, 1.354, 1.056, 0.839, 0.854, { frame: white })
}

function walled(k: Kit, east: boolean) {
  const a = east ? 9.667 : 2.648,
    b = east ? 16.148 : 9.667,
    w = b - a
  const x = (a + b) / 2,
    z = (front - 5.625) / 2
  k.box(x, 2.113, z, w, 5.204, 5.625 + front, wash)
  k.at(0, 0, front, 0, () => {
    k.box(x, -0.039, 0.009, w, 0.738, 0.041, red)
    k.box(x, 3.489, 0.013, w, 2.431, 0.036, clunch)
    for (let j = 0; j < 6; j++) {
      const y = 2.325 + 0.421 * j
      k.box(x, y, 0.027, w, 0.144, 0.038, j % 2 ? buff : 'stock:#b5a184')
      // Exposed joints in the wider, pale stone bands.
      for (let u = a + 0.263 + (j % 2) * 0.313; u < b - 0.084; u += 0.636)
        k.box(u, y + 0.21, 0.032, 0.014, 0.277, 0.013, '#c8bda6')
    }
    if (!east) entrance(k, 3.538, 0.081, '#6b382f')
    for (const u of east ? [12.518] : [5.471, 8.963]) cottageWindows(k, u, east)
    for (const u of east ? [10.733, 14.718] : [3.538, 7.246])
      k.at(0, 0, 0.036, 0, () => arch(k, u, 2.168, 1.236))
    downpipe(k, east ? 15.983 : 2.809, 0.108, 4.693, iron)
    k.box(x, 4.653, 0.125, w, 0.134, 0.153, iron)
  })
  k.at(x, 0, z, 0, () =>
    pitched(k, {
      w: w / 2,
      d: (front + 5.625) / 2,
      eaves: 4.715,
      ridge: 6.761,
      wall: wash,
      finish: roll,
      verge: 0,
      over: 0.136,
      trim: '#6a5340',
    })
  )
  if (!east) {
    stack(k, 9.567, z, 7.532, 1, brown)
    stack(k, 3.714, z, 7.139, 1, buff)
  }
  k.at(0, 0, -5.625, Math.PI, () => {
    const side = east ? -1 : 1
    houseDoor(k, -x + side * 1.483, 0.184, '#655746')
    for (const y of [1.186, 3.218]) glazed(k, -x - side * 1.371, y, 1.38, 1.047)
  })
  endAddition(k, east)
}

// Grade II* Musgrave Farmhouse, including the later gault brick casing
// of the garden elevation and the oversailing timber-framed gable.
// https://historicengland.org.uk/listing/the-list/list-entry/1331305
const peach = 'render:#e6af84'
const rough = 'render:#dba67e'

function frontCasement(k: Kit, x: number, y: number, attic = false) {
  const w = attic ? 1.302 : 1.581,
    h = attic ? 0.795 : 1.214
  k.box(x, y + h / 2, 0.017, w + 0.079, h + 0.071, 0.076, '#b58c69')
  k.at(0, 0, 0.047, 0, () => glazed(k, x, y, w, h, { lights: 3, transom: attic ? 0 : 0.693, sill: white }))
}

function garden(k: Kit) {
  k.at(0, 0, 0, -turn, () => {
    for (const x of [-10.912, -6.97, -2.679]) {
      sashWindow(k, x, 4.166, 0.022, 1.087, 1.511, 4, white)
      k.box(x, 3.362, 0.078, 1.199, 0.086, 0.174, white)
      arch(k, x, 4.951, 1.349)
    }
    for (const x of [-10.905, -2.685]) {
      sashWindow(k, x, 1.488, 0.022, x < -5 ? 1.391 : 1.093, 1.494, x < -5 ? 3 : 4, white)
      k.box(x, 0.711, 0.078, x < -5 ? 1.494 : 1.207, 0.085, 0.177, white)
      arch(k, x, 2.279, x < -5 ? 1.564 : 1.379)
    }
    houseDoor(k, -6.978, 0.155, '#344337', white, false)
    glazed(k, -6.978, 2.307, 1.051, 0.408, { lights: 3, sill: '' })
    downpipe(k, -0.151, 0.153, 5.433, iron)
  })
}

function musgrave(k: Kit) {
  k.box(3.272, 2.546, -6.612, 6.544, 6.04, 13.224, buff)
  k.box(3.272, 1.248, -0.048, 6.524, 2.996, 0.125, rough)
  k.box(3.272, 0.164, 0.018, 6.564, 0.726, 0.127, 'stock:#b08b68')
  k.box(3.272, 4.067, 0.168, 6.545, 2.999, 0.459, peach)
  k.box(3.271, 2.599, 0.197, 6.551, 0.133, 0.443, 'weatheredOak:#8a7159')
  for (let i = 0; i < 12; i++)
    k.box(0.248 + 0.55 * i, 2.541, 0.218, 0.161, 0.173, 0.393, 'weatheredOak:#937151')
  k.at(3.272, 0, -6.413, turn, () =>
    pitched(k, {
      w: 6.811,
      d: 3.272,
      eaves: 5.566,
      ridge: 8.709,
      wall: peach,
      finish: plain,
      verge: 0.133,
      over: 0.173,
      trim: '#665341',
    })
  )
  frontCasement(k, 3.195, 0.988)
  k.at(0, 0, 0.397, 0, () => {
    frontCasement(k, 3.191, 3.632)
    frontCasement(k, 3.189, 6.423, true)
  })
  garden(k)
  // The east roof runs into the steep cross-wing, beyond the jetty.
  k.box(8.815, 2.494, -2.605, 4.547, 5.819, 5.21, rough)
  k.box(8.816, 0.166, 0.014, 4.558, 0.729, 0.101, 'stock:#ab815e')
  k.at(7.131, 0, -2.605, 0, () =>
    pitched(k, {
      w: 3.958,
      d: 2.605,
      eaves: 5.403,
      ridge: 8.127,
      wall: rough,
      finish: plain,
      over: 0.198,
      verge: 0.107,
      trim: '#695948',
    })
  )
  frontCasement(k, 8.682, 0.958)
  frontCasement(k, 8.682, 3.563)
  downpipe(k, 6.754, 0.159, 5.314, iron)
  k.at(11.088, 0, 0, turn, () => {
    glazed(k, 2.818, 0.966, 1.245, 1.316, { transom: 0.617 })
    glazed(k, 2.821, 3.65, 1.249, 1.289, { transom: 0.617 })
  })
  stack(k, 3.129, -8.344, 9.417, 2, brown)
  stack(k, 8.684, -4.759, 7.361, 2, brown)
  k.box(6.685, 1.147, -14.302, 5.774, 3.002, 8.046, buff)
  k.at(6.685, 0, -14.302, turn, () =>
    pitched(k, {
      w: 4.023,
      d: 2.887,
      eaves: 2.648,
      ridge: 3.839,
      wall: buff,
      finish: plain,
      over: 0.118,
      verge: 0.141,
    })
  )
  k.at(9.571, 0, 0, turn, () => {
    for (const u of [12.438, 16.361]) glazed(k, u, 0.833, 1.497, 1.215, { transom: 0.728 })
  })
  k.at(6.685, 0, -18.326, Math.PI, () => glazed(k, 0, 0.944, 2.179, 1.299, { lights: 3, transom: 0.722 }))
}

function setBack(k: Kit) {
  const brick = 'stock:#ce927b'
  const tile = 'concreteTile:#6a5b4c'
  k.box(3.093, 2.324, -8.064, 6.186, 5.772, 16.128, brick)
  k.at(3.093, 0, -8.064, turn, () =>
    pitched(k, {
      w: 8.064,
      d: 3.093,
      eaves: 5.21,
      ridge: 7.938,
      wall: brick,
      finish: tile,
      over: 0.178,
      verge: 0.153,
      trim: '#5a5346',
    })
  )
  houseDoor(k, 1.311, 0.106, '#525645')
  glazed(k, 4.071, 0.841, 2.412, 1.364, { lights: 3, transom: 0.745 })
  for (const x of [1.382, 4.61]) glazed(k, x, 3.402, 1.698, 1.323, { transom: 0.743 })
  k.at(0, 0, 0, -turn, () => {
    for (const x of [-3.871, -8.664, -12.97])
      for (const y of [1.008, 3.483]) glazed(k, x, y, 1.421, 1.172, { transom: 0.772 })
  })
  k.box(10.266, 1.198, -9.493, 8.162, 3.202, 6.342, brick)
  k.at(10.266, 0, -9.493, 0, () =>
    pitched(k, {
      w: 4.081,
      d: 3.171,
      eaves: 2.799,
      ridge: 4.635,
      wall: brick,
      finish: tile,
      over: 0.19,
      verge: 0.147,
    })
  )
  k.at(0, 0, -6.321, 0, () => {
    for (const u of [8.512, 12.127]) glazed(k, u, 0.832, 2.169, 1.313, { lights: 3, transom: 0.719 })
  })
  k.at(0, 0, -16.128, Math.PI, () => glazed(k, -3.311, 0.761, 2.256, 1.322, { lights: 3 }))
}

function atHome(origin: Vec2, angle: number, grade: number, paint: (k: Kit) => void) {
  return (k: Kit) => rigid(k, grade, () => k.at(origin[0], 0, origin[1], angle, () => paint(k)))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w677150656: atHome(cottage, cottageAngle, 7.617, (k) => walled(k, true)),
    w677150657: atHome(cottage, cottageAngle, 7.617, (k) => walled(k, false)),
    w211724292: atHome(eight, eightAngle, 7.699, setBack),
    w211724327: atHome(farmhouse, farmAngle, 7.65, musgrave),
  },
} satisfies Place
