import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { rigid, terrain, type Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { zebra } from '../graftonFittingsParts'
import { conifer } from '../jesusGarden'
import { cycle } from '../madingleyFurniture'
import { blisters } from '../madingleyRoad'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, glazed, hedge, houseDoor, pitched, lampColumn, pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { plot } from '../yardPlan'
import { stripe, yellow } from '../yardParts'
import { garden, yaw } from './plans/goldenHind'
import {
  approaches,
  bays,
  bicycleAt,
  blue,
  border,
  flatYaw,
  flats,
  cabinets,
  chargers,
  evergreens,
  home,
  lamp,
  push,
  rackYaw,
  signals,
  loops,
  wall,
} from './plans/miltonGoldenHind'

const road = 'asphalt:#77736f'
const path = 'asphalt:#696865'
const track = 'asphalt:#996c65'
const kerb = 'concrete:#a19788'
const steel = 'metal:#959894'
const dark = 'metal:#302f2a'

function upright(k: Kit, [x, z]: Vec2, angle: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, draw))
}

// The four sets of studs cross the carriageways. Keep the pedestrian
// route over the cycle loop distinct: just two broad zebra markings.
const crossings = new Set(['w1327899771', 'w1327899772', 'w1327899761', 'w222385635'])
// At the three-way join the centre of the red strip moves towards
// the carriageway. Share the intersections of its two edges across
// the turn so that the separate pavement can continue behind it.
const inner: [number, number, number] = [1923.569, 0.002, -2636.081]
const outer: [number, number, number] = [1923.851, 0.002, -2634.139]
const ribbon: Place['ribbon'] = (k, f, index, s) => {
  // The stop lines and studded crossings replace the usual centre dashes.
  if (approaches.includes(f.id)) return strip(k, s, -s.half, s.half, road, -0.009)
  if (f.id === 'w1327899769' && index === 1) {
    const start = s.point(0, -0.969, 0.002)
    k.tri(start, s.point(0, 0.969, 0.002), outer, track)
    k.tri(start, outer, inner, track)
    return
  }
  if (f.id === 'w222346397') {
    strip(k, s, -1.908, -0.166, path, -0.006)
    strip(k, s, -0.166, -0.042, kerb, 0.001, index === 0 ? 1.809 / s.d : 0)
    if (index === 0) {
      const end = s.point(1, 1.458, 0.002)
      k.tri(inner, outer, end, track)
      k.tri(inner, end, s.point(1, -0.042, 0.002), track)
    } else strip(k, s, -0.042, 1.458, track, 0.002)
    return
  }
  const cycling = f.tags.highway === 'cycleway'
  if (crossings.has(f.id)) {
    const line = f.points.slice(index, index + 2)
    strip(k, s, -s.half, s.half, road, -0.007)
    for (const side of [-1, 1])
      stripe(
        k,
        line,
        [0.15, s.d - 0.11],
        side * (cycling ? 1.084 : 1.206),
        cycling
          ? { wide: 0.245, dash: 0.394, gap: 0.456, y: 0.008 }
          : { wide: 0.106, dash: 0.127, gap: 0.481, y: 0.009 }
      )
    return
  }
  if (!cycling) {
    const h = f.id === 'w1327899768' ? 1.092 : s.half
    strip(k, s, -h, h, f.id === 'w1327899766' ? 'flags:#ad9d8b' : path, -0.004)
    return
  }
  const h = Math.max(s.half, 0.969)
  // The slip off King's Hedges Road starts in the traffic lane.
  const start = f.id === 'w1327899764' ? 0.428 : f.id === 'w1327899797' ? 0.292 : 0
  if (start) strip(k, s, -h, h, road, -0.008, 0, start)
  strip(k, s, -h, h, track, 0.002, start)
}

function edging(k: Kit, line: Vec2[], high = 0.018) {
  along(k, line, 2.266, (w) => k.box(0, high - 0.063, 0, w - 0.006, 0.126, 0.129, kerb))
}

