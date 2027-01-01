import { rigid, terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, sheet, stack, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { cottage, cottageYaw, pair, pairYaw, yard } from './plans/fenGreenEnd'

// Green End. Winter view of the shared frontage and summer view from
// across the Cam. The houses and the former barn stay private.
// https://www.geograph.org.uk/photo/7106414
// https://www.geograph.org.uk/photo/8115880
const turn = Math.PI / 2
const chalk = 'paintedStock:#ebe6df'
const lime = 'render:#e4dbbf'
const stackBrick = 'stock:#bbae8e:#9c8b69:0.37'
const slate = 'slate:#747475'
const iron = 'metal:#373932'
const frame = '#f5efe3'
const oak = 'weatheredOak:#69513b'
const straw = 'thatch:#70675e'
const strawEdge = 'thatch:#544939'

// Cut eaves below the sloping straw, with a softer curved ridge.
// U runs along the horizontal edge of each strip.
function reedRoof(k: Kit, w: number, d: number, eaves: number, ridge: number) {
  const end = w + 0.23
  const profile = [
    [d + 0.315, eaves - 0.328],
    [d - 0.156, eaves + 0.288],
    [0.532, ridge - 0.426],
    [0.239, ridge - 0.051],
    [0, ridge + 0.023],
  ]
  for (const s of [-1, 1]) {
    const edge = (i: number, x: number): P3 => [x, profile[i][1], s * profile[i][0]]
    for (let i = 1; i < profile.length; i++)
      sheet(
        k,
        [edge(i - 1, -s * end), edge(i - 1, s * end), edge(i, s * end), edge(i, -s * end)],
        i >= 3 ? 'thatch:#897968' : straw
      )
    k.box(0, eaves - 0.49, s * (d + 0.125), 2 * end, 0.343, 0.381, strawEdge)
    sheet(
      k,
      [
        [s * w, eaves - 0.334, s * d],
        [s * w, eaves - 0.334, -s * d],
        [s * w, ridge - 0.027, 0],
      ],
      lime
    )
    for (const direction of [-1, 1]) {
      const x = direction * end
      for (let i = 1; i < profile.length; i++) {
        const a = edge(i - 1, x),
          b = edge(i, x)
        const lip: P3[] = [a, b, [x, b[1] - 0.35, b[2]], [x, a[1] - 0.35, a[2]]]
        sheet(k, s === direction ? lip.reverse() : lip, strawEdge)
      }
    }
    for (let x = -w + 0.824; x < w - 0.121; x += 1.518)
      k.rod(x, ridge - 0.031, s * 0.251, x + 0.195, ridge - 0.377, s * 0.558, 0.024, strawEdge, 5)
  }
}

// Listed long-straw hall. A gabled attic faces the lane, with the
// lower glazed range visible from the towpath.
// https://historicengland.org.uk/listing/the-list/list-entry/1127391
function riverside(k: Kit) {
  k.at(cottage[0], 0, cottage[1], cottageYaw, () => {
    k.box(9.933, 1.298, 2.985, 19.866, 4.183, 5.97, lime)
    k.at(9.933, 0, 2.985, 0, () => reedRoof(k, 9.933, 2.985, 3.36, 7.541))
    stack(k, 9.223, 2.988, 6.451, 8.476, 'stock:#c18b63')
    stack(k, 0.183, 2.996, 4.644, 7.611, 'stock:#bb8055', 1)
    k.box(-0.106, 2.642, 2.984, 0.383, 5.752, 0.886, 'stock:#b27958')
    k.at(0, 0, 2.98, -turn, () => {
      glazed(k, -1.648, 0.872, 1.204, 1.202, { frame: oak, transom: 0.71 })
      glazed(k, 1.624, 0.912, 1.236, 1.103, { frame: oak, transom: 0.672 })
    })
    // North dormer with a horizontal sliding sash.
    k.at(14.459, 0, 1.209, turn, () => reedRoof(k, 1.421, 2.02, 3.833, 6.455))
    k.box(14.46, 1.824, 0.452, 4.044, 4.018, 1.321, lime)
    k.at(14.459, 0, -0.219, Math.PI, () => {
      glazed(k, 0, 3.183, 1.864, 1.087, { lights: 4, transom: 0.53, frame })
      houseDoor(k, 0.592, 0.283, oak, frame, false)
      for (let i = -3; i <= 3; i++) k.box(0.59 + i * 0.1, 1.311, 0.084, 0.011, 1.942, 0.009, '#564331')
    })
    k.at(0, 0, 0, Math.PI, () => {
      for (const x of [3.061, 7.138, 10.391, 17.821])
        glazed(k, -x, 0.967 + x * 0.022, x < 12 ? 1.332 : 1.028, 1.127, {
          frame: oak,
          lights: 3,
          transom: 0.69,
        })
    })
    k.at(6.123, 0, 5.976, 0, () => {
      for (const x of [-4.411, -1.619, 1.141, 3.966]) {
        glazed(k, x, 0.561, 2.119, 1.54, { lights: 5, frame: '#514333', transom: 0.788 })
        k.box(x, 2.169, 0.059, 2.261, 0.121, 0.151, oak)
      }
      // Tiled hood and close-set timber supports below the thatch.
      sheet(
        k,
        [
          [-6.182, 2.19, 0.788],
          [6.178, 2.19, 0.788],
          [6.178, 2.816, -0.052],
          [-6.182, 2.816, -0.052],
        ],
        'agedClay:#a5774f'
      )
      k.box(0, 2.158, 0.734, 12.341, 0.126, 0.15, oak)
      for (const x of [-5.912, -2.99, -0.291, 2.551, 5.803]) k.box(x, 1.071, 0.087, 0.105, 2.211, 0.139, oak)
    })
    rearRanges(k)
  })
}

function rearRanges(k: Kit) {
  k.box(16.06, 1.962, 11.417, 7.608, 5.054, 10.884, lime)
  k.at(16.063, 0, 10.107, turn, () =>
    pitched(k, {
      w: 6.754,
      d: 3.797,
      eaves: 4.482,
      ridge: 7.492,
      wall: lime,
      finish: 'agedClay:#7b553e',
    })
  )
  k.box(22.251, 2.473, 13.805, 4.756, 5.521, 6.109, chalk)
  k.at(21.372, 0, 13.806, 0, () =>
    pitched(k, {
      w: 3.259,
      d: 3.063,
      eaves: 5.242,
      ridge: 7.332,
      wall: chalk,
      finish: 'agedClay:#745942',
    })
  )
  k.at(12.241, 0, 11.402, -turn, () => {
    for (const x of [-3.536, -1.285, 1.267, 3.627])
      glazed(k, x, 1.271, 1.512, 1.477, { lights: 3, frame: oak, transom: 0.736 })
    glazed(k, 1.269, 3.246, 1.323, 1.009, { lights: 3, frame: oak })
  })
  k.at(18.427, 0, 16.875, 0, () => {
    for (const x of [-4.614, -2.365, 0.265, 2.73, 4.814]) {
      glazed(k, x, 1.335, 1.38, 1.587, { transom: 0.71 })
      if (x > 1 || x < 0) glazed(k, x, 3.778, 1.19, 1.193, { transom: 0.71 })
    }
  })
  k.at(24.633, 0, 13.829, turn, () => {
    for (const x of [-1.419, 1.526]) glazed(k, x, 1.707, 1.411, 1.432, { transom: 0.722 })
  })
}

// Nos. 3 and 5 have a single slate pitch at the front. Each house draws
// its own half, leaving the ridge unbroken above the shared downpipe.
function frontRoof(k: Kit, l: number, r: number, east: boolean) {
  const a = l - (east ? 0 : 0.095),
    b = r + (east ? 0.095 : 0)
  for (const s of [-1, 1]) {
    const end = 3.16 + 3.312 * s
    const plane: P3[] = [
      [a, 4.637, end],
      [b, 4.637, end],
      [b, 6.224, 3.16],
      [a, 6.224, 3.16],
    ]
    sheet(k, s > 0 ? plane : [plane[1], plane[0], plane[3], plane[2]], slate)
    k.box((a + b) / 2, 4.577, end, b - a, 0.153, 0.191, '#52514b')
    k.box((a + b) / 2, 4.616, end + s * 0.116, b - a, 0.081, 0.092, iron)
  }
  k.rod(a, 6.238, 3.16, b, 6.238, 3.16, 0.077, slate, 7)
  const x = east ? r : l,
    s = east ? 1 : -1
  sheet(
    k,
    [
      [x, 4.608, 3.16 + s * 3.16],
      [x, 4.608, 3.16 - s * 3.16],
      [x, 6.222, 3.16],
    ],
    chalk
  )
  stack(k, x - s * 0.376, 3.16, 5.618, 7.53, stackBrick)
  k.box(x - s * 0.376, 7.103, 3.16, 0.948, 0.091, 0.694, 'stock:#b29971')
}

function cottages(k: Kit, east: boolean) {
  const l = east ? 5.831 : 0,
    r = east ? 11.45 : 5.831
  k.at(pair[0], 0, pair[1], pairYaw, () => {
    k.box((l + r) / 2, 1.903, 3.16, r - l, 5.56, 6.32, chalk)
    frontRoof(k, l, r, east)
    k.at(0, 0, 0, Math.PI, () => {
      const door = east ? -7.374 : -4.353
      const u = east ? -9.608 : -1.843
      for (const y of [0.803, 3.118]) {
        const w = east ? 1.273 : 0.992
        glazed(k, u, y, w, 1.191, { frame, lights: east ? 2 : 3, transom: 0.713 })
        k.box(u, y + 1.246, 0.027, w + 0.102, 0.086, 0.089, east ? 'stock:#cbb99d' : '#ddd6c2')
        k.box(u, y - 0.067, 0.061, w + 0.189, 0.083, 0.145, 'stone:#b6a087')
      }
      houseDoor(k, door, east ? 0.074 : -0.297, east ? '#443f36' : '#a43125', frame, !east)
      if (east) {
        k.box(door, 2.301, 0.102, 1.171, 0.117, 0.249, 'stone:#ad9d83')
        k.box(door + 0.828, 2.013, 0.067, 0.138, 0.275, 0.13, iron)
        k.cyl(door + 0.831, 2.025, 0.188, 0.097, 0.072, 0.155, 'glass:#c7b898', 6)
        k.cyl(-5.831, 2.151, 0.071, 0.041, 0.041, 5.015, iron, 7)
      }
    })
    const b = east ? 6.204 : 0,
      t = east ? 11.442 : 6.204,
      end = east ? 14.132 : 17.34
    k.box((b + t) / 2, 1.948, (6.32 + end) / 2, t - b, 5.575, end - 6.32, chalk)
    k.at((b + t) / 2, 0, (4.023 + end) / 2, turn, () =>
      pitched(k, {
        w: (end - 4.023) / 2,
        d: (t - b) / 2,
        eaves: 4.714,
        ridge: 6.219,
        over: 0.127,
        wall: chalk,
        finish: slate,
      })
    )
    k.at((b + t) / 2, 0, end, 0, () => {
      for (const x of [-1.224, 1.216])
        for (const h of [1.147, 3.084]) glazed(k, x, h, 1.23, 1.174, { transom: 0.684 })
    })
    k.at(east ? 11.45 : 0, 0, 0, east ? turn : -turn, () => {
      if (east) {
        glazed(k, -4.682, 3.171, 0.608, 1.027, { lights: 1 })
        glazed(k, -6.934, 1.031, 1.217, 1.316, { transom: 0.659 })
        k.cyl(-0.152, 2.283, 0.08, 0.046, 0.046, 4.644, iron, 7)
      } else {
        for (const z of [3.441, 7.368, 11.561, 14.906]) glazed(k, z, 0.764, 1.041, 1.164, { transom: 0.71 })
      }
    })
    if (east) {
      k.box(13.017, 1.415, 11.527, 3.134, 3.462, 5.206, 'paintedStock:#dad3c7')
      k.box(13.017, 3.133, 11.527, 3.375, 0.193, 5.387, 'slate:#6a665f')
      k.at(14.585, 0, 11.527, turn, () => glazed(k, 0, 1.511, 1.779, 1.151, { lights: 3, transom: 0.672 }))
    } else {
      stack(k, 3.367, 7.937, 5.622, 6.948, 'stock:#8d714e')
    }
  })
}

// Keep these structures low. The western roof survives clearly in the
// survey, while tree cover makes the eastern return much less certain.
// The 2006 conservation appraisal §7.69 describes the converted barn.
function formerBarn(k: Kit) {
  k.at(3434.51, 0, -2197.22, Math.atan2(1.51, 11.76), () => {
    k.box(5.929, 1.034, 3.195, 11.858, 3.243, 6.39, chalk)
    k.at(5.929, 0, 3.195, 0, () =>
      pitched(k, {
        w: 5.929,
        d: 3.195,
        eaves: 2.647,
        ridge: 4.64,
        wall: chalk,
        finish: 'agedClay:#7d644c',
        over: 0.116,
      })
    )
    // The gable and dark boarded entrance close the view up the spur.
    k.at(11.865, 0, 3.195, turn, () => {
      houseDoor(k, -0.255, 0.238, '#44372c', '#534333', false)
      k.box(-0.255, 2.477, 0.193, 1.629, 0.154, 0.536, oak)
      glazed(k, 1.397, 1.266, 0.954, 0.752, { frame: oak })
    })
    k.at(0, 0, 6.398, 0, () => {
      for (const x of [1.924, 4.475, 7.313, 9.947])
        glazed(k, x, 0.832, 1.563, 1.222, { lights: 3, transom: 0.67 })
    })
    k.at(0, 0, 3.207, -turn, () => {
      for (const x of [-1.401, 1.411]) glazed(k, x, 0.679, 1.348, 1.237, { transom: 0.71 })
    })
  })
}

function eastStore(k: Kit) {
  k.at(3458.38, 0, -2198.93, Math.atan2(1.22, 11.36), () => {
    // The 1 m surface drops to ground over the eastern half and along
    // the lane. Keep that part of the footprint as a closed yard.
    k.box(1.626, 0.621, 2.261, 3.252, 2.696, 4.522, 'weatheredOak:#614f3b')
    k.box(1.626, 1.975, 2.261, 3.513, 0.153, 4.839, 'slate:#5f625e')
    k.at(0, 0, 4.524, 0, () => {
      houseDoor(k, 0.812, -0.397, '#504d42', '#69674e', false)
      glazed(k, 2.325, 0.819, 1.198, 0.683, { frame: '#807666', lights: 3, sill: '' })
    })
    terrain(k, () => {
      k.box(7.342, 0.731, 0.053, 8.18, 1.571, 0.106, oak)
      k.box(0.055, 0.414, 5.515, 0.11, 0.967, 1.986, oak)
      k.box(11.373, 0.416, 3.264, 0.11, 0.967, 6.528, oak)
      for (const y of [0.137, 0.422, 0.706]) k.box(5.714, y, 6.472, 11.428, 0.273, 0.096, oak)
      for (let i = 0; i <= 7; i++) k.box(0.069 + i * 1.611, 0.412, 6.453, 0.103, 1.016, 0.137, '#54493c')
    })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211724220: (k) => rigid(k, 1.574, () => riverside(k)),
    w607106569: (k) => rigid(k, 3.215, () => cottages(k, true)),
    w607106570: (k) => rigid(k, 3.215, () => cottages(k, false)),
    w211724252: (k) => rigid(k, 1.567, () => formerBarn(k)),
    w588359439: (k) => rigid(k, 2.918, () => eastStore(k)),
  },
} satisfies Place
