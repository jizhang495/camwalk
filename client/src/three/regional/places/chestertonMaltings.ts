import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { rooflight } from '../defrevilleParts'
import type { Place } from '../placePainters'
import { glazed, pitched, sheet, pave, shrub } from '../placeParts'
import { closedCafe } from '../chestertonRooms'
import { cottage, maltings, pair, shop, front, yard, bollard } from './plans/chestertonMaltings'

// Bell's Corn Depot, now The Maltings. The 2006 planning report gives
// a 7.3 m ridge over two long wings. The 2022 appraisal confirms the
// segmental heads and the difference between the old and new roofs.
// https://democracy.cambridge.gov.uk/Data/Planning/20060329/Agenda/Item%204.4%20-%20060162FUL%2041%20High%20Street%20East%20Chesterton.pdf
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=17
const old = 'stock:#fffded:#bbad92:0.56'
const brick = 'stock:#fff8e0:#baae99:0.38'
const patches = 'stock:#d79978:#bcaa91:0.58'
const arch = 'stock:#fff8e7'
const white = 'enamel:#e4e3d5'
const glass = 'glass:#636f72'
const blue = 'enamel:#6b7976'
const blueGrey = 'slate:#534f53'
const stone = 'portland:#e3dcc8'
const iron = 'metal:#282628'
const clay = 'agedClay:#745444'

function drain(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2 - 0.132, 0.064, 0.055, 0.055, h + 0.12, iron, 8)
  for (const y of [0.286, h * 0.45, h - 0.4]) k.cyl(x, y, 0.064, 0.064, 0.064, 0.044, iron, 8)
}

// White paired casements with a shallow segmental lintel. The flat
// individual panes meet a painted, arched head below the brick voussoirs.
function opening(k: Kit, x: number, y: number, w = 1.328, h = 1.175) {
  glazed(k, x, y, w, h, { frame: white, glass, lights: 2, sill: '' })
  k.box(x, y - 0.06, 0.053, w + 0.238, 0.116, 0.234, stone)
  const rise = w * 0.072
  for (let i = 0; i < 7; i++) {
    const t = (i - 3) / 3.5
    const angle = -Math.atan((4 * rise * t) / w)
    const level = y + h + rise * (1 - t * t)
    k.box(x + (t * w) / 2, level - 0.074, 0.015, w * 0.146, 0.15, 0.028, white)
    k.box(x + t * w * 0.54, level + 0.099, 0.029, w * 0.15, 0.206, 0.089, arch, 0, 0, angle)
  }
}

// Modern doors share a dark canopy over alternate pairs. The side
// lights use the same low white kicked panels as the public sale photo.
function entrance(k: Kit, x: number, double = true) {
  const w = double ? 4.735 : 2.519
  k.box(x, 2.42, 0.33, w, 0.227, 0.763, iron)
  k.box(x, 0.032, 0.126, w - 0.4, 0.066, 0.382, stone)
  for (const s of double ? [-1, 1] : [1]) {
    const u = x + (double ? 0.712 : -0.469) * s
    const v = u + s * 0.779
    k.box(u, 1.172, 0.018, 1.11, 2.331, 0.09, white)
    k.box(u, 1.17, 0.068, 0.946, 2.162, 0.024, blue)
    k.box(u, 1.121, 0.088, 0.277, 0.056, 0.029, iron)
    k.box(u + s * 0.362, 1.014, 0.112, 0.12, 0.032, 0.091, white)
    k.box(v, 1.172, 0.038, 0.589, 2.301, 0.062, white)
    panel(k, v, 1.476, 0.08, 0.467, 1.612, '#637976')
    panel(k, v, 0.333, 0.08, 0.469, 0.473, '#95a19c')
    if (s === 1) k.box(u - s * 0.7, 1.777, 0.093, 0.12, 0.247, 0.12, iron)
  }
}

// Both ridges meet along one mitre. Four roof planes share the same
// valley above the courtyard instead of overlapping two gabled volumes.
const eaves = 5.184,
  ridge = 7.3
const turn = 23.736,
  outside = 30.224,
  far = 32.97,
  depth = 7.337
const peakX = (turn + outside) / 2,
  peakZ = -depth / 2
