import type { Kit } from '../kit'
import { table } from '../regional/girtonReading'
import { sheet } from '../regional/placeParts'
import { smart } from '../regional/places/plans/smartLifeCourt'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { hall } from './smartLifeHall'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const oak = 'wood:#b07346',
  red = 'metal:#913f34',
  slate = 'ribbedMetal:#426797',
  blue = 'metal:#244776'
const inside = 'wood:#ddba87',
  tall = 8.423,
  low = 5.722
// The lower L surrounds a flat link between the classrooms and the
// construction hall. Both mono-pitches are visible beside the saddle.
function classroomRoof(k: Kit) {
  const l = -0.383,
    r = 33.625,
    ridge = 24.066,
    front = 0.393,
    end = -30.676,
    rear = -10.314
  sheet(
    k,
    [
      [l, low, front],
      [r, low, front],
      [ridge, tall, rear],
      [l, tall, rear],
    ],
    slate
  )
  sheet(
    k,
    [
      [r, low, front],
      [r, low, end],
      [ridge, tall, end],
      [ridge, tall, rear],
    ],
    slate
  )
  k.rod(r, low, front, ridge, tall, rear, 0.068, blue, 6)
  k.box((l + r) / 2, low - 0.072, front, r - l, 0.188, 0.238, 'metal:#23604c')
  for (let i = 0; i <= 16; i++) {
    const x = l + (i * (ridge - l)) / 16
    k.rod(x, low + 0.009, front, x, tall + 0.009, rear, 0.025, blue, 5)
  }
  k.box(r, low - 0.072, (front + end) / 2, 0.132, 0.188, front - end, blue)
  for (const [x, z, d] of [
    [l, rear, 0],
    [ridge, end, Math.PI / 2],
  ]) {
    const w = d ? r - ridge : front - rear
    k.at(x, tall, z, d, () => k.rod(0, 0, 0, 0, low - tall, w, 0.115, blue, 6))
  }
  k.box(ridge / 2, 7.12, rear + 0.099, ridge + 0.203, 2.622, 0.2, oak)
  k.box(ridge + 0.081, 7.12, (end + rear) / 2, 0.165, 2.622, rear - end, oak)
  k.box(12.068, 5.944, -11.731, 24.122, 0.183, 3.255, 'metal:#838584')
  k.box(23.215, 5.943, -21.881, 2.206, 0.184, 17.046, 'metal:#858783')
  k.box(23.215, 2.895, -30.342, 2.206, 6.066, 0.17, oak)
  k.box(0.094, 2.904, -11.652, 0.206, 6.126, 3.054, oak)
}

function endWall(k: Kit, w: number, entrance: boolean) {
  sheet(
    k,
    [
      [0, 5.524, 0],
      [w, 5.524, 0],
      [w, entrance ? 5.842 : tall - 0.08, 0],
      [0, entrance ? tall - 0.08 : 5.842, 0],
    ],
    oak
  )
  if (entrance) {
    const turn = w - 2.517
    k.box(w / 2, 4.147, -0.116, w, 2.786, 0.221, oak)
    for (let j = 0; j <= 26; j++) {
      const x = (w * j) / 26,
        h = tall - 0.192 - x * 0.247
      k.box(x, (2.762 + h) / 2, 0.017, 0.056, h - 2.762, 0.044, 'wood:#c0915c')
    }
    k.box(turn / 2, 1.207, -0.102, turn, 3.107, 0.176, 'metal:#888f99')
    k.at(turn, 0.018, -0.069, 0, () => {
      glazing(k, w - turn, 2.734, 2, clear, red)
      doors(k, 1.257, red, 2.269)
    })
  } else {
    k.box(w / 2, 2.595, -0.117, w, 5.983, 0.224, oak)
    ribbon(k, 3.728, w - 0.946, 0.642, 2.489, 4, red)
    ribbon(k, 1.296, w - 0.946, 3.561, 5.177, 6, red)
  }
}

