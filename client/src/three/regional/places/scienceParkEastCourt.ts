import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { prism } from '../conduitShell'
import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import { drive, unit161, unit162 } from './plans/scienceParkEastCourt'

const steel = 'metal:#767b7c',
  paint = 'marking:#e6e5da',
  black = 'metal:#292e30'
const asphalt = 'asphalt:#847e79'

// Leave the existing rise on w42045366 and the level path on
// w898112258. Follow the crossfall of the 1.48 m pavement at the mouth.
function junction(k: Kit) {
  const profile: Vec2[] = [
    [2.93, 0.007],
    [3.006, 0.044],
    [4.452, 0.079],
    [4.931, 0.014],
  ]
  terrain(k, () => {
    for (let i = 1; i < profile.length; i++) {
      const [a, y] = profile[i - 1],
        [b, h] = profile[i]
      const x = 5.703
      k.tri([-x, y, -a], [x, y, -a], [x, h, -b], asphalt)
      k.tri([-x, y, -a], [x, h, -b], [-x, h, -b], asphalt)
    }
    for (const d of [3.326, 3.841])
      for (let i = 0; i < 6; i++) {
        k.box(0.315 + i * 0.858, 0.062 + (d - 3.326) * 0.025, -d, 0.602, 0.009, 0.137, paint, 0.024)
      }
    k.box(-0.088, 0.066, -3.708, 0.104, 0.009, 1.383, paint, 0.024)
    k.box(-0.081, 0.055, -4.691, 0.104, 0.012, 0.497, paint, -0.136)
    k.box(-0.109, 0.024, -6.378, 0.101, 0.009, 2.958, paint)
    k.box(-1.397, 0.016, -2.748, 0.419, 0.024, 0.298, black)
    for (let n = 0; n < 8; n++) k.box(-1.577 + n * 0.05, 0.031, -2.748, 0.014, 0.009, 0.283, steel)
  })
  const left: Vec2[] = [
    [-5.703, -4.931],
    [-4.218, -8.484],
    [-3.148, -13.45],
    [-2.973, -26.23],
  ]
  const right: Vec2[] = [
    [5.703, -4.931],
    [4.238, -8.69],
    [3.316, -13.45],
    [3.41, -26.23],
  ]
  pave(k, [...left, ...right.slice().reverse()], 0.014, asphalt)
  for (const line of [left, right])
    gardenWall(k, line, 0.049, 'castConcrete:#958e7e', 'castConcrete:#b9ad95', 0.122)
  pave(
    k,
    [...left, [-4.424, -26.23], [-4.813, -13.51], [-5.868, -8.489], [-7.22, -4.931]],
    0.006,
    'asphalt:#90908b'
  )
}

function verge(k: Kit) {
  terrain(k, () => {
    k.at(-11.549, 0, -17.692, 0.354, () => {
      k.box(0, 0.091, 0, 2.568, 0.25, 0.391, 'castConcrete:#72685b')
      prism(
        k,
        [
          [-1.225, 0.539],
          [-0.776, 0.213],
          [0.814, 0.213],
          [1.225, 0.625],
          [1.225, 1.022],
          [0.814, 1.346],
          [-0.814, 1.346],
          [-1.225, 0.994],
        ],
        -0.136,
        0.136,
        black
      )
      prism(
        k,
        [
          [-1.146, 0.573],
          [-0.728, 0.301],
          [0.779, 0.301],
          [1.141, 0.653],
          [1.141, 0.984],
          [0.777, 1.272],
          [-0.777, 1.272],
          [-1.146, 0.965],
        ],
        0.136,
        0.184,
        'enamel:#eeece6'
      )
      k.sign(0, 0.804, 0.204, 1.687, 0.246, 'EXCELITAS', 'transparent', '#283441', 0, {
        tracking: 0.084,
        weight: 700,
        height: 0.87,
      })
    })
    k.box(-9.192, 0.357, -12.26, 0.261, 0.764, 0.193, 'metal:#a2a6aa')
    k.box(5.991, 0.503, -12.39, 0.846, 1.073, 0.578, 'metal:#364f41')
    k.box(5.991, 1.041, -12.39, 0.937, 0.067, 0.636, 'metal:#324535')
    k.box(6.152, 0.517, -12.091, 0.036, 0.089, 0.042, steel)
    k.cyl(-5.303, 2.449, -30.43, 0.048, 0.091, 4.919, steel, 8)
    k.box(-5.303, 4.873, -30.43, 0.242, 0.152, 0.376, black)
  })
  for (let i = 0; i < 22; i++) {
    const v = i / 21
    shrub(
      k,
      5.65 + 6.636 * v + 1.01 * Math.sin(i * 2.341),
      -16.775 - 6.852 * v,
      1.239 + 0.168 * Math.cos(i * 2.511),
      i % 3 ? '#526442' : '#657440'
    )
  }
  for (let i = 0; i < 10; i++)
    shrub(k, -19.773 + 0.872 * i, -23.849 + 0.596 * Math.cos(i * 7.3), 1.216, '#556d41')
}

