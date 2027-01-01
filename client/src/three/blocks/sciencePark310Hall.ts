import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { sheet, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'

const brick = 'stock:#bb9265',
  light = 'metal:#e2dfce',
  shadow = 'brick:#955e46'
const grey = 'metal:#6f7377',
  roof = 'slate:#777573',
  wall = 'render:#d4cdba'
const line: Vec2[] = [
  [48.717, -47.471],
  [43.326, -49.679],
  [37.616, -50.58],
  [32.103, -47.952],
  [28.46, -44.173],
  [26.963, -38.937],
  [26.976, -34.061],
  [28.642, -29.279],
]

// The bays are chords of the rounded brick wall. Above, the outside
// eaves turn into a ring of slate rising towards the flat centre.
const rim = line.map(([x, z]): P3 => [40.18 + 0.612 * (x - 40.18), 10.342, -36.71 + 0.612 * (z + 36.71)])
function curve(k: Kit) {
  const outer = 8.424
  line.slice(1).forEach((b, i) => {
    const a = line[i]
    sheet(k, [[a[0], outer, a[1]], [b[0], outer, b[1]], rim[i + 1], rim[i]], roof)
    k.rod(...rim[i], ...rim[i + 1], 0.059, grey, 5)
    const [x, , z] = rim[i],
      [u, , v] = rim[i + 1]
    sheet(k, [rim[i], rim[i + 1], [u, 8.451, v], [x, 8.451, z]], light)
    along(k, a, b, (w) => {
      const x = w / 2
      k.box(x, 7.775, -0.162, w + 0.096, 1.298, 0.322, brick)
      k.box(x, 8.398, 0.026, w + 0.138, 0.11, 0.176, light)
      for (const p of [0.352, w - 0.352]) k.box(p, 3.571, -0.195, 0.774, 7.316, 0.427, brick)
      if (i === 0 || i === 4) {
        k.at(0.684, 0.174, -0.212, 0, () => glazing(k, w - 1.368, 6.901, 4, clear, light))
        for (const y of [2.08, 4.201, 5.681]) k.box(x, y, -0.152, w - 1.363, 0.066, 0.078, light)
      } else {
        k.box(x, 3.416, -0.251, w - 0.662, 7.354, 0.111, brick)
        for (const low of [0.641, 4.714]) {
          ribbon(k, 0.764, w - 0.764, low, low + 2.252, 3, light)
          k.box(x, low + 2.321, 0.012, w - 1.331, 0.186, 0.093, shadow)
          k.box(x, low - 0.061, 0.044, w - 1.262, 0.121, 0.211, grey)
          panel(k, x, low + 0.867, 0.036, w - 1.511, 0.052, light)
        }
      }
    })
  })
}

function cover(k: Kit) {
  // Keep the service well below the curved coping.
  const start = line[0],
    end = line[line.length - 1]
  const cap: P3 = [55.817, 10.342, -42.75],
    corner: P3 = [36.483, 10.334, -22.734]
  sheet(k, [[start[0], 8.424, start[1]], [61.01, 8.424, -47.843], cap, rim[0]], roof)
  sheet(k, [[61.01, 8.424, -47.843], [61.119, 8.424, -42.764], cap], roof)
  sheet(k, [[end[0], 7.134, end[1]], rim[7], corner], roof)
  const inner: Vec2[] = rim.map(([x, , z]) => [x, z])
  deck(
    k,
    [...inner, [36.483, -22.734], [36.485, -17.211], [61.118, -17.221], [61.117, -42.751], [55.817, -42.75]],
    8.478,
    'metal:#9f9c96'
  )
  for (const [x, z] of [
    [47.214, -27.284],
    [51.628, -27.267],
    [48.171, -39.777],
  ]) {
    k.box(x, 8.946, z, 3.683, 0.977, 2.014, 'ribbedMetal:#868f97')
    for (const dx of [-0.983, 0.983]) k.cyl(x + dx, 9.471, z, 0.513, 0.513, 0.087, grey, 9)
  }
  k.box(42.419, 9.008, -23.883, 7.518, 0.688, 4.285, grey)
  k.box(42.419, 9.512, -23.883, 7.689, 0.079, 4.348, 'glass:#778a94', 0.096)
}

function glassLink(k: Kit) {
  const corner: Vec2 = [30.099, -26.997],
    finish: Vec2 = [30.227, -22.75]
  const start = line[line.length - 1]
  for (const [a, b] of [
    [start, corner],
    [corner, finish],
  ])
    along(k, a, b, (w) => {
      glazing(k, w, 7.041, 3, clear, light)
      k.box(w / 2, 3.648, 0.013, w, 0.236, 0.129, light)
      k.box(w / 2, 7.053, 0.061, w + 0.157, 0.166, 0.461, light)
      if (b === finish) k.at(0, 0.075, 0.089, 0, () => doors(k, w / 2, light))
    })
  // A lower pitched strip connects the round roof to the tall range.
  k.tri([start[0], 7.134, start[1]], [finish[0], 7.134, finish[1]], [36.483, 10.334, -22.734], roof)
  k.tri([start[0], 7.134, start[1]], [corner[0], 7.134, corner[1]], [finish[0], 7.134, finish[1]], roof)
}

// The current letting brief confirms an atrium and breakout space.
// The counter and seats are estimates. The inner doors remain closed.
function inside(k: Kit) {
  k.box(33.724, 1.823, -22.582, 7.045, 3.611, 0.146, wall)
  k.box(34.385, 0.606, -30.169, 0.817, 1.017, 3.574, 'wood:#906843')
  k.box(34.385, 1.158, -30.169, 0.962, 0.104, 3.724, light)
  k.box(30.644, 0.092, -25.268, 1.005, 0.038, 2.285, 'matte:#49453f')
  for (const x of [30.359, 34.328]) k.at(x, 0.078, -40.793, 0, () => lounge(k, 2.544, 'matte:#63645a'))
  k.box(30.248, 0.533, -38.922, 1.541, 0.087, 0.842, 'wood:#aa7d4c')
  k.box(30.248, 0.309, -38.922, 0.216, 0.411, 0.329, grey)
  k.box(34.639, 3.759, -31, 7.847, 0.284, 12.656, 'castConcrete:#c3bca9')
  k.box(36.575, 2.038, -33.336, 0.162, 3.951, 10.873, wall)
  k.box(36.456, 1.258, -31.643, 0.121, 2.438, 1.263, 'wood:#957956')
  for (const z of [-27.212, -32.244]) k.box(32.346, 3.577, z, 0.535, 0.064, 1.67, 'light:#f1e9cd')
}

export function hall(k: Kit) {
  const floor: Vec2[] = [
    ...line,
    [30.099, -26.997],
    [30.227, -22.75],
    [30.224, -16.665],
    [61.092, -16.66],
    [61.01, -47.843],
  ]
  deck(k, floor, 0.071, 'matte:#a49d90')
  deck(k, floor, 6.969, wall, true)
  curve(k)
  cover(k)
  glassLink(k)
  inside(k)
}
