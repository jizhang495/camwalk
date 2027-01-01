import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, garageDoor, glazed, houseDoor, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { bungalow, bungalowYaw, gate, gardenGate, stable, stableYaw, yard } from './plans/fenRectoryStables'

// From the western approach to St Mary's. Keep the edge of the flat roof
// below the tower, and the white stable gable clear of the enclosure.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=12
const turn = Math.PI / 2
const milk = '#eeeade'
const painted = 'paintedStock:#f0eee8'
const slate = 'slate:#59575a'
const pipe = 'metal:#4e4a45'

function ironGate(k: Kit, line: Vec2[], top: number) {
  const black = 'enamel:#453e34'
  along(k, line, 2, (span) => {
    const n = Math.round(span / 0.137)
    for (let j = 1; j < n; j++) k.box(span * (j / n - 0.5), 0.536 * top, 0, 0.018, 0.918 * top, 0.018, black)
    for (const y of [0.103, top - 0.074]) k.box(0, y, 0, span, 0.044, 0.034, black)
    for (const s of [-1, 1]) k.box(s * (span / 2 - 0.024), top / 2, 0, 0.042, top, 0.041, black)
  })
}

// From the large double window the rendered flank runs straight back
// to the plain buff end. A narrow shadow separates the two flat roofs.
function lowRange(k: Kit, width: number, depth: number, h: number, wall: string) {
  k.box(0, (h - 0.767) / 2, 0, width, h + 0.433, depth, wall)
  k.box(0, h - 0.152, 0, width + 0.572, 0.134, depth + 0.572, '#6e695c')
  k.box(0, h - 0.077, 0, width + 0.734, 0.169, depth + 0.723, milk)
  k.box(0, h + 0.025, 0, width + 0.709, 0.051, depth + 0.699, 'metal:#706e64')
}

function bungalowFront(k: Kit) {
  const warm = 'stock:#e4d7b7',
    cream = 'render:#e2d8c0'
  k.at(9.396, 0, -4.96, 0, () => lowRange(k, 19.02, 10.107, 3.017, warm))
  k.at(6.954, 0, 3.763, 0, () => lowRange(k, 6.52, 7.488, 2.812, cream))
  k.at(3.694, 0, 0, -turn, () => {
    glazed(k, 1.265, 0.823, 2.203, 1.291, { lights: 2, frame: milk, glass: 'glass:#414e59' })
    glazed(k, 5.254, 0.817, 0.996, 1.321, { lights: 1, frame: milk, glass: 'glass:#49555c' })
    k.box(3.22, 1.511, 0.009, 1.654, 1.278, 0.046, 'paintedStock:#c6bda5')
    downpipe(k, 7.163, 0.088, 2.662, '#ece5d2')
  })
  k.at(0, 0, 7.507, 0, () => {
    garageDoor(k, 7.337, -0.053, 3.87, '#a5a49a', milk)
    for (const x of [5.39, 9.283]) k.box(x, 1.063, 0.079, 0.091, 2.294, 0.102, milk)
    k.box(7.337, 2.19, 0.082, 4.034, 0.172, 0.143, milk)
    downpipe(k, 9.962, 0.081, 2.665, '#dfdacb')
  })
  k.at(0, 0, 0.094, 0, () => {
    glazed(k, 1.537, 0.84, 1.797, 1.291, { lights: 2 })
    houseDoor(k, 11.557, 0.132, '#77604b', milk)
    glazed(k, 12.463, 0.406, 0.592, 1.767, { lights: 1 })
    glazed(k, 15.883, 0.911, 3.673, 1.25, { lights: 4, frame: milk })
    downpipe(k, 18.624, 0.081, 2.893, pipe)
  })
  k.at(9.397, 0, -10.014, Math.PI, () => {
    for (const x of [-6.862, -1.692, 6.79]) glazed(k, x, 1.139, 2.443, 1.16, { lights: 3 })
    houseDoor(k, 3.541, 0.294, '#9e9881', milk)
  })
}

