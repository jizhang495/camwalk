import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { beam } from '../regional/conduitShell'
import { gateColumns, oneZeroOne } from '../regional/places/plans/sciencePark101'
import { panel } from '../wallPanel'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing, guard } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const ink = 'metal:#2f353b',
  cladding = 'metal:#515961',
  eave = 12.695,
  top = 13.18
const outer: Vec2[] = [
  [-4.64, -55.423],
  [-4.64, -35.85],
  [-2.03, -35.85],
  [-2.03, -6.21],
  [49.917, -6.21],
  [55.174, -24.745],
  [68.414, -23.39],
  [72.002, -43.09],
]
const lid: Vec2[] = [[-4.699, -55.423], [-4.699, -0.779], [49.917, -0.779], ...outer.slice(5)]

function office(k: Kit, w: number, glazed = false) {
  k.box(w / 2, -0.104, 0, w, 0.493, 0.173, ink)
  const module = Math.round(w / (glazed ? 1.63 : 1.938))
  for (let i = 0; i < 3; i++) {
    const y = i * 4.171,
      lo = y + (glazed ? 0.089 : 0.887),
      hi = y + (glazed ? 3.839 : 3.133)
    panel(k, w / 2, y + 2.085, -0.033, w, 4.171, glazed ? 'glass:#27373c' : cladding)
    ribbon(k, 0, w, lo, hi, module, ink)
    if (glazed) k.box(w / 2, y + 3.12, 0.031, w, 0.052, 0.066, ink)
    else k.box(w / 2, y + 3.619, 0.011, w, 0.041, 0.034, ink)
  }
  panel(k, w / 2, eave - 0.095, -0.024, w, 0.19, ink)
  if (glazed)
    for (let i = 0; i <= module; i++) k.box((i * w) / module, eave / 2, 0.035, 0.046, eave, 0.081, ink)
}

// Four flights. The landing at each office level reaches back to the
// curtain wall. The shorter intermediate landings sit on the strings.
function fireEscape(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const high = i % 2 === 0,
      x = 3.84 + Math.floor(i / 2) * 9.323 + (high ? 0 : 4.319),
      y = 8.431 - i * 2.084
    const width = high ? 2.237 : 1.276,
      rear = high ? -6.184 : -3.816
    k.box(x - width / 2, y - 0.124, (rear - 2.228) / 2, width, 0.232, -2.228 - rear, ink)
    guard(
      k,
      [
        [x - width, -2.228],
        [x, -2.228],
      ],
      y
    )
    if (high) {
      for (const s of [0, width])
        guard(
          k,
          [
            [x - s, rear],
            [x - s, i === 0 && s > 0 ? -2.228 : -3.816],
          ],
          y
        )
      k.box(x - 1.177, y + 1.138, -6.123, 1.44, 2.256, 0.088, ink)
      k.box(x - 1.177, y + 1.333, -6.063, 1.258, 1.671, 0.063, 'glass:#44555a')
    } else
      guard(
        k,
        [
          [x - width, rear],
          [x, rear],
        ],
        y
      )
    for (let j = 0; j < 12; j++)
      k.box(x + 0.128 + j * 0.254, y - (j + 1) * 0.1737 - 0.034, -3.024, 0.278, 0.071, 1.591, ink)
    for (const z of [-2.263, -3.782]) {
      for (const v of [-0.214, 0.523, 1.064]) {
        beam(
          k,
          [x, y + v, z],
          [x + 3.049, y + v - 2.084, z],
          v < 0 ? 0.264 : 0.039,
          0.063,
          v < 0 ? ink : silver
        )
      }
      for (let j = 0; j <= 3; j++) k.box(x + j * 1.014, y + 0.328 - j * 0.694, z, 0.045, 1.503, 0.051, ink)
    }
  }
}