function entry161(k: Kit) {
  // The approach continues between the two planters under the eaves.
  // Keep it on the local grade until the doors meet the office floor.
  pave(
    k,
    [
      [8.207, -5.362],
      [17.644, -5.362],
      [17.644, 0.004],
      [8.207, 0.004],
    ],
    0.025,
    'aggregate:#b7afa0'
  )
  pave(
    k,
    [
      [11.274, -5.359],
      [14.565, -5.359],
      [14.565, 4.116],
      [11.274, 4.116],
    ],
    0.031,
    'flags:#a69e91'
  )
  pave(
    k,
    [
      [8.195, 0.001],
      [17.64, 0.001],
      [17.729, 4.051],
      [19.862, 9.729],
      [17.982, 17.666],
      [8.763, 17.468],
      [10.829, 4.712],
    ],
    0.018,
    asphalt
  )
  for (const x of [6.965, 21.617]) {
    for (let i = 0; i < 8; i++)
      shrub(k, x + Math.sin(i * 2) * 1.511, 1.634 + i * 0.816, 0.79 + 0.27 * Math.cos(i * 5), '#546239')
  }
}

// A parked motorcycle below the projecting eaves. Both wheels and
// the centre stand follow the same level across the block paving.
function motorcycle(k: Kit) {
  const blue = 'enamel:#283449'
  for (const z of [-0.684, 0.684]) {
    k.cyl(0, 0.317, z, 0.306, 0.306, 0.154, '#282727', 12, 0, 0, Math.PI / 2)
    k.cyl(0, 0.317, z, 0.193, 0.193, 0.167, steel, 12, 0, 0, Math.PI / 2)
    for (const x of [-0.079, 0.079]) k.rod(x, 0.314, z, x, 0.73, z * 0.613, 0.029, 'metal:#bec0c3', 6)
  }
  k.box(0, 0.537, -0.047, 0.397, 0.391, 0.709, black)
  k.ball(0, 0.726, 0.202, 0.223, 0.237, 0.334, blue)
  k.box(0, 0.83, -0.403, 0.342, 0.132, 0.636, '#343333', 0.111)
  k.rod(-0.266, 0.297, -0.763, -0.266, 0.218, -0.029, 0.072, steel)
  k.box(0, 0.874, 0.493, 0.423, 0.38, 0.251, blue, -0.187)
  k.box(0, 1.091, 0.44, 0.397, 0.23, 0.046, 'glass:#42434b', -0.26)
  k.box(0, 0.895, 0.63, 0.285, 0.086, 0.057, 'light:#dfddd2')
  k.rod(-0.341, 0.961, 0.321, 0.341, 0.961, 0.321, 0.025, black, 6)
}

function entry162(k: Kit) {
  pave(
    k,
    [
      [-7.244, 2.005],
      [0.003, 2.1],
      [0.003, -0.259],
      [16.604, -0.259],
      [16.672, 7.655],
      [14.417, 12.437],
      [11.268, 18.336],
      [4.397, 18.668],
      [-4.819, 8.157],
    ],
    0.014,
    asphalt
  )
  pave(
    k,
    [
      [4.15, -0.262],
      [6.21, -0.262],
      [6.22, 2.753],
      [4.154, 2.734],
    ],
    0.022,
    'setts:#867e76'
  )
  terrain(k, () => {
    k.box(1.384, 0.913, 0.311, 0.946, 1.846, 0.527, 'metal:#bbb8ae')
    k.box(1.384, 1.851, 0.311, 0.979, 0.061, 0.567, steel)
    k.box(1.412, 0.936, 0.581, 0.019, 1.78, 0.019, steel)
    k.sign(1.514, 1.432, 0.591, 0.139, 0.167, '!', '#e8b547', '#37251f')
    k.cyl(2.891, 0.504, 0.717, 0.049, 0.049, 1.02, steel)
    for (const x of [8.726, 11.711, 14.696]) k.box(x, 0.025, 6.413, 0.074, 0.011, 4.59, paint)
  })
  rigid(k, k.ground(7.575, 1.484) + 0.022, () => k.at(7.575, 0, 1.484, 0.196, () => motorcycle(k)))
}

export default {
  *paint(k) {
    for (const detail of [junction, verge]) {
      k.at(...drive, () => detail(k))
      yield
    }
    k.at(...unit161, () => entry161(k))
    yield
    k.at(...unit162, () => entry162(k))
  },
} satisfies Place
