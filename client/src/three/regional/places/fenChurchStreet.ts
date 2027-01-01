import { masonry, opening, panel, sash, stroke } from '../../blocks/botolphMasonry'
import { entrance } from '../../blocks/grantchesterCottages'
import { hip } from '../../blocks/pembrokeCourts'
import { climber } from '../../climber'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, stack } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import {
  aquila,
  aquilaYaw,
  corner,
  cornerYaw,
  corners,
  gate,
  gateYaw,
  pair,
  pairYaw,
  rectory,
  rectoryYaw,
  yard,
} from './plans/fenChurchStreet'

// Fen Ditton, west side of Church Street. Private houses throughout.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=18
const quarter = Math.PI / 2
const cream = 'paintedStock:#efdcb8'
const white = 'paintedStock:#f5f3e8'
const red = 'stock:#b97559:#7d492d:0.64'
const gault = 'stock:#c5b59a'
const clay = 'mossyClay:#74553e'
const slate = 'slate:#787e83'
const trim = '#e9e5d6'
const charcoal = '#343735'
const arch = '#cb8264'

// w211713404. The transomed first-floor casements sit above sash boxes.
// The pitched roof, hipped dormers, oval fanlight and five-bay layout
// are described in Historic England entry 1127431. Camera studies at
// https://www.geograph.org.uk/photo/4298472 and /photo/4293917.
function pediment(k: Kit) {
  entrance(k, 0, 0.078, '#6b3926')
  k.box(0, 2.243, 0.124, 1.19, 0.441, 0.26, trim)
  k.tri([-0.814, 2.405, 0.231], [0.814, 2.405, 0.231], [0, 2.945, 0.231], trim)
  for (const s of [-1, 1]) {
    k.box(s * 0.536, 1.051, 0.149, 0.142, 2.118, 0.251, trim)
    k.box(s * 0.542, 2.087, 0.207, 0.177, 0.163, 0.254, '#d6d1bb')
    k.box(s * 0.556, 2.429, 0.218, 0.218, 0.105, 0.269, trim)
    k.box(s * 0.411, 2.689, 0.224, 0.991, 0.108, 0.34, trim, 0, 0, -s * 0.581)
  }
  // Oval cut glass and the interlaced bars under the shallow hood.
  for (let j = 0; j < 24; j++) {
    const a = (Math.PI * j) / 12,
      b = (Math.PI * (j + 1)) / 12
    const x = 0.354 * Math.cos(a),
      y = 0.166 * Math.sin(a)
    k.tri(
      [0, 2.261, 0.26],
      [x, 2.261 + y, 0.26],
      [0.354 * Math.cos(b), 2.261 + 0.166 * Math.sin(b), 0.26],
      'glass:#544d3a'
    )
    const q = a + 1.564
    stroke(k, x, 2.261 + y, 0.354 * Math.cos(q), 2.261 + 0.166 * Math.sin(q), 0.277, 0.014, trim)
    stroke(k, x, 2.261 + y, 0.354 * Math.cos(b), 2.261 + 0.166 * Math.sin(b), 0.28, 0.023, '#c5b89e')
  }
  for (const s of [-1, 1]) stroke(k, -0.221, 2.261 + s * 0.111, 0.221, 2.261 - s * 0.111, 0.279, 0.02, trim)
}

function transom(k: Kit, x: number, y: number, w: number, h: number) {
  glazed(k, x, y, w, h, { lights: 2, transom: 0.715, glass: 'glass:#4a4743', frame: trim })
  for (const side of [-1, 1]) {
    panel(k, x + side * w * 0.25, y + h * 0.5, 0.054, 0.027, h - 0.095, trim)
  }
  for (let i = 1; i <= 3; i++) panel(k, x, y + h * 0.178 * i, 0.05, w - 0.085, 0.027, trim)
}

