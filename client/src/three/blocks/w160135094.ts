import type { Kit } from '../kit'
import { plate, reveal, type Pt } from '../regional/bodleyMasonry'
import { coat, sheet } from '../regional/homeFinish'
import { casement, room } from '../regional/homeFronts'
import { windowGlass } from '../wallPanel'
import { along, cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Mansel Way, from Arbury Road towards the entrance drive. The OSM
// outline includes the low garden walls. Most rooms stand further back.
// https://www.cambridge.gov.uk/mansel-court-sheltered-housing-scheme
const wall = 'stock:#e5d8b3:#a89a82:0.8'
const returns = 'stock:#dbbe90:#9f8969:0.8'
const sill = 'honedStone:#bcaf95'
const dark = 'enamel:#353531'
const white = 'enamel:#eeede3'
const tile = 'plain:#84503b'
const base = -0.649
const eaves = 5.728
const terrace = 3.421
const doors = 1.816
const street = 35.894
const rect = (l: number, r: number, y: number, h: number): Pt[] => [
  [l, y],
  [r, y],
  [r, h],
  [l, h],
]

// Centre, opening width, sill and head. The two narrow full-height
// lights on the bays alternate with wider pairs along the galleries.
type Light = [number, number, number, number]
const opening = ([x, w, y, h]: Light) => rect(x - w / 2, x + w / 2, y, h)
function casements(k: Kit, windows: Light[]) {
  for (const light of windows) {
    const [x, w, y, Y] = light
    const hole = opening(light)
    reveal(k, hole, hole, 0, 0.148, returns)
    casement(k, x, y, w, Y - y, -0.148, w > 1.71 ? 3 : w > 1.02 ? 2 : 1, 'plain', white, 37, 0.073)
    k.box(x, y - 0.038, -0.018, w + 0.104, 0.076, 0.301, sill)
  }
}

function entrance(k: Kit) {
  const cupboard = rect(22.279, 23.737, -0.117, 2.21)
  sheet(k, 22.279, 23.737, -0.117, 2.21, -0.083, white)
  reveal(k, cupboard, cupboard, 0, 0.084, returns)
  for (let y = 0.017; y < 2.18; y += 0.069) sheet(k, 22.32, 23.693, y, y + 0.012, -0.075, '#b9b9b1')
  k.box(23.008, 1.052, -0.058, 0.056, 2.289, 0.035, white)
  for (const x of [22.954, 23.069]) k.box(x, 0.967, -0.017, 0.018, 0.269, 0.097, 'metal:#857d70')
  const hall = rect(24.331, 27.019, -0.106, 2.219)
  reveal(k, hall, hall, 0, 0.125, returns)
  sheet(k, 24.331, 27.019, -0.106, 2.219, -0.128, 'plateGlass:#83989a')
  for (const x of [24.377, 25.292, 25.504, 25.793, 26.421, 26.973])
    k.box(x, 1.057, -0.083, 0.091, 2.324, 0.111, white)
  for (const y of [-0.044, 2.153]) k.box(25.676, y, -0.086, 2.686, 0.125, 0.099, white)
  for (const y of [0.332, 0.722]) k.box(26.356, y, -0.084, 1.211, 0.101, 0.097, white)
  sheet(k, 25.291, 25.768, -0.094, 2.187, -0.013, white)
  sheet(k, 25.788, 26.965, -0.091, 0.323, -0.013, 'matte:#4d4d46')
  k.box(25.159, 0.939, 0.018, 0.045, 0.289, 0.152, 'metal:#b9b9b1')
  k.box(24.821, 2.45, 0.041, 0.447, 0.139, 0.073, sill)
  k.box(24.682, 2.261, 0.027, 4.818, 0.06, 0.173, white)
  k.box(25.624, -0.123, 0.017, 3.022, 0.091, 0.513, sill)
  // The shared foyer is visible through the door and sidelight.
  // Private flats use the ordinary reflective glass and blinds.
  const cream = 'render:#b5a991'
  k.box(25.557, -0.138, -2.39, 4.687, 0.093, 4.677, 'matte:#65574a')
  k.box(24.846, -0.081, -0.761, 1.124, 0.019, 0.98, 'matte:#423f3b')
  k.box(25.557, 2.581, -2.39, 4.687, 0.116, 4.677, cream)
  k.box(25.557, 1.208, -4.644, 4.687, 2.664, 0.129, cream)
  for (const x of [23.286, 27.815]) k.box(x, 1.208, -2.392, 0.138, 2.664, 4.624, cream)
  sheet(k, 24.342, 25.409, -0.088, 2.072, -4.55, '#8b6b45')
  sheet(k, 24.462, 25.295, 0.478, 1.944, -4.521, 'glass:#718382')
  sheet(k, 25.984, 27.274, 0.821, 1.779, -4.519, '#815d3e')
  for (const x of [26.082, 26.409, 26.824]) sheet(k, x, x + 0.274, 1.189, 1.624, -4.495, '#eee3c8')
  for (const x of [26.739, 27.301]) {
    k.box(x, 0.135, -3.179, 0.519, 0.47, 0.597, 'matte:#5d6953')
    k.box(x, 0.534, -3.403, 0.519, 0.406, 0.141, 'matte:#727d63')
  }
  k.box(26.589, 2.304, -0.692, 0.027, 0.451, 0.027, dark)
  k.cyl(26.589, 1.911, -0.692, 0.112, 0.098, 0.339, 'light:#ebc779', 9)
}

function canopy(k: Kit, l: number, r: number) {
  const near = -0.129
  const high = 3.274
  cover(
    k,
    [
      [l - 0.074, 2.318, -near],
      [r + 0.074, 2.318, -near],
      [r + 0.074, high, -1.895],
      [l - 0.074, high, -1.895],
    ],
    coat(tile)
  )
  for (const x of [l, r]) {
    k.at(x, 0, 0, Math.PI / 2, () => {
      plate(
        k,
        [
          [near, -0.129],
          [doors, -0.129],
          [doors, high],
          [near, 2.318],
        ],
        [],
        0,
        wall
      )
      strip(k, [near, 2.278, 0], [doors, high - 0.04, 0], 0.099, 0.143, white)
    })
    k.box(x, 1.081, -near, 0.17, 2.407, 0.134, wall)
  }
  k.box((l + r) / 2, 2.261, -near + 0.026, r - l + 0.21, 0.137, 0.139, white)
  k.box((l + r) / 2, 2.313, -near + 0.065, r - l + 0.223, 0.081, 0.153, 'metal:#999894')
  k.box((l + r) / 2, 2.232, -0.929, r - l - 0.104, 0.076, 1.784, 'matte:#a79f8d')
}

function front(k: Kit) {
  const flats: Light[] = [
    [2.416, 0.868, 0.733, 2.276],
    [5.409, 0.964, 0.728, 2.229],
    [8.578, 1.819, 0.201, 2.239],
    [14.614, 0.904, 0.745, 2.219],
    [17.459, 1.997, 0.033, 2.221],
    [28.651, 1.731, -0.127, 2.21],
    [31.143, 1.327, 0.914, 2.209],
    [33.916, 1.518, 0.371, 2.189],
  ]
  k.at(0, 0, -doors, 0, () => {
    plate(
      k,
      rect(0, street, base, terrace),
      [...flats.map(opening), rect(22.279, 23.737, -0.117, 2.21), rect(24.331, 27.019, -0.106, 2.219)],
      0,
      wall
    )
    casements(k, flats)
    entrance(k)
    for (const x of [5.972, 21.824, 27.299]) {
      k.box(x, 1.135, 0.064, 0.076, 2.882, 0.092, white)
      k.box(x, 2.551, 0.077, 0.281, 0.147, 0.187, white)
      k.box(x, 2.7, 0.072, 0.194, 0.157, 0.171, dark)
    }
    for (const x of [12.926, 25.931]) {
      k.box(x, 2.927, 0.093, 0.322, 0.153, 0.22, dark)
      k.box(x, 2.836, 0.125, 0.276, 0.067, 0.177, '#b3aa91')
    }
  })
  for (const [x, X] of [
    [0.177, 1.689],
    [12.394, 21.271],
    [31.22, 35.764],
  ])
    canopy(k, x, X)
  for (const [l, r] of [
    [3.372, 12.372],
    [17.43, 31.187],
  ]) {
    k.box((l + r) / 2, 3.122, -2.371, r - l, 0.115, 1.268, 'matte:#72695d')
    k.box((l + r) / 2, terrace, -1.886, r - l, 0.105, 0.206, returns)
    k.box((l + r) / 2, 3.786, -1.908, r - l, 0.043, 0.05, dark)
    const n = Math.ceil((r - l) / 2.471)
    for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, 3.618, -1.896, 0.041, 0.32, 0.047, dark)
  }
}

