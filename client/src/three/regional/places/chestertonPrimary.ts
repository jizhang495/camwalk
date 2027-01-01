import type { Kit } from '../../kit'
import { primarySchool } from '../chestertonPrimary'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { strip } from '../ruralParts'
import { paintYard, stand } from '../yardParts'
import { board, boardYaw, callPost, gate, lamp, yard, yaw } from './plans/chestertonPrimary'

const iron = 'metal:#3f4448',
  silver = 'metal:#908e88'
const drive = 'asphalt:#c4b5ac'
const path = 'asphalt:#c9b79f'

// The drive continues straight down to the gates. Only the mouth flares
// back to the mapped service line as it meets Green End Road.
const entrance: NonNullable<Place['ribbon']> = (k, _f, i, section) => {
  const { half, point } = section
  if (i > 0) {
    strip(k, section, -half, half, drive, -0.011)
    if (i === 1) {
      strip(k, section, 1.8, 3.66, path, 0.022)
      strip(k, section, 1.76, 1.89, 'stone:#c5b9a5', 0.044)
    }
    return
  }
  const [x, , z] = point(1, -half, 0)
  const [u, , v] = point(1, half, 0)
  pave(
    k,
    [
      [x, z],
      gate(-1.8, 6.31),
      gate(-1.98, 8.52),
      gate(-2.32, 10.51),
      gate(1.19, 11.09),
      gate(4.45, 9.92),
      gate(3.05, 7.46),
      gate(1.8, 5.73),
      [u, v],
    ],
    -0.012,
    drive
  )
  pave(
    k,
    [[u, v], gate(1.8, 5.73), gate(3.05, 7.46), gate(5.68, 5.09), gate(3.87, 2.28), gate(3.67, -0.35)],
    0.016,
    path
  )
  pave(
    k,
    [
      [x, z],
      gate(-1.8, 6.31),
      gate(-1.98, 8.52),
      gate(-2.32, 10.51),
      gate(-6.41, 10.12),
      gate(-5.68, 4.56),
      gate(-3.07, 3.21),
      gate(-2.26, 1.49),
    ],
    0.014,
    'asphalt:#918981'
  )
}

function gateLeaf(k: Kit, left: number, right: number, finish: string) {
  const w = right - left,
    n = Math.round(w / 0.096),
    x = (left + right) * 0.5
  for (const u of [left, right]) k.box(u, 0.833, 0, 0.061, 1.59, 0.079, finish)
  for (const y of [0.064, 0.467, 1.521]) k.box(x, y, 0, w, 0.047, 0.062, finish)
  for (let i = 1; i < n; i++) {
    const u = left + (w * i) / n
    k.box(u, 0.872, 0, 0.018, 1.581, 0.019, finish)
    k.cyl(u, 1.674, 0, 0.003, 0.023, 0.08, finish, 5)
  }
}

// Temporary notices vary. Keep just the lettering visible at street distance.
function notice(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.061, w, h, 0.015, '#ece8df')
  k.box(x, y + h * 0.31, 0.071, w * 0.81, 0.017, 0.003, '#a19994')
  for (let i = 0; i < 4; i++)
    k.box(x, y + h * (0.13 - i * 0.12), 0.071, w * (i === 3 ? 0.46 : 0.76), 0.009, 0.002, '#beb6ae')
}
function gates(k: Kit) {
  for (const x of [-1.64, 1.68, 2.05, 3.47]) {
    k.box(x, 0.89, 0, 0.132, 1.84, 0.144, iron)
    k.box(x, 0.008, 0, 0.2, 0.058, 0.23, iron)
    k.box(x, 0.98, 0.078, 0.048, 1.51, 0.014, 'metal:#777a79')
  }
  gateLeaf(k, -1.54, 0.058, silver)
  gateLeaf(k, 0.092, 1.56, silver)
  gateLeaf(k, 2.16, 3.37, iron)
  for (const x of [-2.01, 3.87]) {
    k.box(x, 0.95, 0, 0.68, 1.89, 0.051, 'ribbedMetal:#343537')
    k.box(x, 1.135, 0.056, 0.38, 0.556, 0.043, '#efece5')
    k.sign(x, 1.314, 0.083, 0.323, 0.094, 'WARNING', '#8c2820', '#f9f3e3', 0, { weight: 700, height: 0.82 })
    k.sign(x, 1.157, 0.083, 0.319, 0.116, 'Abbey', 'transparent', '#333e69', 0, { weight: 700, height: 0.83 })
    k.sign(x, 1.015, 0.083, 0.326, 0.087, 'PROTECTED', 'transparent', '#45527c', 0, { height: 0.78 })
  }
  for (const [x, w, h] of [
    [-1.12, 0.282, 0.393],
    [-0.8, 0.19, 0.27],
    [-0.445, 0.29, 0.38],
    [-0.08, 0.18, 0.22],
    [0.48, 0.216, 0.151],
    [0.72, 0.16, 0.263],
    [1.017, 0.21, 0.266],
    [1.388, 0.135, 0.185],
    [2.64, 0.26, 0.354],
    [2.96, 0.17, 0.266],
  ])
    notice(k, x, 1.46 - h / 2, w, h)
  k.box(-0.05, 0.913, 0.074, 0.18, 0.152, 0.058, silver)
  k.box(1.788, 0.947, 0.111, 0.087, 0.16, 0.086, 'enamel:#c03427')
  k.box(2.137, 1.11, 0.092, 0.091, 0.146, 0.039, '#b4b4ab')
  k.box(2.137, 1.14, 0.113, 0.07, 0.045, 0.01, '#2b3234')
  // Turn both kerbs along the flare, dropping flush before the public path.
  for (const [x, d, dx, dz] of [
    [-1.81, 6.31, -0.11, 1.35],
    [1.81, 5.73, 1.25, 1.73],
  ]) {
    const length = Math.hypot(dx, dz)
    k.box(x, 0.024, d / 2, 0.118, 0.083, d, 'stone:#c8bfae')
    k.at(x, 0, d, Math.atan2(dx, dz), () => {
      k.box(0, -0.002, length / 2, 0.118, 0.083, length + 0.036, 'stone:#c8bfae', 0.052 / length)
    })
  }
}

