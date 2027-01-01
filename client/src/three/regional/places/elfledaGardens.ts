import type { Kit } from '../../kit'
import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { ivy, wallRun } from '../bandedWall'
import { hip, pair, eight, fourteen, porch, yard } from './plans/elfledaGardens'

const white = '#f1eee4'
const iron = 'metal:#3e3530'

// Both bay windows start above brick headers. Nothing projects
// through the casements below. The rendered corbels flare outwards.
function upperBay(k: Kit) {
  k.box(0, 2.91, 0.123, 1.59, 0.18, 0.29, 'render:#e5d8bc')
  k.tri([-0.79, 2.98, 0.259], [0.79, 2.98, 0.259], [1.09, 3.39, 0.63], 'render:#d7ceb3')
  k.tri([-0.79, 2.98, 0.259], [1.09, 3.39, 0.63], [-1.09, 3.39, 0.63], 'render:#d7ceb3')
  for (const s of [-1, 1]) {
    k.tri([s * 0.79, 2.98, 0.259], [s * 1.09, 3.39, 0.63], [s * 1.09, 3.39, 0], 'render:#d5c8a6')
    k.tri([s * 0.79, 2.98, 0.259], [s * 1.09, 3.39, 0], [s * 0.79, 2.98, 0], 'render:#d5c8a6')
    k.box(0.916 * s, 4.18, 0.312, 0.068, 1.52, 0.685, white, 0, -s * 0.42)
    k.box(0.949 * s, 4.18, 0.327, 0.052, 1.39, 0.56, '#82939a', 0, -s * 0.42)
    k.box(0.969 * s, 4.55, 0.34, 0.061, 0.065, 0.61, white, 0, -s * 0.42)
  }
  k.box(0, 3.4, 0.315, 2.23, 0.088, 0.66, white)
  k.box(0, 4.2, 0.29, 1.68, 1.55, 0.59, white)
  for (const u of [-0.52, 0, 0.52]) {
    k.box(u, 4.2, 0.592, 0.463, 1.394, 0.029, 'glass:#8596a2')
    k.box(u, 4.55, 0.616, 0.482, 0.061, 0.044, white)
  }
  k.box(0, 5.005, 0.35, 2.43, 0.147, 0.74, white)
  k.tri([-1.13, 5.06, 0.615], [1.13, 5.06, 0.615], [0, 6.08, 0.615], 'render:#b09b79')
  k.box(0, 5.48, 0.662, 0.082, 0.833, 0.065, white)
  for (const s of [-1, 1]) {
    k.box(0.197 * s, 5.334, 0.663, 0.08, 0.682, 0.067, white, 0, 0, -s * 0.477)
    k.box(0.605 * s, 5.534, 0.174, 1.66, 0.135, 1.25, 'plain:#695243', 0, 0, -s * 0.728)
    k.box(0.604 * s, 5.521, 0.761, 1.69, 0.199, 0.093, white, 0, 0, -s * 0.728)
  }
}

function steps(k: Kit) {
  // The upper landing is behind the front corner. The flight
  // descends to a private path, with a timber gate at the foot.
  k.box(6.4, 2.658, -3.16, 1.12, 0.135, 0.99, iron)
  for (let i = 0; i < 14; i++) k.box(6.4, 2.515 - i * 0.18, -3.78 - i * 0.23, 1.03, 0.055, 0.261, iron)
  for (const u of [5.909, 6.891]) {
    k.rod(u, 2.586, -3.56, u, 0.035, -6.85, 0.059, iron)
    k.rod(u, 3.638, -3.56, u, 1.087, -6.85, 0.025, iron)
    k.rod(u, 3.638, -2.68, u, 3.638, -3.56, 0.025, iron)
    for (const [v, h] of [
      [-2.68, 2.64],
      [-3.56, 2.59],
      [-5.205, 1.31],
      [-6.85, 0.035],
    ])
      k.rod(u, h, v, u, h + 1.05, v, 0.024, iron)
  }
  k.rod(5.91, 3.638, -2.68, 6.89, 3.638, -2.68, 0.022, iron)
}

function hoods(k: Kit) {
  // Stepped cast brackets and a broad, shallow lintel repeat over
  // the doors. Their position follows each half of the pair.
  for (const [frame, u] of [
    [eight, 1.37],
    [eight, 9.75],
    [fourteen, 4.82],
    [porch, 4.56],
  ] as const) {
    const [x, z] = frame(u, 0.04)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, frame.yaw, () => {
        const stone = 'stone:#ede1c1'
        k.box(0, 2.307, 0.045, 1.46, 0.174, 0.109, stone)
        k.box(0, 2.424, 0.063, 1.61, 0.082, 0.18, stone)
        for (const side of [-1, 1]) {
          k.box(0.674 * side, 2.179, 0.058, 0.174, 0.319, 0.156, stone)
          k.box(0.674 * side, 2.246, 0.099, 0.188, 0.111, 0.19, stone)
        }
      })
    )
  }
}

// The older view of 25 shows thick ivy around the upper casements.
// Retain the lattice and a broken cover on the parts clear of glass.
function planting(k: Kit) {
  const [x, z] = porch(0, 0)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, porch.yaw, () => {
      const face = wallRun([
        [0, 0],
        [5.86, 0],
      ])
      ivy(k, face, [0.29, 5.179], 0.247, [5.33, 5.79])
      ivy(k, face, [0.81, 5.221], 0.248, [3.29, 3.71])
      ivy(k, face, [2.57, 3.46], 0.23, [3.65, 5.43])
      ivy(
        k,
        wallRun([
          [1.01, 0.478],
          [3.08, 0.478],
        ]),
        [2.38, 3.56],
        0.16
      )
      for (let i = 0; i < 16; i++) k.box(0.068 + 0.221 * i, 0.442, 4.08, 0.06, 1.037, 0.047, '#8cbac4')
      for (let i = 0; i < 5; i++) k.box(1.739, 0.106 + i * 0.196, 4.056, 3.44, 0.049, 0.045, '#82b5bc')
    })
  )
}

export default {
  *paint(k) {
    hoods(k)
    planting(k)
    const [x, z] = pair(0, 0)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, pair.yaw, () => {
        for (const u of [-2.02, 1.986]) k.at(u, 0, 0, 0, () => upperBay(k))
        steps(k)
        for (let i = 0; i < 8; i++)
          k.box(
            0.16 * Math.sin(i * 2),
            0.062,
            3.3 + i * 0.118,
            0.208,
            0.113,
            0.109,
            '#94785b',
            0,
            i * 2.26,
            0.12
          )
      })
    )
    const [a, b] = hip(5.82, 0)
    rigid(k, k.ground(a, b), () =>
      k.at(a, 0, b, hip.yaw, () => {
        for (const u of [-1, 1]) {
          k.box(u, 1.79, 0.073, 0.14, 0.22, 0.17, iron)
          k.box(u, 1.8, 0.159, 0.132, 0.11, 0.04, '#e1d5b0')
        }
        k.box(-0.732, 1.2, 0.078, 0.32, 0.188, 0.1, iron)
      })
    )
    yield* paintYard(k, yard)
  },
} satisfies Place