function pitch(k: Kit, l: number, r: number, near: number, far: number, h: number, ridge: number, H: number) {
  for (const d of [near - 0.167, far + 0.158]) {
    cover(
      k,
      [
        [l, h, -d],
        [r, h, -d],
        [r, H, -ridge],
        [l, H, -ridge],
      ],
      coat(tile)
    )
    k.box((l + r) / 2, h - 0.072, -d, r - l, 0.159, 0.114, 'enamel:#cabfa9')
    k.box((l + r) / 2, h - 0.017, -d, r - l, 0.083, 0.164, 'metal:#786f5f')
  }
  k.box((l + r) / 2, H, -ridge, r - l + 0.027, 0.096, 0.174, '#754734')
}

function upper(k: Kit) {
  const parts: [number, number, number, number, number, number, Light[]][] = [
    [0, 3.372, 1.412, 8.994, 5.264, 7.134, [[2.192, 1.618, 3.341, 5.033]]],
    [
      3.372,
      12.372,
      2.879,
      7.889,
      5.264,
      7.134,
      [
        [4.584, 1.786, 3.314, 5.032],
        [6.316, 1.083, 3.839, 5.022],
        [10.076, 0.837, 3.709, 5.026],
      ],
    ],
    [
      12.372,
      17.43,
      1.49,
      7.889,
      5.264,
      7.134,
      [
        [14.127, 0.901, 3.461, 5.019],
        [16.154, 0.897, 3.462, 5.018],
      ],
    ],
    [
      17.43,
      27.456,
      2.879,
      12.86,
      7.245,
      8.149,
      [
        [19.682, 1.673, 3.306, 5.026],
        [22.095, 0.857, 3.523, 5.012],
        [23.851, 1.064, 3.917, 5.01],
        [25.547, 1.132, 3.921, 5.013],
        [26.901, 0.528, 3.903, 5.01],
      ],
    ],
    [
      27.456,
      31.187,
      2.879,
      7.889,
      5.684,
      7.111,
      [
        [28.749, 0.835, 3.314, 5.01],
        [30.463, 0.898, 3.421, 5.016],
      ],
    ],
    [
      31.187,
      street,
      1.487,
      7.889,
      5.684,
      7.111,
      [
        [32.523, 0.891, 3.467, 5.007],
        [34.604, 0.838, 3.46, 5.013],
      ],
    ],
  ]
  for (const [l, r, d, D, ridge, H, open] of parts) {
    const forward = d < doors
    const y = forward ? 3.159 : 3.088
    k.at(0, 0, -d, 0, () => {
      plate(k, rect(l, r, y, eaves), open.map(opening), 0, wall)
      casements(k, open)
    })
    if (forward) {
      k.box((l + r) / 2, y, -1.658, r - l, 0.126, 0.383, returns)
        for (const x of [l, r]) {
          const end = x === 0 || x === street ? doors : 2.881
          k.at(x, 0, 0, Math.PI / 2, () => sheet(k, d, end, y, eaves, 0, wall))
        }
    }
    pitch(k, l, r, d, D, eaves, ridge, H)
  }
  for (const x of [10.379, 17.973, 27.582]) {
    k.box(x, 4.427, -2.805, 0.076, 2.532, 0.082, white)
    strip(k, [x, 5.651, -2.739], [x, 5.439, -2.807], 0.107, 0.087, white)
  }
  for (const [x, d, D, ridge, H] of [
    [0, 1.412, 8.994, 5.264, 7.134],
    [17.436, 2.879, 12.86, 7.245, 8.149],
    [27.45, 2.879, 12.86, 7.245, 8.149],
    [street, 1.487, 7.889, 5.684, 7.111],
  ]) {
    k.at(x, 0, 0, Math.PI / 2, () => {
      plate(
        k,
        [
          [d - 0.167, eaves],
          [D + 0.158, eaves],
          [ridge, H],
        ],
        [],
        0,
        wall
      )
      for (const a of [d - 0.167, D + 0.158])
        strip(k, [a, eaves - 0.05, 0], [ridge, H - 0.053, 0], 0.116, 0.11, returns)
    })
  }
  // Gable cheeks above the recessed balcony.
  for (const x of [3.372, 12.372, 17.43, 31.187]) {
    const ridge = x < 20 ? 5.264 : 5.684,
      H = x < 20 ? 7.134 : 7.111
    k.at(x, 0, 0, Math.PI / 2, () =>
      plate(
        k,
        [
          [1.284, eaves],
          [2.729, eaves],
          [ridge, H],
        ],
        [],
        0,
        returns
      )
    )
  }
}