function mainRange(k: Kit) {
  const xs = [-4.417, -2.253, 0, 2.211, 4.456]
  // Set the body back to leave the jambs in relief.
  k.box(0, 2.894, -4.946, 12.342, 7.192, 9.524, red)
  const windows = xs.filter(Boolean).map((x) => opening(x, 1.004, 0.762, 2.601))
  masonry(k, 12.358, -0.66, 6.435, red, windows)
  for (const o of windows) {
    sash(k, o, '#4d4a46', false, o.x < 0 ? 0.134 : 0)
    k.box(o.x, 2.654, 0.026, 1.256, 0.123, 0.091, arch)
  }
  for (const x of xs) transom(k, x, 3.827, 1.103, 1.743)
  k.box(0, 3.12, 0.037, 12.392, 0.13, 0.109, 'stock:#925839')
  k.box(0, 3.011, 0.044, 12.377, 0.047, 0.103, '#805644')
  k.box(0, 5.888, 0.089, 12.607, 0.119, 0.234, '#cfbea0')
  k.box(0, 6.117, 0.112, 12.727, 0.148, 0.363, trim)
  for (let i = 0; i < 42; i++) k.box(-6.093 + i * 0.297, 6.003, 0.176, 0.126, 0.152, 0.171, trim)
  pediment(k)
  // The winter views show trained stems on the right of the entrance
  // and across the first painted wing. Keep the casements clear in leaf.
  climber(k, [
    [1.23, -0.143],
    [0.947, 1.147],
    [1.221, 1.886],
    [1.124, 2.563],
    [2.352, 3.127],
    [3.462, 3.274],
  ])
  climber(k, [
    [3.392, -0.11],
    [3.104, 1.654],
    [3.497, 2.445],
    [3.393, 3.318],
    [4.595, 3.651],
  ])
  k.at(0, 0, -4.858, 0, () =>
    pitched(k, {
      w: 6.174,
      d: 4.858,
      eaves: 6.409,
      ridge: 11.074,
      finish: clay,
      wall: red,
      verge: 0.083,
      over: 0.196,
      trim,
    })
  )
  for (const x of xs)
    k.at(x, 0, -0.396, 0, () => {
      k.box(0, 7.476, -0.726, 1.23, 1.336, 1.458, '#c8bea7')
      glazed(k, 0, 6.901, 1.121, 1.149, { lights: 4, transom: 0.52, frame: trim })
      k.box(0, 8.115, -0.791, 1.367, 0.117, 1.759, '#5d4533')
      k.at(0, 0, -0.953, quarter, () => hip(k, 2.247, 1.415, 8.174, 0.604, 'agedClay:#513d31', 0.792))
    })
  for (const s of [-1, 1]) {
    const top = s < 0 ? 11.887 : 12.528
    stack(k, s * 5.758, -4.864, 8.97, top, red, s < 0 ? 1 : 2)
    k.box(s * 5.766, (top + 8.812) / 2, -4.819, 0.999, top - 9.156, 0.931, red)
    k.box(s * 5.754, top - 0.179, -4.83, 1.104, 0.194, 1.046, 'stock:#ab7e55')
    k.cyl(s * 6.101, 3.03, 0.087, 0.042, 0.042, 6.376, 'metal:#4b443a', 7)
  }
  k.at(0, 0, -9.734, Math.PI, () => {
    for (const x of xs)
      for (const y of [0.746, 3.869]) glazed(k, x, y, 1.021, 1.676, { lights: 2, transom: 0.536 })
  })
}