function atrium(k: Kit, w: number) {
  // The July 2023 views show three full-height bays, glazed gallery
  // sides, a small glass vestibule and large suspended drum lights.
  const depth = 18.4,
    mid = w / 2,
    top = 11.65
  k.box(mid, -0.034, -depth / 2, w, 0.256, depth, 'flags:#d5cfc4')
  k.box(mid, top + 0.115, -depth / 2, w, 0.221, depth, 'render:#ddd9d1')
  k.box(mid, top / 2, -depth, w, top, 0.176, 'render:#7f7568')
  glazing(k, w, top, 3, clear, ink)
  for (const y of [0.848, 3.029, 3.592, 4.208, 5.193, 7.445, 8.233, 9.208]) {
    const thick = y === 4.208 || y === 8.233
    k.box(mid, y, 0, w, thick ? 0.224 : 0.047, thick ? 0.218 : 0.072, ink)
  }
  panel(k, mid, (top + eave) / 2, 0, w, eave - top, 'glass:#233036')
  for (const side of [-1, 1]) {
    const x = mid + (side * w) / 2
    k.at(x, 0, -depth / 2, (side * Math.PI) / 2, () => {
      panel(k, 0, top / 2, 0, depth, top, 'glass:#779397')
      for (let i = -6; i <= 6; i++) k.box(i * 1.52, top / 2, 0, 0.061, top, 0.076, ink)
      for (const y of [4.22, 8.36]) {
        k.box(0, y - 0.482, -0.073, depth, 0.934, 0.176, 'ribbedMetal:#a5a6a7')
        for (let j = 0; j < 6; j++)
          k.box(0, y - 0.141 - j * 0.144, -0.169, depth, 0.044, 0.041, 'metal:#676d72')
        for (let i = -5; i <= 5; i++) k.box(i * 1.52, y - 0.482, -0.172, 0.049, 0.935, 0.082, ink)
        k.box(0, y, -0.114, depth, 0.078, 0.146, ink)
      }
    })
  }
  k.box(mid, 0.112, -0.736, 1.798, 0.021, 1.436, 'matte:#3e4040')
  k.box(mid, 2.776, 0.595, 2.834, 0.076, 1.18, 'glass:#669591')
  panel(k, mid, 1.318, 1.18, 2.82, 2.539, clear)
  for (const s of [-1, 1]) {
    k.at(mid + s * 1.41, 0, 0.589, (s * Math.PI) / 2, () => panel(k, 0, 1.316, 0, 1.18, 2.545, clear))
    k.box(mid + s * 0.623, 1.243, 1.199, 0.072, 2.385, 0.102, silver)
    k.box(mid + s * 1.403, 1.355, 1.178, 0.029, 2.734, 0.042, 'metal:#8aaba9')
    k.box(mid + s * 1.41, 0.078, 0.581, 0.053, 0.124, 1.161, 'metal:#87a6a6')
    panel(k, mid + s * 1.063, 1.713, 1.208, 0.168, 0.224, 'matte:#dee8e2')
    panel(k, mid + s * 0.112, 1.387, 1.206, 0.159, 0.117, 'matte:#e5dfd3')
    for (const y of [0.893, 1.466])
      for (let i = 1; i <= 6; i++) panel(k, mid + s * i * 0.211, y, 1.195, 0.051, 0.053, '#dedfd6')
    k.box(mid, 1.236 + s * 1.172, 1.204, 1.324, 0.073, 0.112, silver)
  }
  k.box(mid, 2.384, 1.257, 0.251, 0.078, 0.061, ink)
  k.cyl(mid + 1.746, 0.525, -0.82, 0.218, 0.203, 0.839, silver, 10)
  k.cyl(mid + 1.746, 0.957, -0.82, 0.169, 0.169, 0.017, ink, 10)
  // Keep a neutral desk and a short curve of blue seating. The tenant
  // fit-out is changing so omit the earlier logos and workstations.
  k.box(0.773, 0.528, -4.377, 1.298, 0.892, 4.482, '#c3bfb9')
  k.box(0.823, 1.012, -4.378, 1.469, 0.098, 4.591, '#ebe4d9')
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 0.5 + (i * Math.PI) / 6
    k.at(w - 1.74, 0, -2.414, -a, () => {
      k.box(0, 0.485, 1.279, 0.673, 0.238, 0.626, '#283951')
      k.box(0, 0.748, 1.52, 0.78, 0.463, 0.167, '#33486a')
    })
  }
  k.cyl(w - 1.74, 0.463, -2.414, 0.077, 0.294, 0.738, ink, 10)
  k.cyl(w - 1.74, 0.844, -2.414, 0.658, 0.658, 0.057, '#e6e1d8', 18)
  for (const [x, y, z, r] of [
    [6.557, 9.734, -3.729, 1.207],
    [5.338, 10.173, -3.242, 0.963],
    [7.431, 9.936, -5.781, 0.713],
  ]) {
    k.cyl(x, (top + y) / 2, z, 0.018, 0.018, top - y, silver, 6)
    k.cyl(x, y, z, r, r, 1.203, 'matte:#d5ccb9', 18)
    k.cyl(x, y - 0.61, z, r * 0.969, r * 0.969, 0.024, 'light:#fff0d6', 18)
  }
}

function shell(k: Kit) {
  deck(k, lid, top, '#858989')
  deck(k, lid, eave, 'render:#d6d0c4', true)
  for (let i = 0; i < lid.length; i++)
    along(k, lid[i], lid[(i + 1) % lid.length], (w) =>
      k.box(w / 2, (top + eave) / 2, 0, w, top - eave, 0.076, ink)
    )
  for (const i of [0, 3, 4, 5, 6, 7])
    along(k, outer[i], outer[(i + 1) % outer.length], (w) => office(k, w, i === 3))
  along(k, outer[1], outer[2], (w) => {
    k.box(w / 2, eave / 2, 0, w, eave, 0.159, 'glass:#90b9c3')
    for (let i = 1; i < 12; i++) panel(k, w / 2, i * 1.066, 0.087, w, 0.031, '#657978')
    k.sign(w / 2, 6.406, 0.097, 9.116, 1.181, 'one zero one', 'transparent', '#d5d9d5', 0, {
      vertical: true,
      font: 'Arial,sans-serif',
      height: 0.98,
      weight: 300,
    })
  })
  along(k, outer[2], [-2.03, -26.9], (w) => atrium(k, w))
  along(k, [-2.03, -26.9], outer[3], (w) => office(k, w, true))
  for (const [x, z] of [
    ...gateColumns,
    [8.09, -1.32],
    [17.61, -1.32],
    [27.13, -1.32],
    [36.65, -1.32],
    [46.17, -1.32],
  ])
    k.cyl(x, 6.24, z, 0.203, 0.212, 12.951, ink, 12)
  fireEscape(k)
  k.box(31.842, 15.027, -29.42, 12.032, 3.811, 13.614, 'ribbedMetal:#91908a')
  k.box(31.842, 16.983, -29.42, 12.228, 0.136, 13.81, ink)
}

export default {
  id: 'w28875290',
  name: '101 Cambridge Science Park',
  aliases: ['One Zero One'],
  view: [2190.781, -3201.069, 2197.741, -3191.784, 3.833],
  wall: cladding,
  roof: '#858989',
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(...oneZeroOne, () => shell(k))
    return true
  },
} satisfies BuildingDetail
