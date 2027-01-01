import { spray } from '../../blocks/planting'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { rect } from '../magdaleneRiver'
import type { Place } from '../placePainters'
import { along, glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { downpipe, leaf, pierced, type Hole } from '../quaysideParts'
import { frameAt } from '../solidSpans'
import { paintYard, rails, stand } from '../yardParts'
import {
  almshouses,
  almshouseYaw,
  row,
  rowYaw,
  twin,
  twinYaw,
  link,
  linkYaw,
  two,
  twoYaw,
  railFrom,
  railTo,
  railZ,
  gates,
  pickets,
  trellis,
  yard,
} from './plans/fenBakery'

// The east side of Church Street, Fen Ditton. Private homes throughout.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=16
const turn = Math.PI / 2
const white = 'render:#f0efe8'
const frame = '#eeeae2'
const timber = 'weatheredOak:#332725'
const dark = '#29292c'
const iron = 'metal:#2d2b28'
const gault = 'stock:#cabb9f:#928564:0.26'
const red = 'stock:#b17456:#7d3b31:0.39'
const stone = 'stone:#cfc1a5'
const slate = 'slate:#818188'
const tiles = 'concreteTile:#665d53'
const plain = 'mossyClay:#795846'

// Narrow house between the pub and almshouses.
function southEnd(k: Kit) {
  const wall = 'stock:#e4d9bb:#b4a785:0.25'
  k.box(2.016, 2.216, -2.15, 4.032, 5.348, 4.3, wall)
  k.at(2.016, 0, -2.15, 0, () =>
    pitched(k, {
      w: 2.016,
      d: 2.15,
      eaves: 4.89,
      ridge: 6.54,
      wall,
      finish: slate,
      over: 0.125,
      verge: 0.061,
      trim: dark,
    })
  )
  stack(k, 0.354, -2.151, 5.837, 7.879, wall, 1)
  for (const [x, y] of [
    [1.72, 3.23],
    [1.69, 1.01],
  ])
    glazed(k, x, y, 1.092, 1.28, { frame: dark, lights: 2, transom: 0.566, sill: stone, lintel: '#e2d8c6' })
  houseDoor(k, 3.157, 0.101, timber, dark, false)
  leaf(k, 3.157, 1.517, 0.092, 0.592, 1.036, 3, 3, dark, 0.035)
  k.box(3.157, 2.329, 0.024, 1.191, 0.241, 0.065, '#e2d8c6')
  k.box(2.477, 1.281, 0.068, 0.178, 0.159, 0.132, iron)
  downpipe(k, 3.954, 0.112, 4.794, iron)
  k.box(2.016, 1.508, -8.139, 4.032, 4.04, 7.678, wall)
  k.at(2.016, 0, -8.139, turn, () =>
    pitched(k, { w: 3.839, d: 2.016, eaves: 3.528, ridge: 5.027, wall, finish: slate, over: 0.096, trim: dark })
  )
  k.at(0, 0, -11.978, Math.PI, () => {
    glazed(k, -1.133, 1.021, 1.251, 1.248, { frame: dark })
    houseDoor(k, -3.014, 0.48, dark)
  })
  k.at(4.032, 0, 0, turn, () => {
    for (const x of [6.125, 9.611]) glazed(k, x, 1.018, 1.272, 1.247, { frame: dark, transom: 0.677 })
  })
}

// The six former doors are still distinct below projecting tiled hoods.
// https://historicengland.org.uk/listing/the-list/list-entry/1127432
// https://www.geograph.org.uk/photo/4293906
function hood(k: Kit, x: number, floor: number) {
  k.box(x, floor + 1.04, -0.139, 0.925, 2.091, 0.051, timber)
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.116, floor + 1.034, -0.097, 0.104, 1.982, 0.041, timber)
  for (const s of [-1, 1]) {
    const u = x + s * 0.537
    k.box(u, 2.277, 0.081, 0.113, 0.963, 0.17, timber)
    k.box(u, 2.543, 0.538, 0.102, 0.103, 1.118, timber)
    k.rod(u, 1.993, 0.121, u, 2.553, 0.848, 0.072, timber, 5)
    k.rod(u, 2.933, 0.31, u, 2.41, 1.155, 0.091, timber, 5)
  }
  k.box(x + 0.347, floor + 1.036, -0.052, 0.065, 0.122, 0.073, 'metal:#b29664')
  k.box(x, floor - 0.082, 0.228, 1.14, 0.165, 0.732, stone)
  sheet(
    k,
    [
      [x - 0.773, 2.431, 1.167],
      [x + 0.773, 2.431, 1.167],
      [x + 0.773, 3.096, 0.004],
      [x - 0.773, 3.096, 0.004],
    ],
    plain
  )
  k.box(x, 2.421, 1.156, 1.549, 0.094, 0.099, iron)
}