function rectoryHouse(k: Kit) {
  k.at(rectory[0], 0, rectory[1], rectoryYaw, () => {
    k.at(12.862, 0, 0, 0, () => mainRange(k))
    // South wing retains the shallower projecting hip over the pair of
    // first-floor casements. The north range drops twice towards the hall.
    k.box(3.192, 1.836, -4.83, 6.989, 5.29, 9.65, cream)
    k.at(3.192, 0, -4.845, 0, () =>
      pitched(k, {
        w: 3.491,
        d: 4.82,
        eaves: 4.51,
        ridge: 8.094,
        finish: clay,
        wall: cream,
        hips: [3.097, 1.252],
        over: 0.173,
      })
    )
    k.at(4.977, 0, -1.658, quarter, () => hip(k, 3.721, 3.284, 4.438, 1.387, 'agedClay:#604132'))
    transom(k, 1.475, 2.631, 0.851, 1.56)
    for (const x of [4.569, 5.357]) transom(k, x, 2.631, 0.774, 1.56)
    glazed(k, 3.912, 0.628, 0.634, 1.058, { lights: 2, transom: 0.563 })
    k.at(-0.311, 0, -4.493, -quarter, () => {
      for (const x of [-2.547, 0.229, 2.38]) glazed(k, x, 2.506, 0.943, 1.411, { lights: 3, transom: 0.62 })
    })
    stack(k, 1.436, -4.883, 5.864, 8.466, gault, 1)
    k.box(21.448, 2.076, -4.95, 4.807, 5.484, 9.865, cream)
    k.at(21.418, 0, -4.963, quarter, () =>
      pitched(k, {
        w: 4.96,
        d: 2.381,
        eaves: 4.849,
        ridge: 7.203,
        finish: clay,
        wall: cream,
        hips: [1.875, 2.384],
        over: 0.129,
      })
    )
    transom(k, 21.338, 2.521, 0.963, 1.591)
    climber(k, [
      [19.694, -0.068],
      [20.021, 1.124],
      [19.762, 2.331],
      [20.684, 2.01],
      [21.407, 1.88],
    ])
    k.box(26.199, 1.692, -7.107, 4.942, 4.782, 10.975, cream)
    k.at(26.197, 0, -7.11, quarter, () =>
      pitched(k, {
        w: 5.433,
        d: 2.472,
        eaves: 4.141,
        ridge: 6.854,
        finish: clay,
        wall: cream,
        hips: [1.814, 2.027],
        over: 0.125,
      })
    )
    stack(k, 26.207, -9.247, 5.106, 7.334, gault, 1)
    k.at(26.189, 0, -1.585, 0, () => glazed(k, 0, 0.917, 1.181, 1.157, { transom: 0.641 }))
    // Slate-hung end wall and projecting flue visible above the hall.
    k.at(33.669, 0, -8.488, -0.219, () => {
      k.box(0, 1.604, 0, 10.608, 4.509, 6.134, cream)
      pitched(k, {
        w: 5.305,
        d: 3.067,
        eaves: 3.924,
        ridge: 6.69,
        finish: clay,
        wall: 'slate:#5b6165',
        over: 0.164,
      })
      k.at(0, 0, 3.084, 0, () => {
        for (const x of [-3.74, -0.768, 2.391]) glazed(k, x, 1.173, 1.242, 1.359, { lights: 3, transom: 0.653 })
      })
      stack(k, 5.301, 0.319, 0.109, 7.178, gault, 1)
      k.box(5.317, 3.772, 0.346, 0.811, 6.782, 0.699, gault)
    })
  })
}

function cornerHouse(k: Kit) {
  k.at(corner[0], 0, corner[1], cornerYaw, () => {
    // w211724305. Paired low ridges of the double-pile house. The gabled
    // porch and leaded lights are legible in the small appraisal image.
    k.box(9.922, 2.389, -3.964, 10.911, 6.141, 7.539, white)
    for (const z of [-1.978, -5.939])
      k.at(9.922, 0, z, 0, () =>
        pitched(k, { w: 5.456, d: 1.983, eaves: 5.462, ridge: 6.339, finish: slate, wall: white, over: 0.115 })
      )
    const windows = [-3.316, 3.237].flatMap((x) => [
      opening(x, 1.263, 0.744, 2.204),
      opening(x, 1.29, 3.118, 4.816),
    ])
    k.at(9.922, 0, 0, 0, () => {
      masonry(k, 10.91, -0.469, 5.444, white, windows)
      for (const o of windows) sash(k, o, '#475053', false, 0.085)
    })
    k.at(9.789, 0, 0.936, 0, () => {
      k.box(0, 2.376, -0.582, 2.269, 6.084, 1.164, white)
      k.at(0, 0, -1.274, quarter, () =>
        pitched(k, {
          w: 1.279,
          d: 1.132,
          eaves: 5.438,
          ridge: 6.348,
          finish: slate,
          wall: '#46685f',
          over: 0.134,
          trim: '#344535',
        })
      )
      houseDoor(k, 0, 0.111, '#244734', '#314838', false)
      for (const s of [-1, 1])
        glazed(k, s * 0.634, 0.114, 0.243, 1.901, { lights: 1, frame: '#29513f', transom: 0.644 })
      glazed(k, 0, 3.722, 0.422, 1.727, { lights: 2, transom: 0.679, frame: '#2f4a39' })
      for (let i = 0; i < 5; i++) panel(k, 0, 3.925 + i * 0.279, 0.065, 0.368, 0.017, '#426258')
      for (let i = -4; i <= 4; i++)
        k.box(
          i * 0.207,
          5.507 + (0.701 - Math.abs(i) * 0.153) / 2,
          0.031,
          0.028,
          0.791 - Math.abs(i) * 0.153,
          0.044,
          '#2a4334'
        )
    })
    for (const s of [-1, 1]) {
      stack(k, 9.87 + s * 5.293, -1.788, 4.81, 7.064, gault, 2)
      k.box(9.87 + s * 5.282, 2.482, -1.788, 0.937, 5.126, 0.705, white)
      k.cyl(9.92 + s * 5.362, 2.612, 0.038, 0.041, 0.041, 5.489, '#343735', 7)
    }
    k.box(2.252, 1.448, -3.974, 4.575, 3.968, 7.921, white)
    k.at(2.248, 0, -3.974, quarter, () =>
      pitched(k, {
        w: 3.981,
        d: 2.261,
        eaves: 3.451,
        ridge: 4.369,
        finish: slate,
        wall: white,
        hips: [2.016, 1.917],
        over: 0.129,
      })
    )
    glazed(k, 2.071, 1.079, 1.19, 1.345, { transom: 0.646 })
    k.box(17.403, 0.916, -7.088, 4.155, 2.94, 8.47, white)
    k.box(17.403, 2.438, -7.088, 4.247, 0.142, 8.546, '#7a7870')
    k.at(17.509, 0, -2.84, 0, () => {
      garageDoor(k, 0, 0.058, 2.804, '#e1e0dc')
      for (let i = -2; i <= 2; i++) panel(k, i * 0.516, 1.781, 0.093, 0.448, 0.304, 'glass:#535953')
    })
    k.at(9.889, 0, -7.748, Math.PI, () => {
      for (const x of [-3.294, 0, 3.226])
        for (const y of [0.738, 3.231]) glazed(k, x, y, 1.19, 1.498, { transom: 0.5 })
    })
  })
}

