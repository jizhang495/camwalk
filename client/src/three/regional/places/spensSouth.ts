import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Ruler } from '../laidStreet'
import type { Place } from '../placePainters'
import { boardFence, gravelUV, hedge, pave, shrub, type P3 } from '../placeParts'
import { house } from '../spensSouthParts'
import plan, { bend, mat, path, porch, pump, tank, tea } from './plans/spensSouth'

function surface(k: Kit, r: Ruler, corners: Vec2[], finish: string) {
  pave(
    k,
    corners.map(([u, v]) => r.at(u, v)),
    -0.018,
    finish,
    finish.startsWith('looseGravel') ? gravelUV : undefined
  )
}
function planted(k: Kit, r: Ruler, points: [number, number, number][]) {
  for (const [u, v, h] of points) shrub(k, ...r.at(u, v), h, h > 0.88 ? '#425633' : '#667341')
}
function fixture(k: Kit, r: Ruler, [x, z]: Vec2, paint: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, r.yaw(0), paint))
}

// The red houses on the main footway. The L-shaped paving and trampoline
// appear both towards the gable and looking across the garden to Larchfield.
// https://www.onthemarket.com/details/12823203/
function trampoline(k: Kit) {
  const point = (i: number): P3 => {
    const a = (i * Math.PI) / 9
    return [2.331 * Math.cos(a), 0.589, 1.621 * Math.sin(a)]
  }
  const metal = 'metal:#888e8f'
  for (let i = 0; i < 18; i++) {
    const a = point(i),
      b = point(i + 1)
    k.tri([0, 0.539, 0], b, a, '#393c3b')
    k.rod(...a, ...b, 0.029, metal, 6)
    if (i % 3 === 0) k.rod(...a, a[0] * 0.96, -0.043, a[2] * 0.96, 0.023, metal, 5)
  }
}
function* pathPair(k: Kit) {
  surface(
    k,
    path,
    [
      [4.907, -6.69],
      [10.838, -6.69],
      [10.836, -15.842],
      [9.261, -15.842],
      [9.226, -11.018],
      [0.136, -11.025],
      [0.14, -8.838],
      [4.907, -8.838],
    ],
    'flags:#918c7e'
  )
  fixture(k, path, mat, () => trampoline(k))
  planted(k, path, [
    [10.611, -10.124, 0.942],
    [10.587, -10.633, 0.927],
    [0.737, -9.616, 0.518],
    [0.48, -10.347, 1.076],
    [0.428, -11.164, 0.887],
  ])
  yield
  // The gates are set back from the public asphalt footway. The front
  // path of the other house is already drawn from its street plan.
  surface(
    k,
    porch,
    [
      [2.244, -0.177],
      [3.547, -0.181],
      [3.533, 4.326],
      [2.244, 4.368],
    ],
    'flags:#a69e8f'
  )
  planted(k, porch, [
    [0.697, 2.35, 0.591],
    [1.838, 2.803, 0.863],
    [3.954, 2.841, 0.728],
    [4.682, 2.737, 1.29],
  ])
  planted(k, path, [
    [0.821, 3.098, 1.635],
    [1.113, 3.626, 1.513],
    [1.884, 3.252, 1.275],
    [3.078, 2.684, 0.964],
    [7.859, 2.828, 0.935],
    [8.612, 3.174, 1.167],
  ])
  fixture(k, porch, porch.at(2.876, 1.788), () => {
    for (const u of [-0.194, 0.194]) k.box(u, 1.231, -0.036, 0.154, 1.318, 0.018, 'glass:#697474')
  })
  yield
}

function table(k: Kit) {
  const dark = '#32403a'
  k.cyl(0, 0.754, 0, 0.674, 0.671, 0.075, dark, 12)
  k.cyl(0, 0.378, 0, 0.061, 0.086, 0.778, dark, 7)
  k.cyl(0, 0.067, 0, 0.347, 0.373, 0.119, dark, 8)
  k.cyl(0, 1.553, 0, 0.024, 0.024, 1.678, 'metal:#767671', 6)
  k.cyl(0, 1.606, 0, 0.043, 0.162, 1.142, '#687669', 8)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2 + 0.092, () => {
      k.box(0, 0.438, 0.701, 0.465, 0.079, 0.396, dark)
      k.box(0, 0.678, 0.859, 0.466, 0.477, 0.079, dark)
      for (const u of [-0.202, 0.202]) k.box(u, 0.184, 0.711, 0.047, 0.472, 0.322, dark)
    })
}