// Twin square shafts turned through 45 degrees above each corbelled base.
function flues(k: Kit, x: number) {
  k.box(x, 5.507, -3.374, 1.109, 1.691, 0.792, gault)
  for (const y of [6.146, 6.361]) {
    k.box(x, y, -3.374, 1.261, 0.104, 0.881, red)
    k.box(x, y + 0.079, -3.374, 1.368, 0.068, 0.917, gault)
  }
  for (let i = -3; i <= 3; i++) k.box(x + 0.172 * i, 6.287, -2.897, 0.092, 0.142, 0.088, gault)
  for (const s of [-1, 1]) {
    const u = x + s * 0.356
    k.box(u, 6.838, -3.374, 0.487, 0.821, 0.487, gault, 0, turn / 2)
    k.box(u, 7.196, -3.374, 0.54, 0.119, 0.54, red, 0, turn / 2)
    k.box(u, 7.267, -3.374, 0.576, 0.081, 0.576, gault, 0, turn / 2)
  }
}

function endBoard(k: Kit, x: number, s: number) {
  k.at(x, 0, -3.374, s * turn, () => {
    k.box(s * 3.293, 1.262, -0.089, 0.163, 3.462, 0.178, gault)
    k.tri([-3.374, 2.989, 0], [3.374, 2.989, 0], [0, 5.319, 0], gault)
    k.box(0, 2.996, 0.008, 6.748, 0.091, 0.052, gault)
    for (const t of [-1, 1]) {
      k.rod(0, 5.263, 0.053, t * 3.656, 2.756, 0.053, 0.079, timber, 6)
      for (let i = 0; i < 6; i++) {
        const u = (i + 0.5) * 0.614
        const y = 5.162 - 0.67 * u
        k.rod(t * (u - 0.264), y + 0.164, 0.065, t * (u - 0.159), y - 0.041, 0.065, 0.043, timber, 5)
        k.rod(t * (u - 0.159), y - 0.041, 0.065, t * u, y - 0.159, 0.065, 0.043, timber, 5)
        k.rod(t * u, y - 0.159, 0.065, t * (u + 0.148), y - 0.214, 0.065, 0.043, timber, 5)
        k.rod(t * (u + 0.148), y - 0.214, 0.065, t * (u + 0.275), y - 0.168, 0.065, 0.043, timber, 5)
      }
      for (let i = 0; i < 13; i++)
        k.box(t * 3.291, 0.144 + i * 0.221, -0.026, i % 2 ? 0.166 : 0.321, 0.217, 0.11, red)
    }
  })
}