function lowRange(k: Kit, l: number, r: number, back: number, front: number, h: number, paint: string) {
  const x = (l + r) / 2,
    z = (front + back) / 2
  k.box(x, (h - 0.63) / 2, z, r - l, h + 0.63, front - back, paint)
  k.box(x, h + 0.013, z, r - l + 0.079, 0.143, front - back + 0.092, '#676763')
  k.box(x, h - 0.124, z, r - l + 0.104, 0.166, front - back + 0.112, '#d2cec0')
}

function flatPair(k: Kit, north: boolean) {
  // Nos. 7 and 9 share a party wall. Roof falls and heights are from
  // surface returns. Glazing follows the modest scale behind the hedge.
  k.at(pair[0], 0, pair[1], pairYaw, () => {
    if (!north) {
      lowRange(k, 0, 7.764, -8.725, 0, 2.872, 'stock:#d0b999')
      lowRange(k, -3.69, 0.835, -14.635, -2.698, 2.761, gault)
      k.at(-1.827, 0, -2.681, 0, () => garageDoor(k, 0, 0.139, 2.707, '#665b47'))
      k.at(-3.713, 0, -8.568, -quarter, () => {
        for (const x of [-3.839, -0.582, 3.434]) glazed(k, x, 1.05, 1.262, 0.966, { transom: 0.68 })
      })
    } else {
      lowRange(k, 7.771, 15.974, -8.969, -0.015, 2.871, 'stock:#cebca5')
      lowRange(k, 7.732, 12.955, -14.114, -8.963, 2.797, 'stock:#c1aa8b')
      k.at(15.992, 0, -4.334, quarter, () => {
        for (const x of [-2.235, 1.706]) glazed(k, x, 0.747, 1.719, 1.527, { transom: 0.685 })
      })
    }
    const door = north ? 13.052 : 4.208
    houseDoor(k, door, 0.157, north ? '#4d6459' : '#665545')
    k.box(door, 2.344, 0.242, 1.721, 0.094, 0.484, '#775c42')
    for (const x of north ? [9.936, 15.051] : [1.776, 6.363])
      glazed(k, x, 0.692, x === 15.051 ? 1.196 : 2.216, 1.47, { transom: 0.693, lights: 3, frame: trim })
    k.at(north ? 10.28 : -1.403, 0, north ? -14.135 : -14.652, Math.PI, () =>
      glazed(k, 0, 0.739, 2.619, 1.502, { transom: 0.64, lights: 3 })
    )
  })
}