// The court steps up to three floors on the rear range. The ends and
// secondary elevations follow the returns of the mapped footprint.
function side(k: Kit, x: number, d: number, angle: number, w: number, h: number, centres: number[], rise = 0) {
  k.at(x, 0, -d, angle, () => {
    const outline = rect(0, w, base, h)
    if (rise) outline.splice(3, 0, [w / 2, h + rise])
    const lights: Light[] = []
    for (let j = 0; j < Math.round(h / 2.75); j++) {
      const y = j * 2.699
      for (const c of centres) lights.push([c, 1.387, y + 0.714, y + 2.143])
    }
    plate(k, outline, lights.map(opening), 0, wall)
    // Keep the depth and individual blinds on the smaller court
    // windows. Here the frame sits flat inside a single reveal.
    for (const light of lights) {
      const [c, w, y, Y] = light
      const hole = opening(light)
      reveal(k, hole, hole, 0, 0.111, returns)
      sheet(k, c - w / 2, c + w / 2, y, Y, -0.112, white)
      const seed = c * 7.5 + y * 4.75 + x
      windowGlass(k, c, (y + Y) / 2, -0.097, w - 0.127, Y - y - 0.127, seed, false, room(seed))
      sheet(k, c - 0.022, c + 0.022, y, Y, -0.085, white)
      sheet(k, c - w / 2, c + w / 2, y - 0.06, y, 0.008, sill)
    }
    if (centres.length && w > 5.6)
      k.box(w - 0.219, h / 2 - 0.187, 0.054, 0.087, h + 0.373, 0.092, 'enamel:#d8d0bd')
  })
}