function willys(k: Kit, l: number, r: number, floor: number) {
  const mid = (l + r) / 2,
    w = r - l
  k.box(mid, 1.262, -3.454, w, 3.462, 6.584, gault)
  const doors = [l + 0.802, r - 0.799]
  const windows = [mid - 1.636, mid + 1.636]
  const cuts: Hole[] = [
    ...doors.map((x) => ({ x, sill: floor, w: 0.925, h: 2.073 })),
    ...windows.map((x) => ({ x, sill: floor + 0.707, w: 0.983, h: 1.414 })),
  ]
  pierced(k, rect(l, -0.469, r, 2.996), cuts, gault, 0.17)
  // No bargeboards between the addresses. Each segment continues the
  // same roof plane to the next party wall.
  sheet(
    k,
    [
      [l, 2.805, 0.282],
      [r, 2.805, 0.282],
      [r, 5.319, -3.374],
      [l, 5.319, -3.374],
    ],
    plain
  )
  sheet(
    k,
    [
      [r, 2.805, -7.03],
      [l, 2.805, -7.03],
      [l, 5.319, -3.374],
      [r, 5.319, -3.374],
    ],
    plain
  )
  for (const s of [-1, 1]) {
    k.box(mid, 2.773, -3.374 + s * 3.504, w, 0.093, 0.327, timber)
    k.box(mid, 2.79, -3.374 + s * 3.708, w, 0.09, 0.108, iron)
  }
  k.rod(l, 5.321, -3.374, r, 5.321, -3.374, 0.071, '#705444', 6)
  const teeth = Math.round(w / 0.177)
  for (let i = 0; i < teeth; i++)
    k.box(l + ((i + 0.5) * w) / teeth, 2.721, 0.012, 0.132, 0.087, 0.132, red, 0, turn / 2)
  for (const x of doors) hood(k, x, floor)
  for (const x of windows) {
    const y = floor + 0.707
    leaf(k, x, y + 0.707, -0.125, 0.983, 1.419, 2, 1, frame, 0.063)
    k.box(x, y + 0.931, -0.084, 0.93, 0.073, 0.065, frame)
    k.box(x, y + 0.7, -0.081, 0.061, 1.301, 0.065, frame)
    k.box(x, y - 0.047, -0.014, 1.157, 0.09, 0.274, stone)
    k.box(x, y + 1.521, 0.017, 1.394, 0.225, 0.05, red)
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++) {
        const d = i % 2 ? 0.215 : 0.113
        k.box(x + s * (0.491 + d / 2), y + 0.08 + i * 0.156, 0.014, d, 0.149, 0.052, red)
      }
    k.box(x, y + 0.034, 0.131, 0.71, 0.153, 0.201, 'metal:#7d786c')
    for (const u of [-0.221, 0.022, 0.231]) spray(k, x + u, y + 0.19, 0.131, 0.168)
  }
  for (const s of [-1, 1]) {
    k.box(mid + s * 0.462, 1.778, 0.023, 0.183, 0.833, 0.062, red)
    k.box(mid + s * (w / 2 - 0.117), 1.421, 0.02, 0.209, 2.963, 0.055, red)
  }
  k.box(mid, 1.778, 0.051, 0.895, 0.816, 0.116, stone)
  k.box(mid, 1.778, 0.117, 0.741, 0.659, 0.043, 'stone:#e5d5b8')
  for (let i = 0; i < 5; i++)
    k.box(mid, 1.956 - i * 0.091, 0.141, i === 0 ? 0.295 : 0.512, 0.022, 0.008, '#948572')
  if (l === 0) endBoard(k, l, -1)
  if (r === 26.353) endBoard(k, r, 1)
  flues(k, mid)
  k.at(mid, 0, -6.746, Math.PI, () => {
    for (const x of [-2.169, 0.035, 2.201]) glazed(k, x, 0.998, 1.071, 1.368, { transom: 0.671 })
  })
}

function forecourt(k: Kit) {
  const at = frameAt(almshouses, almshouseYaw)
  rails(k, [at(railFrom, railZ), at(railTo, railZ)], 1.018, 'stone:#aaa283', stone, 0.118, iron)
  for (const u of gates)
    stand(k, at(u, railZ), almshouseYaw, () => {
      for (const s of [-1, 1]) {
        k.box(s * 0.478, 0.572, 0, 0.074, 1.151, 0.078, iron)
        k.cyl(s * 0.478, 1.183, 0, 0.024, 0.071, 0.118, iron, 6)
      }
      for (let i = -2; i <= 2; i++) {
        const x = 0.191 * i
        for (const s of [-1, 1]) k.rod(x + s * 0.094, 0.941, 0, x, 1.044, 0, 0.014, iron, 5)
      }
    })
}