function northHouse(k: Kit) {
  // w211724326. The old appraisal calls all three houses flat-roofed.
  // The later survey here shows a long pitched house with a lower link
  // and a separate, lower pitch on the east return.
  k.at(aquila[0], 0, aquila[1], aquilaYaw, () => {
    const stone = 'stock:#d4c3aa'
    k.box(5.457, 2.846, -14.204, 11.735, 6.763, 21.79, stone)
    k.at(5.457, 0, -14.281, quarter, () =>
      pitched(k, {
        w: 10.94,
        d: 5.866,
        eaves: 6.215,
        ridge: 8.553,
        finish: slate,
        wall: stone,
        hips: [3.057, 4.644],
        over: 0.229,
      })
    )
    lowRange(k, 0.011, 11.291, -3.36, 0, 3.31, white)
    lowRange(k, -2.743, -0.381, -12.397, -6.268, 3.331, gault)
    lowRange(k, 11.241, 14.576, -25.488, -18.665, 3.262, gault)
    houseDoor(k, 4.938, 0.093, '#576053')
    for (const x of [1.884, 8.746])
      glazed(k, x, 0.737, 2.56, 1.648, { lights: 3, frame: charcoal, transom: 0.73 })
    for (const x of [1.58, 5.314, 9.082])
      k.at(x, 0, -3.273, 0, () => glazed(k, 0, 4.002, 1.881, 1.472, { lights: 3, frame: charcoal }))
    for (const s of [-1, 1])
      k.at(s < 0 ? -0.424 : 11.337, 0, -14.276, s * quarter, () => {
        for (const x of [-7.914, -3.988, -0.024, 4.017, 8.021]) {
          glazed(k, x, 3.984, 1.792, 1.449, { frame: charcoal })
          if (Math.abs(x) > 4.071) glazed(k, x, 0.93, 1.632, 1.491, { transom: 0.741, frame: charcoal })
        }
      })
    k.box(18.94, 1.327, -25.878, 9.472, 4.026, 14.435, stone)
    k.at(18.94, 0, -25.878, quarter, () =>
      pitched(k, { w: 7.213, d: 4.738, eaves: 3.374, ridge: 5.216, finish: slate, wall: stone, over: 0.165 })
    )
    for (const x of [16.379, 20.884])
      k.at(x, 0, -33.114, Math.PI, () => glazed(k, 0, 0.946, 1.869, 1.311, { transom: 0.696, frame: charcoal }))
    k.at(23.711, 0, -25.882, quarter, () => {
      for (const x of [-4.491, 0.317, 4.792]) glazed(k, x, 1.228, 1.849, 1.037, { frame: charcoal })
    })
  })
}

function courtyard(k: Kit) {
  // The gate piers stand on separate footings. Leave the view of the
  // fanlight and pediment through the iron bars of the private gate.
  const stone = 'stone:#8e8b78'
  for (const p of corners)
    stand(k, p, gateYaw, () => {
      k.box(0, 1.163, 0, 0.647, 2.783, 0.647, 'stock:#beaa8d:#977350:0.27')
      k.box(0, 2.571, 0, 0.703, 0.086, 0.702, stone)
      k.cyl(0, 2.661, 0, 0.074, 0.158, 0.131, stone, 8)
      k.cyl(0, 2.794, 0, 0.172, 0.067, 0.152, stone, 10)
      k.cyl(0, 2.949, 0, 0.179, 0.16, 0.161, stone, 10)
      k.cyl(0, 3.051, 0, 0.062, 0.183, 0.128, stone, 10)
      k.cyl(0, 3.158, 0, 0.008, 0.079, 0.1, stone, 8)
    })
  stand(k, gate, gateYaw, () => {
    for (let j = -11; j <= 11; j++) {
      const x = j * 0.128,
        h = 1.798 + 0.358 * Math.pow(j / 11, 2)
      k.box(x, h / 2 + 0.107, 0, j % 11 === 0 ? 0.041 : 0.017, h, 0.027, charcoal)
      k.cyl(x, h + 0.142, 0, 0.002, 0.028, 0.088, charcoal, 5)
    }
    for (const y of [0.213, 0.408, 1.427, 1.774]) k.box(0, y, 0, 2.942, 0.033, 0.047, charcoal)
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    courtyard(k)
  },
  homes: {
    w211713404: (k) => rigid(k, 6.46, () => rectoryHouse(k)),
    w211724305: (k) => rigid(k, 7.027, () => cornerHouse(k)),
    w800526294: (k) => rigid(k, 7.416, () => flatPair(k, false)),
    w800526295: (k) => rigid(k, 7.416, () => flatPair(k, true)),
    w211724326: (k) => rigid(k, 7.403, () => northHouse(k)),
  },
} satisfies Place