// The pump and a pair of green water butts appear beside this patio.
// https://www.onthemarket.com/details/18426324/
function* patio(k: Kit) {
  surface(
    k,
    bend,
    [
      [-4.783, -8.654],
      [3.778, -8.788],
      [3.782, -10.574],
      [0.46, -10.79],
      [0.012, -12.865],
      [-4.639, -12.837],
    ],
    'flags:#878275'
  )
  surface(
    k,
    bend,
    [
      [-4.64, -12.875],
      [0.037, -12.893],
      [0.5, -10.818],
      [3.735, -10.889],
      [4.572, -16.452],
      [3.939, -18.637],
      [-4.794, -18.551],
    ],
    'looseGravel:#97836a'
  )
  fixture(k, bend, tea, () => table(k))
  fixture(k, bend, tank, () => {
    for (const x of [-0.266, 0.266]) {
      k.cyl(x, 0.145, 0, 0.198, 0.221, 0.342, '#304330', 8)
      k.cyl(x, 0.616, 0, 0.25, 0.233, 0.643, '#508341', 10)
      k.cyl(x, 0.958, 0, 0.253, 0.253, 0.04, '#3e6138', 10)
    }
  })
  yield
  fixture(k, bend, pump, () => {
    k.cyl(0, 0.157, 0, 0.302, 0.285, 0.358, '#493c30', 10)
    k.cyl(0, 0.347, 0, 0.294, 0.294, 0.046, '#23332d', 10)
    k.cyl(0.124, 0.687, 0.093, 0.056, 0.073, 0.721, '#26312b', 7)
    k.rod(0.124, 0.888, 0.093, -0.058, 0.893, -0.077, 0.036, '#303932', 6)
    k.rod(0.124, 1.039, 0.093, 0.312, 0.813, 0.093, 0.021, '#303932', 6)
  })
  planted(k, bend, [
    [4.346, -9.411, 1.548],
    [4.615, -10.222, 1.747],
    [4.291, -11.459, 1.238],
    [4.191, -12.684, 1.341],
    [4.48, -13.26, 1.567],
    [-5.25, -12.296, 0.864],
    [-4.962, -13.341, 1.212],
    [-5.066, -14.787, 1.081],
  ])
  yield
}
function* lobby(k: Kit) {
  surface(
    k,
    bend,
    [
      [-3.25, 2.486],
      [-1.847, 2.471],
      [-0.164, 3.577],
      [2.055, 4.472],
      [4.63, 5.267],
      [4.932, 6.896],
      [1.866, 5.97],
      [-1.324, 4.693],
    ],
    'flags:#7e7867'
  )
  fixture(k, bend, bend.at(-2.327, 2.501), () => {
    for (const u of [-0.147, 0.147]) k.box(u, 1.339, -0.034, 0.214, 1.122, 0.016, 'glass:#5c6862')
    k.box(0.813, 1.811, 0.029, 0.238, 0.242, 0.114, '#54483f')
    k.ball(0.814, 1.808, 0.11, 0.116, 0.117, 0.074, '#e1d3b1')
  })
  planted(k, bend, [
    [-4.462, 2.654, 1.712],
    [-4.268, 3.826, 1.197],
    [-3.746, 4.752, 0.763],
    [-2.842, 5.481, 1.215],
    [-1.93, 5.966, 0.954],
    [-1.413, 6.411, 0.924],
    [-0.7, 6.719, 1.394],
  ])
  yield
  planted(k, bend, [
    [-0.447, 1.182, 1.288],
    [0.093, 1.982, 0.745],
    [0.418, 2.712, 0.781],
    [1.258, 2.689, 0.838],
    [2.219, 2.177, 0.773],
    [2.88, 3.272, 0.815],
    [3.81, 3.61, 1.259],
    [4.594, 4.448, 1.397],
  ])
  yield
}

export default {
  homes: { w176193815: house, w176193814: house, w192964748: house },
  *paint(k) {
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'panel') boardFence(k, line, height, '#756956')
      else hedge(k, line, height, depth, name === 'lane' ? '#5f7644' : '#425831')
      yield
    }
    yield* pathPair(k)
    yield* lobby(k)
    yield* patio(k)
  },
} satisfies Place