// Three recessed panels below the coping, six sashes. The former
// centre door is a window now. Historic England list entry 1127433.
function bakery(k: Kit) {
  const w = 12.038
  const holes: Hole[] = []
  for (const x of [2.438, 6.019, 9.601]) {
    for (const sill of [0.681, 3.647]) holes.push({ x, sill, w: 1.137, h: 1.673 })
    holes.push({ x, sill: 6.014, w: 3.143, h: 0.56 })
  }
  pierced(k, rect(0, -0.476, w, 6.856), holes, gault, 0.146)
  k.box(w / 2, 2.935, -2.515, w, 6.822, 4.738, white)
  for (const { x, sill, w, h } of holes) {
    if (sill > 6) {
      k.box(x, sill + h / 2, -0.103, w, h, 0.05, 'stock:#bcae91')
      continue
    }
    sashWindow(k, x, sill + h / 2, -0.137, w, h, 3, frame)
    k.box(x, sill - 0.041, -0.013, w + 0.141, 0.079, 0.257, stone)
    k.box(x, sill + h + 0.111, 0.013, w + 0.205, 0.221, 0.05, 'stock:#c9b797')
  }
  k.box(w / 2, 5.749, 0.047, w + 0.144, 0.127, 0.17, gault)
  k.box(w / 2, 5.831, 0.061, w + 0.191, 0.063, 0.224, stone)
  k.box(w / 2, 6.584, -0.262, w, 0.536, 0.235, gault)
  k.box(w / 2, 6.853, -0.116, w + 0.166, 0.117, 0.484, stone)
  // The roof drains behind the parapet, clear of the three blind panels.
  k.at(w / 2, 0, -2.62, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 2.264,
      eaves: 6.346,
      ridge: 8.521,
      wall: white,
      finish: tiles,
      over: 0.062,
      verge: 0.054,
      trim: '#5a544b',
    })
  )
  for (const s of [-1, 1]) {
    const x = s < 0 ? 0 : w
    stack(k, x - s * 0.493, -2.615, 7.313, 9.833, gault)
    k.at(x, 0, 0, s * turn, () => {
      k.box(s * 0.081, 2.936, -0.08, 0.148, 6.822, 0.16, white)
      glazed(k, s * 1.996, 6.411, 0.754, 0.829, { transom: 0.616 })
      if (s < 0) {
        glazed(k, -3.484, 0.791, 1.207, 1.08, { transom: 0.623 })
        downpipe(k, -2.072, 0.177, 6.311, iron)
        k.rod(-0.129, 6.194, 0.087, -2.081, 6.311, 0.087, 0.066, iron, 6)
      }
    })
  }
  k.box(7.271, 2.388, -5.977, 9.846, 5.737, 2.898, 'paintedStock:#e8e5d9')
  k.at(7.271, 0, -5.977, 0, () =>
    pitched(k, {
      w: 4.923,
      d: 1.449,
      eaves: 5.257,
      ridge: 6.358,
      wall: white,
      finish: slate,
      over: 0.121,
      trim: iron,
    })
  )
  k.at(7.271, 0, -7.426, Math.PI, () => {
    for (const x of [-3.698, -1.371, 1.067, 3.211]) {
      glazed(k, x, 3.314, 0.968, 1.426, { transom: 0.503 })
      if (x > 3) houseDoor(k, x, 0.293, '#456051')
      else glazed(k, x, 1.037, 1.171, 1.489, { transom: 0.507 })
    }
  })
}

// The pair on either side of the low range have long, narrow lights at
// the joins. The much newer No.18A turns its gable towards the street.
// https://www.geograph.org.uk/photo/4298596
function lowLink(k: Kit, l: number, r: number, slot: number) {
  const mid = (l + r) / 2
  k.box(mid, 1.208, -2.486, r - l, 3.368, 4.972, white)
  k.at(mid, 0, -2.486, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: 2.486,
      eaves: 2.892,
      ridge: 5.047,
      wall: white,
      finish: tiles,
      over: 0.097,
      verge: 0.014,
      trim: dark,
    })
  )
  for (const s of [-1, 1]) glazed(k, slot + s * 0.279, 0.173, 0.263, 2.408, { frame: dark, lights: 1 })
  k.at(mid, 0, -4.972, Math.PI, () => {
    houseDoor(k, 1.29, 0.21, dark)
    glazed(k, -0.819, 0.832, 1.386, 1.617, { frame: dark })
  })
}

function northWing(k: Kit) {
  k.box(2.752, 1.997, -5.15, 5.504, 4.946, 10.3, white)
  k.at(2.752, 0, -5.15, turn, () =>
    pitched(k, {
      w: 5.15,
      d: 2.752,
      eaves: 4.47,
      ridge: 6.745,
      wall: white,
      finish: tiles,
      over: 0.173,
      verge: 0.118,
      trim: dark,
    })
  )
  for (const sill of [0.837, 3.667])
    glazed(k, 2.732, sill, 1.521, 1.468, { frame: dark, lights: 3, sill: dark, lintel: white })
  downpipe(k, 0.113, 0.118, 4.416, dark)
  k.at(0, 0, 0, -turn, () => {
    for (const x of [-3.353, -7.223]) glazed(k, x, 0.922, 1.462, 1.229, { frame: dark })
  })
  k.at(2.752, 0, -10.3, Math.PI, () => {
    glazed(k, 0, 3.441, 1.311, 1.372, { frame: dark })
    glazed(k, 0, 0.481, 2.471, 1.973, { frame: dark, lights: 3 })
  })
  lowLink(k, 5.504, 10.273, 6.183)
}