function schoolBoard(k: Kit) {
  for (const x of [-0.63, 0.699]) k.box(x, 0.556, -0.074, 0.073, 1.17, 0.075, '#edeae2')
  k.box(0, 1.375, 0, 2.055, 1.006, 0.064, '#f0eeee')
  k.box(-0.929, 1.375, 0.034, 0.197, 1.006, 0.009, '#284f85')
  const navy = '#234169',
    green = '#298b71'
  k.sign(0.36, 1.642, 0.04, 1.087, 0.204, 'Chesterton', 'transparent', navy, 0, { height: 0.89, weight: 500 })
  k.sign(0.36, 1.471, 0.04, 1.048, 0.104, 'P R I M A R Y   S C H O O L', 'transparent', '#ac935c', 0, {
    height: 0.91,
  })
  k.sign(0.353, 1.251, 0.04, 0.624, 0.145, 'chestnut', 'transparent', green, 0, { height: 0.88, weight: 700 })
  k.sign(0.353, 1.153, 0.04, 0.635, 0.054, 'NURSERY SCHOOLS', 'transparent', green, 0, { height: 0.91 })
  k.box(0.065, 0.973, 0.036, 1.548, 0.017, 0.004, '#b4b3b1')
  // Simplified tree marks in the two sign colours.
  k.cyl(-0.375, 1.596, 0.046, 0.15, 0.15, 0.014, navy, 18, Math.PI / 2)
  k.box(-0.375, 1.574, 0.058, 0.018, 0.208, 0.008, '#dfd0a2')
  for (const d of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const y = 1.536 + i * 0.053
      k.rod(-0.375, y, 0.059, -0.375 + d * (0.09 - 0.027 * i), y + 0.074, 0.059, 0.009, '#dfd0a2', 5)
    }
  k.box(-0.074, 1.204, 0.041, 0.014, 0.13, 0.009, green)
  for (const u of [-1, 0, 1])
    k.cyl(-0.074 + u * 0.045, u ? 1.25 : 1.29, 0.05, 0.038, 0.038, 0.009, green, 8, Math.PI / 2)
}

export default {
  homes: { w135922247: primarySchool },
  ribbon: entrance,
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, gate(0, 0), yaw, () => gates(k))
    yield
    stand(k, board, boardYaw, () => schoolBoard(k))
    lampColumn(k, ...lamp, yaw + Math.PI / 2, 4.38, 'metal:#999993')
    stand(k, callPost, yaw, () => {
      k.box(0, 0.52, 0, 0.067, 1.05, 0.07, silver)
      k.box(0, 0.021, 0, 0.144, 0.062, 0.138, silver)
      k.box(0, 1.052, 0, 0.116, 0.122, 0.111, silver)
      k.box(0, 1.057, 0.058, 0.036, 0.053, 0.014, '#3b3e3f')
      k.box(-0.055, 0.846, 0, 0.08, 0.151, 0.125, '#d4d0c2')
    })
  },
} satisfies Place