function throughGlass(k: Kit) {
  k.box(16.493, -0.177, -4.982, 32.893, 0.176, 9.916, 'matte:#706f69')
  k.box(16.493, 1.295, -9.684, 32.869, 2.969, 0.142, inside)
  k.box(16.493, 2.755, -4.977, 32.919, 0.146, 9.873, inside)
  for (let i = 1; i <= 4; i++) k.box(8.202 * i, 1.341, -4.936, 0.105, 2.878, 9.717, inside)
  k.at(4.115, -0.081, -5.028, 0, () => lounge(k, 2.738, 'matte:#3e5c61'))
  k.at(4.113, -0.082, -4.099, 0, () => table(k, 1.337, 0.784, inside, silver, 0.52))
  for (let j = 1; j < 4; j++) {
    const x = 4.132 + 8.216 * j
    k.box(x, 1.493, -9.565, 3.701, 1.367, 0.102, 'matte:#dcdedb')
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        const a = x + 1.535 * s,
          z = -1.999 - 2.101 * i
        k.at(a, -0.076, z, 0, () => table(k, 2.214, 0.65, 'matte:#c1b59d', silver))
        for (const dx of [-0.541, 0.541]) {
          k.box(a + dx, 0.149, z + 0.505, 0.374, 0.437, 0.345, 'matte:#5e6461')
          k.box(a + dx, 0.553, z + 0.678, 0.391, 0.382, 0.064, 'matte:#416086')
        }
      }
  }
}

function timber(k: Kit, w: number, n: number, front: boolean) {
  const bay = w / n
  k.box(w / 2, 2.857, -0.087, w, 0.434, 0.256, oak)
  k.box(w / 2, 4.365, -0.091, w, 2.625, 0.157, oak)
  k.box(w / 2, 5.545, 0.069, w, 0.132, 0.268, blue)
  k.box(w / 2, -0.063, -0.091, w, 0.267, 0.184, 'castConcrete:#89857e')
  for (let i = 0; i < n; i++) {
    const x = i * bay
    if (!front || (i >= 1 && i <= 4)) ribbon(k, x + 0.161, x + bay - 0.161, 3.253, 5.174, 3, red)
    else
      for (let j = 1; j < 11; j++) k.box(x + (bay * j) / 11, 4.32, 0.004, 0.061, 2.552, 0.038, 'wood:#cb9866')
    if (front) {
      k.at(x + 0.066, 0.054, -0.106, 0, () => glazing(k, bay - 0.132, 2.614, 3, clear, red))
      if (i === 2 || i === 5 || i === 6)
        k.box(x + (i === 6 ? 2.958 : 0.993), 1.303, -0.064, 1.804, 2.671, 0.131, 'metal:#858b89')
      k.box(x + 0.495, 5.199, 0.103, 0.172, 0.194, 0.15, 'light:#e5dcca')
    } else ribbon(k, x + 0.146, x + bay - 0.146, 0.141, 2.598, 3, red)
  }
  for (let i = 0; i <= n; i++) {
    k.box(i * bay, 2.742, 0.089, 0.162, 5.858, 0.219, oak)
    k.box(i * bay, 0.076, 0.091, 0.175, 0.381, 0.235, silver)
  }
}
export default {
  id: 'w44107179',
  name: 'SmartLIFE (Block H)',
  view: [1186.313, -3570.386, 1216.896, -3588.013, 4.75],
  wall: oak,
  roof: '#415b79',
  eaves: 5.69,
  roofRise: 8.338,
  mass(k) {
    k.at(...smart, () => {
      hall(k)
      classroomRoof(k)
      along(k, [0, -10.151], [0, 0], (w) => endWall(k, w, true))
      along(k, [33.169, -30.414], [24.057, -30.442], (w) => endWall(k, w, false))
      timber(k, 33.051, 8, true)
      along(k, [33.051, 0], [33.169, -30.414], (w) => timber(k, w, 7, false))
      throughGlass(k)
    })
    return true
  },
} satisfies BuildingDetail