function rangeRoof(k: Kit) {
  const high: [number, number, number] = [peakX, ridge, peakZ]
  const left: [number, number, number] = [0, ridge, peakZ]
  const near: [number, number, number] = [peakX, ridge, far]
  sheet(k, [[0, eaves, 0], [turn, eaves, 0], high, left], clay)
  sheet(k, [[outside, eaves, -depth], [0, eaves, -depth], left, high], clay)
  sheet(k, [[turn, eaves, 0], [turn, eaves, far], near, high], clay)
  sheet(k, [[outside, eaves, far], [outside, eaves, -depth], high, near], clay)
  for (const end of [near, left]) k.rod(...high, ...end, 0.089, clay)
  for (const [a, b] of [
    [
      [0, 0],
      [turn, 0],
    ],
    [
      [turn, 0],
      [turn, far],
    ],
    [
      [outside, far],
      [outside, -depth],
    ],
    [
      [outside, -depth],
      [0, -depth],
    ],
  ])
    k.rod(a[0], eaves, a[1], b[0], eaves, b[1], 0.084, iron)
  sheet(k, [[0, eaves, -depth], [0, eaves, 0], left], old)
  sheet(k, [[turn, eaves, far], [outside, eaves, far], near], old)
  for (const u of [7.035, 11.644, 18.994, 21.246])
    rooflight(k, u, 6.372, 2.046, 0, Math.atan2(ridge - eaves, -peakZ), 0.829, 1.167)
  k.at(turn, 0, 0, -Math.PI / 2, () => {
    const pitch = Math.atan2(ridge - eaves, peakX - turn)
    for (const u of [2.698, 4.516, 8.702, 13.266, 16.121, 20.99, 26.6, 29.834]) {
      const small = u < 5
      rooflight(
        k,
        u,
        small ? 6.565 : 6.253,
        small ? 2.073 : 1.589,
        0,
        pitch,
        small ? 0.662 : 0.816,
        small ? 0.923 : 1.116
      )
    }
  })
}
function bracket(k: Kit, x: number) {
  k.rod(x, 4.628, 0.097, x, 4.628, 1.115, 0.048, iron)
  k.rod(x, 3.694, 0.094, x, 4.59, 0.951, 0.032, iron)
  k.rod(x, 3.617, 0.094, x, 4.884, 0.094, 0.061, iron)
  k.cyl(x, 4.562, 1.092, 0.089, 0.076, 0.128, iron, 8)
}
function range(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = maltings
  k.at(x, 0, z, yaw, () => {
    k.box(outside / 2, 2.284, -depth / 2, outside, 5.813, depth, old)
    k.box(peakX, 2.284, far / 2, outside - turn, 5.813, far, old)
    rangeRoof(k)
    // Rear row, behind the detached cottage. The two narrow openings
    // above the entrances retain their original unequal spacing.
    for (const u of [1.92, 5.799, 8.219, 12.837, 19.246, 21.613]) opening(k, u, 3.302)
    for (const u of [1.989, 5.922, 21.611]) opening(k, u, 0.703)
    entrance(k, 8.616)
    opening(k, 12.249, 0.69, 1.108)
    bracket(k, 16.196)
    k.box(16.606, 1.114, 0.033, 1.124, 2.228, 0.112, white)
    k.at(16.606, 0, 0.093, 0, () =>
      glazed(k, 0, 0.601, 0.994, 1.449, { lights: 1, frame: white, glass, sill: '' })
    )

    for (const u of [0.246, 5.17, 11.147, 16.014, 23.441]) drain(k, u, eaves)
    k.at(turn, 0, 0, -Math.PI / 2, () => {
      // Patches of red brick survive below sill height at No. 6.
      k.box(9.624, 0.843, 0.003, 5.032, 1.781, 0.023, patches)
      k.box(8.05, 1.315, 0.006, 1.255, 1.232, 0.023, patches)
      for (const u of [2.534, 9.224, 13.212, 16.143, 20.996, 25.687, 29.816]) opening(k, u, 3.353)
      opening(k, 9.224, 0.693)
      for (const u of [13.215, 20.939, 29.824]) opening(k, u, 0.691)
      entrance(k, 3.311)
      entrance(k, 16.872)
      entrance(k, 24.682, false)
      for (const u of [0.127, 11.061, 19.793, 27.628, 32.761]) drain(k, u, eaves)
    })
    k.at(peakX, 0, far, 0, () => {
      opening(k, 0, 3.259, 1.568)
      glazed(k, 0, 0.091, 1.619, 2.27, { lights: 2, frame: white, glass, transom: 0.742, sill: '' })
    })
  })
}