function islands(k: Kit) {
  // The far edge of the bus-deck photograph gives the width across
  // the stop lines. Flare out from the normal carriageway at each end.
  const near: Vec2[] = [
    [1916.5, -2627.4],
    [1923.716, -2633.618],
    [1941.825, -2654.009],
    [1949.514, -2657.375],
  ]
  pave(
    k,
    [
      [1888.77, -2639.004],
      [1897.711, -2633.297],
      [1902.6, -2629.6],
      [1905.4, -2627.8],
      [1907.163, -2625.362],
      [1909.139, -2624.187],
      [1910.619, -2624.059],
      [1913.4, -2625.4],
      ...near,
      [1926, -2624.2],
      [1930.6, -2613.1],
      [1925.4, -2613.2],
      [1913.713, -2609.644],
      [1909.711, -2610.039],
      [1896.1, -2618.1],
      [1892.4, -2618.8],
      [1885.181, -2629.28],
      [1884.581, -2634.956],
    ],
    -0.012,
    road
  )
  edging(k, near, 0.086)
  for (const r of [0.238, 0.369]) stripe(k, near, [0.14, 36.58], r, { finish: yellow, wide: 0.056, y: 0.005 })
  stripe(k, near, [7.55, 36.58], 3.46, { wide: 0.098, dash: 2.18, gap: 3.91, y: 0.004 })

  const island: Vec2[] = [
    [1904.149, -2628.727],
    [1908.933, -2629.541],
    [1914.436, -2626.997],
    [1913.4, -2625.4],
    [1911.975, -2624.278],
    [1910.619, -2624.059],
    [1909.139, -2624.187],
    [1907.163, -2625.362],
    [1905.4, -2627.8],
  ]
  pave(k, island, 0.001, 'flags:#a99f93')
  edging(k, [...island, island[0]])
  // The pale strips separate the red track, the grass triangle and
  // the black footway beside the pub. Leave gaps at the crossings.
  edging(k, [
    [1910.673, -2631.995],
    [1916.735, -2633.917],
    [1923.531, -2636.132],
  ])
  edging(k, [
    [1916.796, -2628.724],
    [1912.464, -2630.579],
    [1923.883, -2634.096],
  ])
  edging(k, [
    [1901.304, -2631.645],
    [1905.765, -2630.343],
  ])
  edging(k, [
    [1902.547, -2634.064],
    [1907.956, -2633.994],
  ])
  pave(
    k,
    [
      [1911.684, -2633.918],
      [1916.705, -2633.952],
      [1911.684, -2632.244],
    ],
    0.004,
    'flags:#ada79b'
  )
  pave(
    k,
    [
      [1898.855, -2631.765],
      [1901.76, -2629.929],
      [1900.901, -2628.646],
      [1897.336, -2631.474],
    ],
    -0.001,
    'flags:#b3a996'
  )
  pave(k, plot([1917.644, -2630.898], -0.461, 1.009, 0.781), 0.007, kerb)
  pave(k, plot([1917.644, -2630.898], -0.461, 0.765, 0.539), 0.013, 'metal:#79766e')
  // Give way at the merge and stop short of both signal crossings.
  stripe(
    k,
    [
      [1905.924, -2632.069],
      [1905.476, -2630.582],
    ],
    [0, 1.522],
    0,
    { wide: 0.117, dash: 0.244, gap: 0.148, y: 0.01 }
  )
  stripe(
    k,
    [
      [1894.311, -2631.737],
      [1891.828, -2629.124],
    ],
    [0, 3.561],
    0,
    { wide: 0.202, y: 0.006 }
  )
  stripe(
    k,
    [
      [1918.235, -2627.635],
      [1923.491, -2622.906],
    ],
    [0, 7.062],
    0,
    { wide: 0.199, y: 0.006 }
  )

  terrain(k, () => {
    blisters(k, [1912.578, -2624.652], [1914.183, -2626.203], -0.86)
    blisters(k, [1904.481, -2628.368], [1906.273, -2627.005], -0.826)
    blisters(k, [1895.345, -2618.897], [1896.876, -2617.414], 0.779)
    blisters(k, [1924.591, -2612.455], [1926.143, -2614.012], 0.807)
    blisters(k, [1908.357, -2631.814], [1910.224, -2631.829], -0.833)
    blisters(k, [1908.352, -2629.412], [1910.232, -2629.421], 0.686)
    cycle(k, 1919.443, -2624.468, 0.778)
    cycle(k, 1899.087, -2626.003, -0.751)
  })
  zebra(k, [1909.274, -2631.712], [1909.291, -2629.516], 1.793, 0.016)
}
// No. 6, car park elevation. The front gable, dark dormer and
// separate stair to the upper door are visible over the boundary.
// Keep the stairs decorative and the flats private.
function apartments(k: Kit) {
  const chalk = 'render:#eee8da',
    trim = '#e7e4d7',
    grey = 'metal:#474949'
  const [x, z] = flats(0, 0)
  k.at(x, 0, z, flatYaw, () => {
    // The survey has a low end and two roof widths. The step in the
    // outline at 11.3 m stands forward on the car-park side only.
    k.box(1.095, 1.326, -3.269, 2.19, 3.361, 6.538, chalk)
    k.box(1.087, 3.036, -3.268, 2.279, 0.156, 6.69, grey)
    k.box(6.749, 2.425, -3.264, 9.118, 5.921, 6.527, chalk)
    k.box(18.614, 2.417, -2.533, 14.611, 5.816, 7.956, chalk)
    k.at(6.747, 0, -3.27, 0, () =>
      pitched(k, {
        w: 4.56,
        d: 3.27,
        eaves: 5.388,
        ridge: 7.582,
        wall: chalk,
        finish: 'slate:#4d5050',
        over: 0.113,
        verge: 0.07,
      })
    )
    k.at(18.614, 0, -2.533, 0, () =>
      pitched(k, {
        w: 7.307,
        d: 3.979,
        eaves: 5.331,
        ridge: 7.795,
        wall: chalk,
        finish: 'plain:#85523b',
        over: 0.146,
        verge: 0.082,
      })
    )
    k.box(6.761, 6.151, -1.494, 8.241, 2.569, 2.929, grey)
    k.box(6.742, 7.463, -1.501, 8.382, 0.094, 3.053, 'metal:#727671')
    k.at(5.434, 0, -1.513, Math.PI / 2, () =>
      pitched(k, {
        w: 1.641,
        d: 3.277,
        eaves: 5.369,
        ridge: 7.795,
        wall: chalk,
        finish: 'slate:#535552',
        over: 0.056,
        verge: 0.058,
      })
    )
    k.at(5.434, 0, 0.144, 0, () => {
      glazed(k, 0, 5.584, 1.031, 1.712, { lights: 1, frame: '#353737', glass: 'glass:#aaa9a0' })
      k.box(0, 5.453, 0.424, 1.986, 0.181, 0.931, grey)
      k.box(0, 5.986, 0.861, 1.793, 0.893, 0.032, 'glass:#b6c7bd')
      for (const u of [-0.922, 0.922]) {
        k.box(u, 5.99, 0.481, 0.032, 0.889, 0.764, 'glass:#b6c7bd')
        k.box(u, 5.968, 0.863, 0.04, 0.925, 0.041, steel)
      }
      k.box(0, 6.455, 0.863, 1.904, 0.039, 0.058, grey)
    })
    glazed(k, 7.158, 3.754, 1.013, 1.164, { frame: trim })
    k.at(9.952, 0, -0.023, 0, () => glazed(k, 0, 6.002, 0.953, 1.086, { lights: 1, frame: '#33383b' }))
    houseDoor(k, 9.875, 2.756, trim, trim, false)
    k.box(9.883, 2.615, 0.761, 2.275, 0.186, 1.453, steel)
    k.box(9.889, 5.011, 0.3, 2.343, 0.1, 0.724, 'plain:#825034', 0.265)
    for (let i = 0; i < 16; i++)
      k.box(5.331 + 0.22 * i, 0.087 + i * 0.165, 0.813, 0.239, 0.183, 1.132, 'concrete:#a8a498')
    for (const h of [-0.062, 0.991]) {
      k.rod(5.236, 0.144 + h, 1.365, 8.794, 2.697 + h, 1.365, 0.037, trim, 7)
      k.box(9.917, 2.697 + h, 1.365, 2.246, 0.061, 0.049, trim)
    }
    for (let i = 0; i < 24; i++) {
      const a = Math.min(i / 15, 1)
      k.box(5.236 + i * 0.237, 0.606 + a * 2.553, 1.365, 0.025, 1.036, 0.025, trim)
    }
    for (const u of [9.066, 10.754]) k.box(u, 1.126, 1.153, 0.106, 2.896, 0.111, steel)
    k.cyl(2.239, 2.565, 0.095, 0.047, 0.057, 5.537, dark, 7)
    k.at(11.323, 0, 1.454, 0, () => {
      for (let i = 0; i < 6; i++) {
        const u = 1.194 + 2.423 * i
        glazed(k, u, 3.341, 1.233, 1.393, { frame: trim, transom: 0.779 })
        if (i === 1 || i === 4) houseDoor(k, u, 0.081, '#445558')
        else glazed(k, u, 0.682, 1.351, 1.532, { frame: trim, transom: 0.739 })
      }
    })
    k.at(25.908, 0, -6.532, Math.PI, () => {
      for (let i = 0; i < 9; i++)
        for (const y of [0.851, 3.399]) glazed(k, 1.425 + i * 2.605, y, 1.24, 1.251, { frame: trim })
    })
    k.at(-0.012, 0, -3.265, -Math.PI / 2, () => {
      houseDoor(k, -2.457, 0.082, '#415255')
      glazed(k, 0.543, 0.563, 4.026, 1.992, { frame: '#484b4a', lights: 4, transom: 0.721 })
    })
    k.at(25.939, 0, -2.51, Math.PI / 2, () => {
      for (const u of [-2.164, 2.109]) for (const y of [0.856, 3.334]) glazed(k, u, y, 1.069, 1.347)
    })
  })
}