// The raised cheeks carry the smaller roofs into the slate slope.
// Set the forward edges clear of the gutter on the main roof.
function dormer(k: Kit, u: number) {
  k.box(u, 4.393, -1.071, 2.207, 1.809, 2.601, painted)
  k.at(u, 0, -1.569, turn, () =>
    pitched(k, {
      w: 1.7985,
      d: 1.1035,
      eaves: 5.2975,
      ridge: 6.609,
      finish: slate,
      wall: painted,
      over: 0.087,
      verge: 0.119,
      trim: milk,
    })
  )
  k.at(u, 0, 0.23, 0, () => {
    k.box(0, 4.354, -0.005, 1.319, 1.435, 0.041, '#787461')
    glazed(k, 0, 3.687, 1.215, 1.322, { frame: milk, transom: 0.703, lights: 2 })
    k.box(0, 3.588, 0.073, 1.43, 0.082, 0.198, 'stone:#a5a092')
  })
}

function court(k: Kit) {
  for (const u of [2.149, 6.826, 12.782]) dormer(k, u)
  for (const u of [1.123, 2.232, 4.885, 7.196, 12.351, 14.37]) {
    const y = 0.857 + 0.018 * u
    k.box(u, y + 0.751, 0.014, 0.822, 1.684, 0.046, '#80786c')
    windowGlass(k, u, y + 0.756, 0.042, 0.692, 1.532, Math.round(13 * u))
    for (const s of [-1, 1]) k.box(u + s * 0.36, y + 0.749, 0.067, 0.049, 1.596, 0.051, milk)
    for (const h of [-0.029, 1.113, 1.512]) k.box(u, y + h, 0.067, 0.752, 0.054, 0.058, milk)
    k.box(u, y - 0.089, 0.091, 0.997, 0.112, 0.241, 'stone:#c1b8a3')
  }
  houseDoor(k, 9.571, 0.28, '#4c5347', milk)
  k.box(9.571, 2.626, 0.173, 1.523, 0.114, 0.432, '#e6e0d4')
  for (const u of [0.173, 5.751, 16.976]) downpipe(k, u, 0.098, 3.987, pipe)
}

function oldStables(k: Kit) {
  k.box(5.631, 1.794, -8.625, 6.952, 4.604, 17.25, painted)
  k.at(5.631, 0, -8.625, turn, () =>
    pitched(k, {
      w: 8.625,
      d: 3.476,
      eaves: 4.096,
      ridge: 6.936,
      finish: slate,
      wall: painted,
      over: 0.098,
      verge: 0.123,
      trim: '#e0dcd5',
    })
  )
  k.at(9.107, 0, 0, turn, () => court(k))
  k.box(1.079, 1.009, -2.855, 2.171, 2.985, 5.598, painted)
  k.box(1.142, 2.52, -2.782, 2.483, 0.192, 5.934, '#ddd8ce')
  k.at(1.111, 0, -0.056, 0, () => garageDoor(k, 0, -0.241, 1.876, '#57524c', milk))
  k.box(8.379, 3.556, 0.033, 0.362, 0.38, 0.091, '#324456')
  k.box(8.365, 3.596, 0.097, 0.212, 0.091, 0.052, '#8294a1')
  downpipe(k, 2.37, 0.104, 4.077, '#b2aea6')
  k.at(2.155, 0, 0, -turn, () => {
    for (const x of [-15.431, -10.719, -7.623])
      glazed(k, x, 1.064, 1.32, 1.292, { frame: milk, transom: 0.695 })
  })
  k.at(5.631, 0, -17.25, Math.PI, () => glazed(k, 0, 1.219, 1.713, 1.32, { lights: 3, frame: milk }))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    ironGate(k, gate, 1.167)
    ironGate(k, gardenGate, 1.333)
  },
  homes: {
    w211713403: (k) =>
      rigid(k, 4.453, () => k.at(bungalow[0], 0, bungalow[1], bungalowYaw, () => bungalowFront(k))),
    w211713420: (k) => rigid(k, 3.961, () => k.at(stable[0], 0, stable[1], stableYaw, () => oldStables(k))),
  },
} satisfies Place