// The front bay rises through two storeys directly below the oculus.
// Each face carries a separate window, white cheek and continuous sill.
function bay(k: Kit) {
  const points = [
    [-1.509, 0],
    [-0.914, 0.715],
    [0.914, 0.715],
    [1.509, 0],
  ]
  const cap = 4.925
  k.box(0, 2.193, 0.319, 1.833, 5.476, 0.644, brick)
  for (let i = 0; i < 3; i++) {
    const [x, z] = points[i],
      [u, v] = points[i + 1],
      w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      k.box(0, 2.213, -0.084, w + 0.023, 5.441, 0.168, brick)
      for (const [low, h] of [
        [0.716, 1.542],
        [3.331, 1.296],
      ]) {
        glazed(k, 0, low, w - 0.054, h, { lights: i === 1 ? 2 : 1, frame: white, sill: '', glass })
        k.box(0, low - 0.061, 0.045, w + 0.117, 0.134, 0.136, stone)
        k.box(0, low + h + 0.057, 0.033, w + 0.042, 0.118, 0.098, white)
      }
      k.box(0, cap - 0.083, 0.076, w + 0.168, 0.198, 0.179, iron)
    })
    sheet(
      k,
      [
        [x * 1.082, cap, z * 1.095],
        [u * 1.082, cap, v * 1.095],
        [0, 5.672, 0],
      ],
      blueGrey
    )
  }
}

function roundel(k: Kit, x: number, y: number) {
  const n = 18,
    r = 0.519
  function vertex(i: number, scale = 1): [number, number, number] {
    const a = (i * 2 * Math.PI) / n
    return [x + Math.cos(a) * r * scale, y + Math.sin(a) * r * scale, 0.029]
  }
  for (let i = 0; i < n; i++) {
    sheet(k, [vertex(i), vertex(i + 1), [x, y, 0.026]], glass)
    k.rod(...vertex(i), ...vertex(i + 1), 0.044, white)
    k.rod(...vertex(i, 1.22), ...vertex(i + 1, 1.22), 0.078, brick)
  }
  for (const i of [-1, 0, 1]) k.box(x + i * 0.203, y, 0.055, 0.022, i === 0 ? 1.011 : 0.907, 0.023, white)
}

function house(k: Kit) {
  const {
      origin: [x, z],
      yaw,
    } = cottage,
    w = 6.027,
    d = 13.052,
    h = 5.46
  k.at(x, 0, z, yaw, () => {
    k.box(w / 2, 2.42, -d / 2, w, 6.106, d, brick)
    k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
      pitched(k, {
        w: d / 2,
        d: w / 2,
        eaves: h,
        ridge: 8.218,
        wall: brick,
        finish: blueGrey,
        trim: iron,
        over: 0.115,
        verge: 0.04,
      })
    )
    k.at(w / 2, 0, 0, 0, () => bay(k))
    roundel(k, w / 2, 6.474)
    k.at(w, 0, 0, Math.PI / 2, () => {
      k.box(d / 2, 2.636, 0.009, d, 0.265, 0.054, patches)
      for (const u of [2.558, 7.83, 11.446]) {
        opening(k, u, 4.089, 1.301, 0.851)
        glazed(k, u, 3.174, 1.301, 0.816, {
          lights: 1,
          sill: '',
          frame: 'metal:#696e73',
          glass: 'glass:#585c64',
        })
      }
      opening(k, 2.529, 1.486, 1.335, 0.598)
      opening(k, 6.329, 0.933, 1.216, 1.157)
      entrance(k, 8.486, false)
      opening(k, 11.458, 0.948, 1.245, 1.18)
      for (const u of [0.194, d - 0.153]) drain(k, u, h)
      for (const u of [3.923, 9.875]) rooflight(k, u, 6.888, 1.518, 0, Math.atan2(2.758, w / 2), 0.756, 0.962)
    })
    k.at(w / 2, 0, -d, Math.PI, () => {
      glazed(k, 0, 0.177, 3.171, 2.144, { lights: 3, frame: white })
      for (const u of [-1.385, 1.385]) opening(k, u, 3.314)
    })
  })
}