// Two slim control boxes and the shared-route disc stand in the
// narrowing space between the footway and the loop.
function controls(k: Kit) {
  for (const [at, angle, go] of signals) signal(k, at, [angle], go)
  lampColumn(k, ...lamp, 0.36, 8.817)
  for (const [p, angle] of push)
    upright(k, p, angle, () => {
      k.cyl(0, 1.027, 0, 0.043, 0.049, 2.273, steel, 8)
      for (const y of [1.022, 1.573]) {
        k.box(0, y, 0.091, 0.172, 0.336, 0.142, 'enamel:#e1b123')
        k.box(0, y, 0.168, 0.154, 0.321, 0.021, dark)
        k.cyl(0, y + 0.047, 0.186, 0.036, 0.038, 0.023, y > 1.4 ? '!#d53d2c' : steel, 8, Math.PI / 2)
      }
    })
  for (const p of cabinets)
    upright(k, p, 0.143, () => {
      k.box(0, 0.064, 0, 0.868, 0.207, 0.486, 'metal:#787974')
      k.box(0, 0.716, 0, 0.853, 1.168, 0.455, 'metal:#afb0a6')
      k.box(0, 1.303, 0, 0.877, 0.051, 0.473, 'metal:#a0a19a')
      for (const s of [-1, 1]) {
        k.box(s * 0.209, 0.728, 0.232, 0.407, 1.09, 0.025, 'metal:#a7ada4')
        k.box(s * 0.049, 0.758, 0.253, 0.024, 0.117, 0.021, dark)
      }
      k.box(0.432, 1.166, 0, 0.013, 0.087, 0.09, dark)
    })
  upright(k, blue, 1.313, () => {
    k.cyl(0, 1.273, 0, 0.033, 0.039, 2.805, steel, 8)
    const disc = (x: number, y: number, z: number, r: number, tint: string) =>
      k.cyl(x, y, z, r, r, 0.007, tint, 18, Math.PI / 2)
    const white = '#ecebe4',
      face = '#175f9f'
    disc(0, 2.604, 0.061, 0.271, white)
    disc(0, 2.604, 0.071, 0.254, face)
    k.box(0, 2.604, 0.081, 0.012, 0.481, 0.013, white)
    for (const x of [-0.182, -0.071]) {
      disc(x, 2.578, 0.082, 0.041, white)
      disc(x, 2.578, 0.091, 0.029, face)
    }
    const bar = (x: number, y: number, u: number, v: number) => k.rod(x, y, 0.103, u, v, 0.103, 0.009, white, 5)
    bar(-0.182, 2.578, -0.136, 2.651)
    bar(-0.136, 2.641, -0.071, 2.578)
    bar(-0.152, 2.586, -0.067, 2.639)
    disc(0.123, 2.691, 0.083, 0.026, white)
    bar(0.119, 2.667, 0.121, 2.574)
    bar(0.072, 2.608, 0.118, 2.652)
    bar(0.118, 2.652, 0.166, 2.599)
    for (const x of [0.071, 0.164]) bar(0.121, 2.574, x, 2.511)
  })
}