function southWing(k: Kit) {
  lowLink(k, 0, 5.392, 4.625)
  k.box(11.604, 2.17, -2.312, 12.424, 5.288, 4.624, white)
  k.at(11.604, 0, -2.312, 0, () =>
    pitched(k, {
      w: 6.212,
      d: 2.312,
      eaves: 4.814,
      ridge: 6.779,
      wall: white,
      finish: tiles,
      over: 0.142,
      verge: 0.073,
      trim: dark,
    })
  )
  for (const x of [7.327, 13.926]) {
    glazed(k, x, 0.932, 1.198, 1.282, { frame: dark })
    glazed(k, x, 3.048, 1.198, 1.256, { frame: dark })
  }
  downpipe(k, 17.646, 0.089, 4.675, dark)
  stack(k, 16.611, -2.446, 6.031, 7.677, white, 1)
  k.box(16.759, 1.083, -5.373, 2.97, 3.153, 1.932, white)
  k.at(16.759, 0, -5.373, turn, () =>
    pitched(k, {
      w: 0.966,
      d: 1.485,
      eaves: 2.66,
      ridge: 3.981,
      wall: white,
      finish: tiles,
      over: 0.099,
      trim: dark,
    })
  )
  k.at(0, 0, -4.624, Math.PI, () => {
    for (const x of [-6.844, -10.388, -13.736]) {
      glazed(k, x, 0.851, 1.491, 1.422, { frame: dark, lights: 3 })
      glazed(k, x, 3.074, 1.421, 1.272, { frame: dark })
    }
  })
}