// Nos. 37 and 39 predate the conversion of the depot. They were joined
// in 2018. The café at No. 39 closed in 2026. Its domestic bay and
// sash divisions remain, with no open doorway or tables on the path.
// https://capturingcambridge.org/chesterton-2/high-street-chesterton-2/37-39-high-street-chesterton/
const basalt = 'enamel:#33323d'
const buff = 'mixedStock:#ffffe9:#aaa089:0.61'
const frames = 'enamel:#ebe8dd'

function bayLight(k: Kit, w: number, clear: boolean) {
  k.box(0, 0.112, 0, w + 0.021, 1.224, 0.187, basalt)
  k.box(0, 2.573, 0, w + 0.021, 0.438, 0.191, basalt)
  k.box(0, 2.743, 0.029, w + 0.099, 0.117, 0.274, iron)
  for (const s of [-1, 1]) {
    k.box(s * (w * 0.5 - 0.051), 1.56, 0, 0.124, 1.826, 0.197, basalt)
    k.box(s * (w * 0.5 - 0.046), 2.389, 0.021, 0.221, 0.075, 0.277, basalt)
    k.box(s * (w * 0.5 - 0.098), 1.543, 0.033, 0.057, 1.688, 0.079, frames)
  }
  for (const y of [0.711, 1.522, 2.356]) k.box(0, y, 0.034, w - 0.191, 0.052, 0.075, frames)
  if (clear) panel(k, 0, 1.538, 0, w - 0.173, 1.696, 'plateGlass:#a1b7be')
  else {
    panel(k, 0, 1.538, 0, w - 0.173, 1.696, '#798385')
    for (let j = 0; j < 8; j++) panel(k, 0, 1.611 + j * 0.09, 0.003, w - 0.191, 0.054, '#b4b9ae')
  }
}

function cafeBay(k: Kit, clear: boolean) {
  const points = [
    [-1.257, 0],
    [-0.603, 0.681],
    [0.603, 0.681],
    [1.257, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [x, z] = points[i],
      [u, v] = points[i + 1],
      w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => bayLight(k, w, clear))
    sheet(
      k,
      [
        [x * 1.121, 2.777, z * 1.207],
        [u * 1.121, 2.777, v * 1.207],
        [0, 3.114, 0],
      ],
      blueGrey
    )
    k.rod(x * 1.121, 2.777, z * 1.207, 0, 3.114, 0, 0.029, iron)
  }
  if (clear) {
    k.box(0, 0.653, 0.289, 2.048, 0.11, 0.539, basalt)
    k.box(0, 2.63, 0.262, 2.013, 0.185, 0.524, basalt)
  }
}