// The operator still lists this site after the refurbishment.
// https://evyve.co.uk/locations/east-of-england/cambridgeshire/milton-road-355/
function charger(k: Kit) {
  k.box(0, 0.059, 0, 1.037, 0.162, 0.669, kerb)
  k.box(0, 0.998, 0, 0.941, 1.793, 0.598, 'enamel:#e3e4d9')
  k.box(0, 1.003, -0.307, 0.821, 1.686, 0.034, 'enamel:#205447')
  k.box(0, 1.003, 0.307, 0.821, 1.686, 0.034, 'enamel:#296053')
  k.sign(0, 1.452, 0.332, 0.681, 0.196, 'evyve', 'transparent', '#f2f6ec', 0, { border: false })
  k.box(0, 1.217, 0.334, 0.255, 0.202, 0.044, dark)
  k.box(0, 1.237, 0.367, 0.206, 0.113, 0.018, 'glass:#658f93')
  for (const side of [-1, 1]) {
    k.at(side * 0.473, 0, 0, (side * Math.PI) / 2, () => {
      k.box(0, 1.004, 0.008, 0.522, 1.656, 0.013, 'enamel:#235547')
      k.sign(0, 1.456, 0.019, 0.446, 0.137, 'evyve', 'transparent', '#f2f6ec', 0, { border: false })
    })
    const cable: Vec2[] = [
      [0.465, 1.741],
      [0.594, 1.55],
      [0.672, 0.773],
      [0.656, 0.399],
      [0.568, 0.362],
      [0.514, 0.443],
      [0.499, 1.09],
    ]
    for (let i = 1; i < cable.length; i++)
      k.rod(
        side * cable[i - 1][0],
        cable[i - 1][1],
        0.076,
        side * cable[i][0],
        cable[i][1],
        0.076,
        0.024,
        dark,
        6
      )
    k.box(side * 0.486, 1.127, 0.076, 0.088, 0.214, 0.096, dark)
  }
}