function courtyard(k: Kit) {
  const turn = Math.PI / 2
  side(k, 0, 8.994, -turn, 8.994 - doors, eaves, [2.144, 5.128])
  side(k, street, doors, turn, 7.889 - doors, eaves, [2.383, 4.927])
  side(k, street, 7.889, Math.PI, street - 27.456, eaves, [1.844, 5.914])
  side(k, 27.456, 7.889, turn, 4.971, eaves, [2.4])
  side(k, 27.456, 12.86, Math.PI, 10.026, eaves, [1.65, 5.264, 8.677])
  side(k, 17.43, 12.86, -turn, 4.971, eaves, [2.479])
  side(k, 17.43, 7.889, Math.PI, 14.022, eaves, [2.177, 6.37, 9.49])
  side(k, 3.408, 8.994, Math.PI, 3.408, eaves, [])
  side(k, 3.408, 13.657, -turn, 5.768, eaves, [2.319])
  side(k, 6.716, 7.889, turn, 5.768, eaves, [2.063])
  k.box(5.062, 5.66, -11.178, 3.314, 0.149, 6.084, 'matte:#716862')
  // The wings use their own local X along the ridge. Skip windows
  // where a lower bay meets its neighbour.
  const wing = (
    w: number,
    D: number,
    h: number,
    H: number,
    front: number[],
    right: number[],
    back: number[],
    left: number[]
  ) => {
    side(k, 0, 0, 0, w, h, front)
    side(k, w, 0, turn, D, h, right, H - h)
    side(k, w, D, Math.PI, w, h, back)
    side(k, 0, D, -turn, D, h, left, H - h)
    pitch(k, -0.104, w + 0.087, 0, D, h, D / 2, H)
  }
  k.at(6.69, 0, -13.644, turn, () =>
    wing(
      12.48,
      10.426,
      5.574,
      7.378,
      [2.085, 5.17],
      [5.817, 8.728],
      [1.548, 4.75, 7.749, 10.893],
      [1.746, 5.212]
    )
  )
  k.at(16.293, 0, -20.281, turn, () =>
    wing(
      22.069,
      10.477,
      8.102,
      9.851,
      [1.918, 5.861, 9.288],
      [1.889, 5.242],
      [7.764, 11.676],
      [2.172, 5.724, 8.466]
    )
  )
  k.at(16.276, 0, -35.463, 0, () => wing(6.153, 6.95, 8.119, 9.732, [2.015, 4.421], [], [1.364, 4.524], []))
  k.at(22.412, 0, -35.44, 0, () =>
    wing(11.584, 6.946, 5.491, 7.149, [1.902, 5.39, 9.378], [1.99, 4.897], [1.847, 5.908, 9.827], [])
  )
  k.at(-2.321, 0, -33.558, 0, () =>
    wing(8.243, 8.81, 5.47, 6.684, [1.738, 5.161], [], [1.367, 4.574, 7.062], [1.677, 4.55, 7.211])
  )
  side(k, 16.283, 32.877, 0, 17.692, 3.387, [1.743, 5.347, 9.139, 12.589, 15.885])
  side(k, 33.975, 32.877, turn, 2.634, 3.387, [])
  k.box(25.142, 3.371, -34.184, 17.774, 0.142, 2.707, 'matte:#7e7465')
}

export default {
  id: 'w160135094',
  name: 'Mansel Court',
  view: [624.551, -2435.419, 645.34, -2434.714, 3.181],
  wall,
  roof: 'slate:#875141',
  eaves,
  roofRise: 4.123,
  mass(k, site) {
    along(k, site.points[28], site.points[29], () => {
      front(k)
      upper(k)
      courtyard(k)
    })
    return true
  },
} satisfies BuildingDetail
