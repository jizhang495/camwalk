import { BufferGeometry, Float32BufferAttribute, Matrix4 } from 'three'
import { stamp, type Kit } from '../kit'

// Nicholl's four recumbent lions. The two postures differ in which paw
// passes over the other. Each flight reuses the pair with the original
// footprint and a continuous stone grain across the sculpted faces.
// https://commons.wikimedia.org/wiki/File:Fitzwilliam_Museum,_Cambridge.jpg
// https://historyworks-media-01.s3.amazonaws.com/media/uploads/the_lions_at_the_fitzwilliam_museum_laminate.pdf
let left: BufferGeometry | undefined
let right: BufferGeometry | undefined
export function lion(k: Kit, side: number) {
  const shape = side < 0 ? (left ??= sculpture(-1)) : (right ??= sculpture(1))
  stamp(k, shape, new Matrix4(), 'tooledStone:#989a98')
}

const stone = 1
const worn = 0.82
const fold = 0.59
const deep = 0.26
type Section = [x: number, y: number, z: number, width: number, depth: number]

function sculpture(side: number) {
  // Share vertices along each fold for soft normals. The joins between the
  // muzzle, ruff and limbs are undercuts and keep separate normals.
  const positions: number[] = []
  const indices: number[] = []
  const uv: number[] = []
  const colours: number[] = []
  function point(x: number, y: number, z: number, tint: number) {
    const light = tint * (1 + 0.072 * Math.sin(27 * x + 17 * z) * Math.cos(31 * y - 13 * z))
    colours.push(light, light, light)
    uv.push(x + 0.28 * z, y + 0.33 * z)
    return positions.push(x, y, z) / 3 - 1
  }
  function join(low: number[], high: number[], closed = true) {
    if (!low.length) return
    const n = Math.max(low.length, high.length)
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n
      if (high.length === 1) indices.push(low[i], low[j], high[0])
      else if (low.length === 1) indices.push(low[0], high[j], high[i])
      else indices.push(low[i], low[j], high[i], low[j], high[j], high[i])
    }
  }
  // Half sections in millimetres from the centre seam through the nose,
  // eye and temple. Mirror them into a single sheet from chin to forehead.
  const xs = [0, 0.19, 0.34, 0.5, 0.68, 1]
  let previous: number[] = []
  function row(width: number, tints: number[], ...yz: number[]) {
    const next = Array.from({ length: 11 }, (_, i) => {
      const j = Math.abs(i - 5)
      const x = Math.sign(i - 5) * width * xs[j]
      return point(x / 1000, yz[2 * j] / 1000, yz[2 * j + 1] / 1000, tints[j] ?? tints[tints.length - 1])
    })
    join(previous, next, false)
    previous = next
  }
  // Lower jaw, turned lip and the narrow recess under the whisker pads.
  row(174, [fold], 565, 221, 568, 212, 571, 210, 577, 201, 585, 175, 606, 116)
  row(195, [worn], 604, 405, 610, 396, 624, 382, 640, 361, 646, 302, 653, 127)
  row(213, [stone], 678, 464, 677, 459, 679, 454, 681, 429, 680, 358, 699, 124)
  row(222, [worn], 724, 456, 721, 454, 716, 446, 715, 429, 714, 374, 736, 132)
  row(225, [deep, deep, fold, worn], 737, 416, 733, 418, 732, 425, 728, 433, 745, 394, 782, 137)
  row(232, [deep, deep, fold, worn], 786, 428, 776, 434, 761, 439, 741, 444, 773, 402, 809, 125)
  // Split muzzle. The curved pads stand proud of the narrow nostrils.
  row(255, [fold, worn], 799, 482, 790, 508, 774, 512, 757, 475, 797, 403, 851, 126)
  row(266, [worn, stone, stone, worn], 849, 517, 838, 536, 824, 538, 831, 502, 868, 426, 895, 126)
  row(274, [fold, worn, stone, worn], 910, 533, 909, 546, 902, 531, 900, 491, 931, 423, 942, 135)
  row(281, [deep, deep, worn], 941, 575, 953, 566, 959, 516, 957, 465, 978, 416, 987, 132)
  row(287, [fold, fold, worn], 981, 573, 984, 558, 977, 497, 998, 453, 1012, 415, 1036, 126)
  // The sockets sit behind the bridge and rise slightly towards the ears.
  row(298, [stone, stone, worn], 1070, 488, 1066, 479, 1059, 443, 1077, 421, 1102, 396, 1119, 132)
  row(298, [stone, worn, worn, fold, worn], 1094, 473, 1092, 457, 1092, 421, 1104, 406, 1127, 389, 1154, 127)
  row(296, [worn, worn, fold, deep, fold], 1121, 462, 1120, 443, 1107, 417, 1125, 413, 1137, 378, 1191, 125)
  row(295, [worn, worn, worn, fold, worn], 1154, 449, 1149, 440, 1137, 434, 1155, 428, 1154, 393, 1235, 102)
  row(290, [stone], 1193, 437, 1191, 448, 1195, 446, 1202, 433, 1199, 396, 1283, 83)
  row(278, [worn], 1251, 423, 1249, 428, 1253, 410, 1265, 387, 1269, 340, 1328, 63)
  row(246, [stone], 1321, 393, 1320, 387, 1319, 372, 1330, 330, 1341, 269, 1359, 35)
  row(215, [worn], 1380, 326, 1387, 310, 1389, 294, 1392, 252, 1391, 201, 1398, 22)
  row(196, [fold], 1446, 69, 1445, 64, 1440, 48, 1431, 25, 1425, 6, 1419, -64)

  // Concentrate the folds on the visible half of the mane. Bend the locks
  // out over the cheekbones and back beneath the jaw, down to the paws.
  previous = []
  for (const [y, z, width, depth, bend] of [
    [0.023, -0.129, 0.467, 0.284, -0.22],
    [0.236, -0.042, 0.558, 0.346, -0.06],
    [0.383, -0.005, 0.626, 0.421, 0.27],
    [0.568, -0.045, 0.641, 0.466, 0.1],
    [0.762, -0.068, 0.656, 0.484, -0.21],
    [0.935, -0.077, 0.639, 0.489, -0.29],
    [1.136, -0.081, 0.609, 0.485, 0.03],
    [1.298, -0.077, 0.54, 0.457, 0.21],
    [1.435, -0.073, 0.454, 0.436, 0.14],
    [1.553, -0.069, 0.283, 0.352, -0.13],
    [1.624, -0.073, 0, 0, 0],
  ]) {
    const ring = Array.from({ length: width ? 30 : 1 }, (_, i) => {
      const t = (i * Math.PI) / 15
      const a = t + (bend - 0.4) * Math.sin(t) + 0.04 * Math.sin(5 * t)
      const r = i % 2 ? 0.83 : 1
      const under = y > 0.6 && y < 1.4 ? Math.max(0, 1 - 2.4 * Math.abs(Math.sin(a))) : 0
      const h = y + width * 0.09 * Math.cos(7 * t + 3 * bend)
      const d = depth * r * (1 - 0.28 * under)
      return point(width * r * Math.sin(a), h, z + d * Math.cos(a), i % 2 ? fold : worn)
    })
    join(previous, ring)
    previous = ring
  }

  // The body and ears use horizontal sections. Turn them on their sides
  // along the forearms so the elbows rest on the coping beneath the ruff.
  function round(sections: Section[], count: number, arm = 0) {
    let last: number[] = []
    for (const [x, y, z, w, d] of sections) {
      const ring = Array.from({ length: w ? count : 1 }, (_, i) => {
        const a = (2 * Math.PI * i) / count
        const u = w * Math.sin(a)
        const h = y + arm * u
        return point(x + (arm ? 0 : u), h, z + d * Math.cos(a), h < 0.05 ? fold : worn)
      })
      join(last, ring)
      last = ring
    }
  }
  round(
    [
      [0, -0.035, -0.62, 0.46, 0.77],
      [0, 0.209, -0.59, 0.52, 0.81],
      [0, 0.618, -0.55, 0.483, 0.722],
      [0, 0.846, -0.28, 0.402, 0.45],
      [0, 0.958, -0.22, 0, 0],
    ],
    9
  )
  for (const s of [-1, 1]) {
    round(
      [
        [s * 0.291, 1.216, 0.148, 0.094, 0.093],
        [s * 0.314, 1.338, 0.215, 0.097, 0.097],
        [s * 0.327, 1.397, 0.173, 0.082, 0.072],
        [s * 0.311, 1.427, 0.093, 0, 0],
      ],
      6
    )
    const p = side * s
    const lift = s > 0 ? 0.086 : 0
    round(
      [
        [p * 0.543, 0.122, 0.023, 0, 0],
        [p * 0.49, 0.119, 0.023, 0.144, 0.167],
        [p * 0.376, 0.157, 0.132, 0.18, 0.215],
        [p * 0.201, 0.156 + lift, 0.222, 0.147, 0.166],
        [p * 0.004, 0.136 + lift, 0.278, 0.13, 0.155],
        [-p * 0.178, 0.111, 0.323, 0.132, 0.137],
        [-p * 0.277, 0.083, 0.33, 0, 0],
      ],
      9,
      p
    )
    for (const toe of [-1, 0, 1]) {
      const x = -p * 0.168 + toe * 0.087
      const z = 0.423 - Math.abs(toe) * 0.024
      round(
        [
          [x, -0.014, z - 0.043, 0.044, 0.059],
          [x, 0.073, z, 0.056, 0.09],
          [x, 0.15, z - 0.027, 0.055, 0.074],
          [x, 0.195, z - 0.093, 0, 0],
        ],
        6
      )
    }
  }
  const mesh = new BufferGeometry()
  mesh.setAttribute('position', new Float32BufferAttribute(positions, 3))
  mesh.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  mesh.setAttribute('color', new Float32BufferAttribute(colours, 3))
  mesh.setIndex(indices)
  mesh.computeVertexNormals()
  return mesh.toNonIndexed()
}