function forecourt(k: Kit) {
  pave(
    k,
    [
      wall[0],
      [1921.29, -2637.07],
      [1922.88, -2638.86],
      [1924.01, -2638.004],
      [1922.453, -2635.066],
      [1900.447, -2634.985],
    ],
    -0.009,
    path
  )
  pave(
    k,
    [
      [1885.301, -2657.995],
      [1890.925, -2665.133],
      garden(0, -22.653),
      garden(-1.793, 0),
      [1912.359, -2636.856],
      wall[0],
      [1898.736, -2637.39],
      [1891.995, -2644.323],
      [1895.577, -2647.21],
    ],
    -0.018,
    'asphalt:#927d76'
  )
  along(k, wall, 4.392, (w) => {
    k.box(0, 0.152, 0, w + 0.013, 0.492, 0.241, 'brick:#9e6146')
    k.box(0, 0.435, 0, w + 0.018, 0.099, 0.287, 'stone:#94816d')
    k.box(-w / 2, 0.314, 0, 0.381, 0.846, 0.334, 'brick:#a76244')
    k.box(-w / 2, 0.768, 0, 0.459, 0.075, 0.414, 'stone:#ac9783')
  })
  for (const p of chargers) upright(k, p, Math.PI, () => charger(k))
  for (let i = 0; i <= 5; i++) {
    const x = 1901.17 + i * 2.579
    stripe(
      k,
      [
        [x, -2637.263],
        [x, -2642.59],
      ],
      [0, 5.328],
      0,
      { wide: 0.081, y: -0.003 }
    )
  }
  for (let i = 0; i <= 3; i++) {
    const v = -21.467 + i * 2.502
    stripe(k, [garden(-1.763, v), garden(-6.631, v)], [0, 4.863], 0, { wide: 0.074, y: -0.003 })
  }
  for (const car of bays) parkedCar(k, car)
  // n2180230043 records twelve wall loops, fixed here to the
  // brick plinth beneath the existing hedge beside the pub.
  for (const p of loops)
    upright(k, p, rackYaw, () => {
      for (const u of [-0.094, 0.094]) k.rod(u, 0.186, 0.051, u, 0.267, -0.297, 0.019, steel, 6)
      k.rod(-0.094, 0.267, -0.297, 0.094, 0.267, -0.297, 0.019, steel, 6)
    })
  upright(k, bicycleAt, rackYaw, () => bicycle(k, '#57453a', false))
}