// The upper storey follows the bend. Mitre at the party wall so both the
// eaves and the ridge meet as the frontage turns through fourteen degrees.
// https://www.geograph.org.uk/photo/8381029 (9 August 2026)
// https://historicengland.org.uk/listing/the-list/list-entry/1127390
function jetty(k: Kit, north: boolean) {
  const w = north ? 6.69 : 7.898
  const left = (v: number) => (north ? 0 : -0.122 * v)
  const right = (v: number) => (north ? w + 0.122 * v : w + 0.231 * v)
  const front = 0.483,
    peak = -2.284,
    back = north ? -6.119 : -4.826
  const rear = 6.453 + (back - peak) * 1.051
  const eave = 4.359,
    jet = 2.365
  const lower = north ? '#222123' : '#554c42'
  sheet(
    k,
    [
      [0, -0.473, 0],
      [w, -0.473, 0],
      [w, jet, 0],
      [0, jet, 0],
    ],
    white
  )
  sheet(
    k,
    [
      [left(front), jet, front],
      [right(front), jet, front],
      [right(front), eave, front],
      [left(front), eave, front],
    ],
    white
  )
  sheet(
    k,
    [
      [0, jet, 0],
      [w, jet, 0],
      [right(front), jet, front],
      [left(front), jet, front],
    ],
    white
  )
  sheet(
    k,
    [
      [right(back), -0.47, back],
      [left(back), -0.47, back],
      [left(back), rear, back],
      [right(back), rear, back],
    ],
    white
  )
  sheet(
    k,
    [
      [left(front), eave, front],
      [right(front), eave, front],
      [right(peak), 6.453, peak],
      [left(peak), 6.453, peak],
    ],
    slate
  )
  sheet(
    k,
    [
      [right(back), rear, back],
      [left(back), rear, back],
      [left(peak), 6.453, peak],
      [right(peak), 6.453, peak],
    ],
    slate
  )
  k.rod(left(peak), 6.464, peak, right(peak), 6.464, peak, 0.075, slate, 6)
  k.box(
    (left(front) + right(front)) / 2,
    eave - 0.039,
    front + 0.021,
    right(front) - left(front),
    0.122,
    0.092,
    iron
  )
  k.box(w / 2, -0.005, 0.015, w, 0.821, 0.062, lower)

  const end = north ? left : right
  const side = (corners: [number, number][]) => {
    if (!north) corners.reverse()
    sheet(
      k,
      corners.map(([z, y]) => [end(z), y, z]),
      white
    )
  }
  side([
    [back, -0.473],
    [0, -0.473],
    [0, jet],
    [back, jet],
  ])
  side([
    [back, jet],
    [front, jet],
    [front, eave],
    [peak, 6.453],
    [back, rear],
  ])
  k.rod(end(peak), 6.432, peak, end(front), 4.316, front, 0.061, slate, 5)
  k.rod(end(back), rear, back, end(peak), 6.432, peak, 0.057, slate, 5)

  for (const x of north ? [0.147, 1.853, 3.845, 5.751] : [0.115, 1.646, 3.035, 4.592, 6.138, 7.648]) {
    if (north) k.box(x, jet - 0.048, 0.229, 0.147, 0.109, 0.446, timber)
    else {
      k.rod(x, 1.917, 0.043, x, 2.214, 0.165, 0.077, timber, 5)
      k.rod(x, 2.214, 0.165, x, 2.334, 0.434, 0.073, timber, 5)
    }
  }
  k.at(0, 0, front, 0, () => {
    if (north) {
      glazed(k, 2.543, 3.319, 1.209, 0.727, { lights: 3, transom: 0.48, sill: frame })
      glazed(k, 5.689, 3.296, 0.928, 0.714, { transom: 0.495, sill: frame })
    } else {
      for (const x of [2.108, 5.86]) glazed(k, x, 3.099, 1.196, 0.948, { transom: 0.483, sill: dark })
      downpipe(k, 0.053, 2.312, 4.392, dark, 0.063)
    }
  })
  if (north) {
    k.at(0, 0, 0, -turn, () => {
      glazed(k, -2.448, 3.429, 0.889, 0.914, { transom: 0.49, sill: frame, lintel: white })
      leaf(k, -2.819, 1.44, 0.015, 1.106, 1.164, 3, 3, frame)
      downpipe(k, -0.761, 0.102, 3.782, dark)
      k.rod(-0.733, 3.801, 0.087, 0.481, 4.317, 0.087, 0.059, iron, 6)
    })
    k.box(4.057, 1.164, 0.012, 0.854, 2.187, 0.057, frame)
    k.box(4.057, 1.145, 0.053, 0.735, 2.133, 0.055, '#252925')
    leaf(k, 4.057, 1.748, 0.096, 0.539, 0.817, 2, 1, dark)
    k.box(4.057, 0.069, 0.242, 0.976, 0.184, 0.511, 'stone:#797268')
    k.box(3.541, 1.897, 0.119, 0.134, 0.272, 0.213, iron)
    leaf(k, 5.546, 1.614, 0.031, 0.937, 1.14, 3, 3, frame)
    k.box(5.546, 1.022, 0.068, 1.081, 0.078, 0.166, frame)
  } else {
    for (const x of [1.799, 6.694]) glazed(k, x, 0.937, 0.991, 1.177, { transom: 0.552, sill: dark })
    houseDoor(k, 4.823, 0.095, dark)
    stack(k, 5.748, -2.324, 5.711, 7.229, 'stock:#86775b', 1)
    k.at(w, 0, 0, turn + Math.atan(0.231), () => {
      for (const y of [1.074, 3.268]) leaf(k, 1.791, y + 0.513, 0.012, 0.792, 1.026, 2, 3, frame)
      for (const y of [jet, 4.34]) k.box(2.198, y, 0.046, 5.364, 0.083, 0.088, timber)
      downpipe(k, 0.181, 0.173, 4.365, dark)
    })
    k.box(2.812, 1.082, -5.462, 4.038, 3.108, 1.379, white)
    for (const x of [0.794, 4.831]) {
      const a: [number, number, number] = [x, 2.639, -6.152]
      const b: [number, number, number] = [x, 2.639, back]
      const c: [number, number, number] = [x, 3.837, back]
      sheet(k, x < 1 ? [a, b, c] : [b, a, c], white)
    }
    sheet(
      k,
      [
        [4.903, 2.724, -6.241],
        [0.649, 2.724, -6.241],
        [0.649, 3.837, back],
        [4.903, 3.837, back],
      ],
      slate
    )
  }
  k.at(0, 0, north ? back : -6.151, Math.PI, () => {
    glazed(k, -1.972, 0.938, 1.246, 1.174, { transom: 0.494 })
    glazed(k, -3.966, 1.032, 0.869, 1.04, { transom: 0.501 })
  })
}