function formerCafe(k: Kit) {
  const {
    origin: [x, z],
    yaw,
  } = pair
  const w = 8.4,
    d = 7.96,
    h = 5.581,
    top = 7.753
  k.at(x, 0, z, yaw, () => {
    // The eastern bay opens into the lined room. The two jambs end at
    // its edges, with a thin sill wall below and full masonry overhead.
    k.box(w * 0.5, 2.457, (-d - 4.53) * 0.5, w, 6.252, d - 4.53, buff)
    k.box(w * 0.25, 2.455, -2.266, w * 0.5, 6.248, 4.532, buff)
    k.box(w * 0.75, (h + 2.748) * 0.5, -2.266, w * 0.5, h - 2.748, 4.532, buff)
    k.box(w * 0.75, -0.038, -0.11, w * 0.5, 1.317, 0.22, buff)
    for (const at of [4.601, 7.999]) k.box(at, 1.69, -2.266, 0.802, 2.334, 4.532, buff)
    k.at(5.013, 0, -0.012, 0, () => closedCafe(k, 2.574, 2.641))
    k.at(w * 0.5, 0, -d * 0.5, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: h,
        ridge: top,
        wall: buff,
        finish: blueGrey,
        trim: iron,
        over: 0.153,
        verge: 0.017,
      })
    )
    for (const cafe of [false, true]) {
      const x = cafe ? 6.302 : 2.098
      k.at(x, 0, 0, 0, () => cafeBay(k, cafe))
      k.box(x, 3.58, 0.043, 2.097, 0.111, 0.264, basalt)
      k.box(x, 5.112, 0.034, 2.16, 0.226, 0.238, basalt)
      for (const side of [-1, 1]) {
        const u = x + side * 0.476
        glazed(k, u, 3.661, 0.839, 1.387, { lights: 1, frame: frames, transom: 0.494, sill: '', glass })
        k.box(u, 3.661, 0.119, 0.801, 0.13, 0.207, iron)
        k.box(u, 3.733, 0.119, 0.726, 0.101, 0.159, '#495336')
      }
      for (const side of [-1, 0, 1]) k.box(x + side * 0.943, 4.324, 0.058, 0.139, 1.555, 0.154, basalt)
    }
    drain(k, 4.199, h)
    k.at(0, 0, 0, -Math.PI / 2, () => {
      glazed(k, -1.027, 3.863, 1.079, 0.663, { lights: 1, frame: frames, glass })
      glazed(k, -5.314, 3.661, 0.639, 1.088, { lights: 1, frame: frames, transom: 0.48, glass })
    })
    // Slender gable stacks, four clay pots in a line at each end.
    for (const side of [-1, 1]) {
      const u = w / 2 + side * (w / 2 - 0.311)
      k.box(u, 7.339, -d * 0.5, 0.632, 2.493, 1.154, buff)
      for (const y of [8.354, 8.459]) k.box(u, y, -d * 0.5, 0.749, 0.081, 1.277, buff)
      for (let i = 0; i < 4; i++)
        k.cyl(u, 8.769, -d * 0.5 + (i - 1.5) * 0.275, 0.109, 0.124, 0.408, 'plainClay:#b18163', 8)
    }
    k.box(w / 2, 2.341, -11.013, w, 5.891, 6.112, buff)
    k.at(w / 2, 0, -11.013, 0, () =>
      pitched(k, {
        w: w * 0.5,
        d: 3.061,
        eaves: 5.27,
        ridge: 6.647,
        wall: buff,
        finish: blueGrey,
        trim: iron,
        over: 0.109,
        verge: 0.032,
      })
    )
    k.at(w, 0, -2.684, Math.PI / 2, () => {
      k.box(0, 1.132, 0.012, 1.098, 2.264, 0.11, basalt)
      k.box(0, 1.553, 0.079, 0.737, 1.051, 0.027, glass)
      k.box(-0.388, 1.158, 0.109, 0.048, 0.295, 0.04, iron)
    })
    k.at(w * 0.5, 0, -14.076, Math.PI, () => {
      glazed(k, 0, 0.11, 3.671, 2.231, { lights: 3, frame: frames })
      for (const s of [-1, 1]) glazed(k, s * 1.913, 3.34, 1.32, 1.338, { lights: 2, frame: frames })
    })
    shed(k)
  })
}

function shed(k: Kit) {
  const oak = 'weatheredOak:#987c65'
  k.at(0, 0, -4.607, -Math.PI / 2, () => {
    k.box(0, 0.766, 0.779, 4.148, 2.31, 1.558, oak)
    sheet(
      k,
      [
        [-2.177, 2.746, 0],
        [2.177, 2.746, 0],
        [2.177, 1.918, 1.667],
        [-2.177, 1.918, 1.667],
      ],
      'metal:#6a6562'
    )
    for (const s of [-1, 1])
      sheet(
        k,
        [
          [s * 2.075, 1.884, 0],
          [s * 2.075, 1.884, 1.578],
          [s * 2.075, 2.742, 0],
        ],
        basalt
      )
    for (let j = 0; j < 11; j++) {
      const x = (j - 5) * 0.39
      k.rod(x, 2.755, 0.057, x, 1.922, 1.682, 0.015, iron)
      k.box(0, 0.095 + j * 0.169, 1.56, 4.179, 0.019, 0.041, '#674e3b')
    }
    for (const x of [-2.043, -0.012, 2.043]) k.box(x, 0.952, 1.592, 0.085, 2.052, 0.074, oak)
    k.at(0, 0, 1.561, 0, () => drain(k, 1.983, 1.886))
  })
}

function garden(k: Kit) {
  // The narrow planting strip in front of No. 37 ends at the party
  // line. The footway outside the former café is unobstructed.
  pave(k, [shop(0, 0.014), shop(8.399, 0.014), shop(8.399, 1.682), shop(0, 1.682)], -0.018, 'aggregate:#917b69')
  for (let j = 0; j < 13; j++) {
    const x = 0.158 + j * 0.309
    shrub(k, ...shop(x, 1.113), 0.852 + 0.092 * Math.sin(j * 1.314), '#465938')
  }
}