function verges(k: Kit) {
  hedge(k, border, 1.523, 0.831, '#637338')
  pave(
    k,
    [
      flats(-3.28, 0),
      flats(11.34, 0),
      flats(11.34, 1.407),
      flats(26, 1.407),
      flats(26, 5.787),
      flats(0.272, 6.045),
      flats(-3.211, 3.309),
    ],
    -0.017,
    'asphalt:#887d70'
  )
  for (const [i, p] of evergreens.entries())
    conifer(k, ...p, 5.738, i ? 2.093 : 2.337, 7980071 + i, false, i ? '#455631' : '#4e622f')
  for (const [u, v, h] of [
    [-5.997, -1.879, 2.933],
    [-4.273, -1.492, 3.716],
    [-2.796, -2.324, 3.211],
    [-1.332, -1.788, 3.876],
    [6.043, -2.417, 3.352],
    [8.038, -1.939, 3.418],
    [11.35, -2.251, 1.576],
    [25.364, -2.792, 1.221],
    [30.725, -3.133, 1.392],
    [42.151, 0.064, 1.628],
    [63.7, -1.288, 1.519],
  ])
    shrub(k, ...home(u, v), h, '#5a7039')
  // Short vehicle crossovers in the verge. The continuous shared
  // path remains visible across all of them.
  for (const u of [16.083, 18.918, 34.71, 37.371, 50.599, 57.809, 74.216]) {
    const off = -0.012 * u
    pave(
      k,
      [
        home(u - 1.272, -7.306 + off),
        home(u + 1.272, -7.306 + off),
        home(u + 1.538, -11.979 + off),
        home(u - 1.538, -11.979 + off),
      ],
      -0.02,
      'asphalt:#908a80'
    )
  }
}

export default {
  ribbon,
  homes: { w127965068: apartments },
  *paint(k) {
    islands(k)
    yield
    controls(k)
    yield
    forecourt(k)
    yield
    verges(k)
  },
} satisfies Place