// Nos.26–36. The survey shows a continuous short slope at the street and
// a much longer slope down to the gardens. The near gable stops halfway
// back, leaving the yard behind the trellis beside No.26.
function terraceRoof(k: Kit, l: number, r: number, d: number) {
  const eave = 5.107,
    peak = 6.589,
    run = 2.858
  const rear = peak - 0.508 * (d - run)
  sheet(
    k,
    [
      [l, 5.024, 0.156],
      [r, 5.024, 0.156],
      [r, peak, -run],
      [l, peak, -run],
    ],
    tiles
  )
  sheet(
    k,
    [
      [r, rear, -d],
      [l, rear, -d],
      [l, peak, -run],
      [r, peak, -run],
    ],
    tiles
  )
  sheet(
    k,
    [
      [r, -0.481, -d],
      [l, -0.481, -d],
      [l, rear, -d],
      [r, rear, -d],
    ],
    white
  )
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    const end: [number, number, number][] = [
      [x, -0.479, -d],
      [x, -0.479, 0],
      [x, eave, 0],
      [x, peak, -run],
      [x, rear, -d],
    ]
    sheet(k, s < 0 ? end : end.reverse(), white)
  }
  k.rod(l, peak, -run, r, peak, -run, 0.084, '#635856', 6)
  k.box((l + r) / 2, 4.986, 0.1, r - l, 0.128, 0.21, dark)
  k.box((l + r) / 2, rear - 0.039, -d, r - l, 0.091, 0.179, iron)
}

function rowHouse(k: Kit, i: number) {
  const [l, r] = [0, 5.009, 9.26, 14.302, 19.002, 23.032, 28.719].slice(i, i + 2)
  const x = [3.118, 7.244, 11.454, 16.332, 21.683, 25.668][i]
  const door = i % 2 ? r - 0.866 : l + 0.83
  const finish = ['#383531', '#233833', '#3e3635', '#312c29', '#3c2826', '#292728'][i]
  const cuts: Hole[] = [{ x: door, sill: 0.134, w: 0.923, h: 2.111 }]
  for (const sill of [0.91, 3.194]) cuts.push({ x, sill, w: i === 5 ? 1.133 : 1.008, h: 1.239 })
  pierced(k, rect(l, -0.479, r, 5.107), cuts, white, 0.12)
  k.at(0, 0, -0.167, 0, () => houseDoor(k, door, 0.134, finish, dark))
  for (const { sill, w, h } of cuts.slice(1)) {
    leaf(k, x, sill + h / 2, -0.102, w, h, 1, 1, finish, 0.069)
    if (i % 3 !== 2) k.box(x, sill + 0.866, -0.043, w, 0.043, 0.053, finish)
    k.box(x, sill - 0.044, 0.015, w + 0.114, 0.092, 0.282, finish)
    if (i === 1 || i === 5) {
      k.box(x, sill + 0.031, 0.134, w - 0.135, 0.152, 0.209, '#33302d')
      for (const u of [-0.288, 0, 0.288]) spray(k, x + u, sill + 0.199, 0.129, 0.194)
    }
  }
  if (i === 5) {
    terraceRoof(k, l, 26.942, 10.431)
    terraceRoof(k, 26.942, r, 6.161)
    k.box(24.876, 0.977, -11.531, 4.111, 2.829, 2.494, white)
    sheet(
      k,
      [
        [27.004, 2.384, -12.895],
        [22.731, 2.384, -12.895],
        [22.731, 2.833, -10.414],
        [27.004, 2.833, -10.414],
      ],
      tiles
    )
    k.box(28.315, 1.618, 0.043, 0.143, 0.231, 0.086, iron)
  } else terraceRoof(k, l, r, 10.431)
  if (i % 2 === 0) downpipe(k, l + 0.124, 0.167, 4.986, iron)
  const stackAt = [0.694, 6.691, 0, 16.752, 22.249, 0][i]
  if (stackAt) {
    k.box(stackAt, 6.663, -2.251, 0.864, 1.373, 0.631, white)
    k.box(stackAt, 7.318, -2.251, 0.917, 0.109, 0.697, 'stone:#ada799')
    k.cyl(stackAt, 7.435, -2.251, 0.091, 0.139, 0.143, dark, 7)
  }
  k.at(i === 5 ? 24.866 : (l + r) / 2, 0, i === 5 ? -12.778 : -10.431, Math.PI, () => {
    glazed(k, 0.728, 0.804, 1.245, 1.188, { frame: finish })
    houseDoor(k, -0.843, 0.217, finish)
  })
}