// The front wall, gate piers and shallow roof are visible together
// in Fig. 26 of the conservation appraisal. The survey roof pixels are
// displaced from that camera by a few metres. Keep the drive clear.
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2017%20-%20CHESTERTON%20CONSERVATION%20AREA%20APPRAISAL_2.pdf#page=24
function enclosure(k: Kit) {
  const [x, z] = front(16.563, 0.199)
  const stoneCap = 'portland:#d9cdb3'
  terrain(k, () =>
    k.at(x, 0, z, cottage.yaw, () => {
      k.box(0, 0.948, 0, 4.298, 2.472, 3.238, brick)
      k.box(0, 2.261, 0, 4.618, 0.144, 3.54, iron, 0.062)
      k.box(3.146, 0.714, 1.594, 1.796, 1.688, 0.26, brick)
      k.box(3.146, 1.578, 1.594, 1.838, 0.091, 0.329, stoneCap)
      for (const [u, v] of [
        [-2.143, -1.532],
        [-2.143, -0.162],
        [-2.143, 1.539],
        [2.103, 1.539],
        [3.924, 1.539],
      ]) {
        const h = u > 3 ? 1.917 : 2.387
        k.box(u, h / 2 - 0.1, v, 0.403, h + 0.2, 0.444, brick)
        k.box(u, h, v, 0.49, 0.072, 0.512, stoneCap)
        k.box(u, h + 0.061, v, 0.381, 0.066, 0.419, stoneCap)
      }
      for (const v of [-0.869, 0.686]) {
        k.box(-2.167, 0.86, v, 0.068, 2.196, 1.062, 'weatheredOak:#96684a')
        for (let i = 0; i < 6; i++) k.box(-2.208, 0.973, v + (i - 2.5) * 0.149, 0.023, 1.909, 0.013, '#704e3d')
      }
      for (const u of [-2.021, -0.936, 0.197, 1.995]) k.box(u, 1.016, 1.68, 0.068, 2.217, 0.091, iron)
      k.box(-1.774, 1.476, 1.641, 0.515, 0.277, 0.068, iron)
      for (let i = 0; i < 2; i++) panel(k, -1.774, 1.508 - i * 0.069, 1.68, 0.33 - i * 0.063, 0.026, '#ae9f87')
    })
  )
}

function verge(k: Kit) {
  pave(
    k,
    [front(6.054, -13.117), front(10.67, -13.117), front(10.23, 0.809), front(6.054, 0.835)],
    -0.016,
    'aggregate:#ae9678'
  )
  for (const x of [0.594, 1.54, 4.723, 5.428]) shrub(k, ...front(x, 0.429), 0.467, '#4b6133')
}

function court(k: Kit) {
  // Paired paths seen from the 2023 and 2024 listings. Leave the
  // service drive and the strip of lawn under the patched wall clear.
  for (const u of [2.535, 4.028]) {
    pave(
      k,
      [yard(23.76, u - 0.538), yard(23.76, u + 0.538), yard(18.46, u + 0.538), yard(18.46, u - 0.538)],
      -0.017,
      'stone:#a69e8f'
    )
  }
  pave(
    k,
    [yard(17.721, 0.036), yard(18.53, 0.036), yard(18.53, 4.567), yard(17.721, 4.567)],
    -0.017,
    'stone:#b3ac9f'
  )
  terrain(k, () =>
    k.at(bollard[0], 0, bollard[1], maltings.yaw, () => {
      k.cyl(0, 0.267, 0, 0.077, 0.083, 0.8, 'metal:#686461', 9)
      for (let i = 0; i < 4; i++) k.cyl(0, 0.697 + 0.036 * i, 0, 0.083, 0.083, 0.021, 'metal:#bfb9ad', 9)
      k.cyl(0, 0.837, 0, 0.046, 0.08, 0.074, 'metal:#aea99d', 9)
    })
  )
}

export default {
  homes: {
    w131306512: range,
    w131306531: house,
    w131306522: formerCafe,
  },
  *paint(k) {
    garden(k)
    yield
    enclosure(k)
    verge(k)
    yield
    court(k)
  },
} satisfies Place