function screen(k: Kit) {
  // Pointed, open-spaced palings beside No.22 let the planting show
  // between the boards. The gate and the return remain closed.
  along(k, pickets, 1.86, (w) => {
    for (const y of [0.224, 1.045]) k.box(0, y, 0, w, 0.078, 0.073, '#6b6253')
    k.box(-w / 2, 0.677, 0, 0.092, 1.356, 0.106, '#655b4d')
    const count = Math.round(w / 0.157)
    for (let i = 0; i < count; i++) {
      const x = w * ((i + 0.5) / count - 0.5)
      const finish = i % 3 ? '#a79983' : '#988671'
      k.box(x, 0.653, 0.044, 0.094, 1.166, 0.057, finish)
      k.box(x, 1.231, 0.044, 0.067, 0.067, 0.057, finish, 0, 0, turn / 2)
    }
  })
  stand(k, trellis[0], rowYaw + turn, () => {
    for (const x of [0, 1.248, 2.251, 3.604, 4.983, 6.423]) k.box(x, 0.791, 0, 0.098, 1.648, 0.101, '#4c4136')
    k.box(1.747, 0.75, 0, 0.941, 1.509, 0.065, 'weatheredOak:#524235')
    for (const [l, r] of [
      [0, 1.248],
      [2.251, 6.423],
    ]) {
      for (let x = l + 0.17; x < r; x += 0.184) k.box(x, 0.821, 0, 0.033, 1.503, 0.034, timber)
      for (let y = 0.146; y < 1.61; y += 0.172) k.box((l + r) / 2, y, 0.015, r - l, 0.039, 0.046, timber)
    }
    for (const x of [0.212, 0.408, 0.622, 4.953, 5.239, 5.557, 5.953])
      for (let i = 0; i < 4; i++) spray(k, x + 0.093 * Math.sin(i + x), 0.331 + 0.326 * i, 0.064, 0.359)
  })
}

const alms = (l: number, r: number, floor: number) => (k: Kit) =>
  rigid(k, 6.74, () => k.at(almshouses[0], 0, almshouses[1], almshouseYaw, () => willys(k, l, r, floor)))
const terrace = (index: number) => (k: Kit) =>
  rigid(k, 7.174, () => k.at(row[0], 0, row[1], rowYaw, () => rowHouse(k, index)))

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    forecourt(k)
    yield
    screen(k)
  },
  homes: {
    w211724276: (k) => rigid(k, 6.621, () => k.at(two[0], 0, two[1], twoYaw, () => southEnd(k))),
    w800526311: alms(17.177, 26.353, 0.041),
    w800526310: alms(8.89, 17.177, 0.182),
    w800526309: alms(0, 8.89, 0.315),
    w211724246: (k) =>
      rigid(k, 7.041, () => k.at(3557.17, 0, -1978.68, Math.atan2(-10.51, 5.87), () => bakery(k))),
    w211724202: (k) =>
      rigid(k, 7.365, () => k.at(3550.34, 0, -2002.48, Math.atan2(-16.26, 7.28), () => southWing(k))),
    w211724303: (k) => rigid(k, 7.365, () => k.at(link[0], 0, link[1], linkYaw, () => northWing(k))),
    w800526307: (k) =>
      rigid(k, 7.156, () => k.at(3536.03, 0, -2024.7, Math.atan2(-7.76, 1.47), () => jetty(k, false))),
    w800526308: (k) => rigid(k, 7.156, () => k.at(twin[0], 0, twin[1], twinYaw, () => jetty(k, true))),
    w800526306: terrace(5),
    w800526305: terrace(4),
    w800526304: terrace(3),
    w800526303: terrace(2),
    w800526302: terrace(1),
    w800526301: terrace(0),
  },
} satisfies Place
