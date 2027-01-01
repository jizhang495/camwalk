import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { guard } from './sciencePark316Hall'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const wall = 'render:#f8f5eb',
  oak = 'wood:#bc8751',
  carpet = 'matte:#302f32',
  white = 'metal:#f1f1eb'
const rise = 1.978,
  upper = 2 * rise

// Both replacement stairs have open oak treads on a folded steel spine.
// Place the rails on the edges of the treads so the nosings remain visible.
function flight(k: Kit, d: number, w: number) {
  const step = d / 11
  k.rod(0, -0.061, 0, d, rise - 0.062, 0, 0.106, white, 4)
  for (let i = 0; i < 11; i++) {
    const x = i * step,
      y = ((i + 1) * rise) / 11
    k.box(x + step / 2, y - 0.036, 0, step + 0.024, 0.072, w, 'wood:#cba273')
    k.box(x + 0.031, y + 0.001, 0, 0.061, 0.012, w - 0.014, charcoal)
    k.box(x + step * 0.618, y - 0.126, 0, 0.104, 0.167, w * 0.681, white)
  }
  for (const s of [-1, 1]) k.at(0.064, 0.093, s * (w / 2 - 0.043), 0, () => guard(k, d - 0.062, rise, silver))
}

function door(k: Kit, x: number, y: number, paint = false) {
  k.box(x, y + 1.073, 0, 0.951, 2.142, 0.107, paint ? wall : 'wood:#87502b')
  k.box(x, y + 1.033, 0.062, 0.846, 2.066, 0.048, paint ? 'matte:#bfbdb0' : oak)
  panel(k, x - 0.051, y + 1.281, 0.089, 0.214, paint ? 0.709 : 1.163, 'glass:#46505a')
  k.box(x, y + 0.091, 0.091, 0.831, 0.149, 0.015, 'metal:#90908b')
  k.box(x + 0.293, y + 1.081, 0.119, 0.061, 0.334, 0.071, silver)
  k.box(x + 0.317, y + 1.476, 0.093, 0.139, 0.102, 0.012, 'matte:#55607f')
}

function edge(k: Kit, w: number) {
  k.box(w / 2, upper - 0.162, 0, w, 0.321, 0.053, wall)
  k.box(w / 2, upper + 0.008, 0, w, 0.026, 0.218, 'wood:#bf996d')
  k.at(0, upper, 0, 0, () => guard(k, w, 0, silver))
}

export function rearStair(k: Kit) {
  k.box(0.832, -0.06, -0.112, 6.883, 0.12, 5.041, carpet)
  k.box(-0.976, 3.452, -2.674, 3.176, 6.918, 0.127, wall)
  k.box(2.307, 1.864, -2.668, 4.225, 3.762, 0.109, wall)
  // The landing extends behind the wall of the lower flight.
  k.box(1.935, 5.323, -4.167, 4.81, 3.224, 0.191, wall)
  k.box(-0.066, 5.323, -3.388, 0.148, 3.224, 1.54, wall)
  k.box(4.308, 3.462, -0.741, 0.161, 6.939, 6.662, wall)
  k.box(-2.442, 3.458, -0.134, 0.164, 6.941, 5.146, wall)
  k.box(0.945, 3.449, 2.333, 6.911, 6.936, 0.15, wall)
  k.box(2.311, 5.4, 1.463, 4.033, 3.081, 0.151, wall)
  k.box(0.306, 5.4, 1.862, 0.217, 3.081, 0.977, wall)
  k.at(0, 0, -2.589, 0, () => door(k, -1.124, 0, true))
  k.at(0, upper, 1.372, Math.PI, () => door(k, -1.103, 0))
  k.at(-2.329, upper, -0.887, Math.PI / 2, () => {
    for (const x of [-0.457, 0.457]) door(k, x, 0)
    panel(k, 0, 2.397, 0.073, 1.844, 0.504, 'glass:#6a706e')
  })
  for (const y of [0, upper]) {
    k.box(-0.609, y + 1.131, 2.211, 1.403, 2.26, 0.147, oak)
    for (const x of [-0.897, -0.317]) k.box(x, y + 1.01, 2.128, 0.563, 2.019, 0.097, 'metal:#96928a')
  }
  // Split the two floor slabs around the flights and landing.
  for (const [l, r, b, f] of [
    [-2.361, 0, -2.617, 2.308],
    [0, 4.238, 0.108, 2.297],
    [0, 4.259, -4.12, -2.564],
    [4.046, 4.263, -2.564, 0.108],
  ]) {
    k.box((l + r) / 2, upper - 0.139, (b + f) / 2, r - l, 0.278, f - b, carpet)
    k.box((l + r) / 2, 3.067, (b + f) / 2, r - l, 0.165, f - b, wall)
  }
  k.at(0, 0, 0.078, 0, () => edge(k, 4.047))
  k.at(0, 0, -2.565, 0, () => edge(k, 4.047))
  k.at(4.045, 0, 0.078, Math.PI / 2, () => edge(k, 2.64))
  k.at(0, 0, -1.192, Math.PI / 2, () => edge(k, 1.373))
  k.at(0, 0, -1.877, 0, () => flight(k, 2.628, 1.152))
  k.at(2.628, rise, -0.609, Math.PI, () => flight(k, 2.628, 1.133))
  for (const z of [-1.974, -0.376]) {
    k.cyl(3.317, 0.949, z, 0.061, 0.071, 1.897, white, 8)
    k.box(3.317, 0.047, z, 0.311, 0.094, 0.261, wall)
    k.box(3.317, 1.848, z, 1.302, 0.155, 0.119, white)
  }
  k.box(3.29, rise - 0.061, -1.255, 1.324, 0.122, 2.387, oak)
  k.at(3.917, rise, -0.093, Math.PI / 2, () => guard(k, 2.309, 0, silver))
  for (const z of [-2.402, -0.103]) k.at(2.628, rise, z, 0, () => guard(k, 1.286, 0, silver))
  k.box(0.775, 6.947, -0.814, 6.994, 0.118, 6.613, wall)
  for (const z of [-3.034, -0.661, 1.264])
    for (const x of [-0.349, 2.379]) k.cyl(x, 6.887, z, 0.072, 0.092, 0.029, 'light:#fffbee', 9)
}

export function entrance(k: Kit) {
  const end = 3.487,
    base = 7.741,
    apex = 9.686
  k.at(-end, 0, 0, 0, () => glazing(k, 2 * end, base, 5, clear, charcoal))
  doors(k, 0, charcoal)
  k.tri([-end, base, 0], [end, base, 0], [0, apex, 0], clear)
  for (const y of [2.445, 4.671, 6.367]) k.box(0, y, 0.018, 2 * end, 0.054, 0.107, charcoal)
  for (const s of [-1, 1]) {
    k.rod(0, apex, 0, s * end, base, 0, 0.06, charcoal, 5)
    sheet(
      k,
      [
        [0, 9.892, 2.442],
        [0, 9.892, -12.711],
        [s * end, 7.838, -12.711],
        [s * end, 7.838, 2.442],
      ],
      wall
    )
    // The outer truss projects over the service lane. Keep the
    // photograph's projecting roof clear of passing traffic below.
    for (const z of [2.206, -1.422, -5.926, -9.873]) {
      k.rod(s * end, base, z, 0, apex, z, 0.051, white, 6)
      k.rod(s * end, 6.988, z, 0, 7.621, z, 0.046, white, 5)
      for (let i = 0; i < 3; i++) {
        const x = (i * end) / 3
        k.rod(s * x, 7.621 - x * 0.181, z, s * (x + end / 6), apex - (x + end / 6) * 0.558, z, 0.031, white, 5)
        k.rod(
          s * (x + end / 6),
          apex - (x + end / 6) * 0.558,
          z,
          s * (x + end / 3),
          7.621 - (x + end / 3) * 0.181,
          z,
          0.03,
          white,
          5
        )
      }
      k.rod(s * end, 6.982, z, s * end, base, z, 0.044, white, 6)
    }
    k.box(s * 3.557, 3.877, -6.346, 0.181, 7.783, 12.71, wall)
    k.at(s * 3.448, 0, -3.652, (-s * Math.PI) / 2, () => {
      for (const y of [0, upper]) {
        for (const x of [-0.456, 0.456]) door(k, x, y)
        k.box(s * 1.994, y + 1.097, 0.008, 1.866, 2.193, 0.115, oak)
        panel(k, s * 1.994, y + 1.118, 0.073, 1.731, 2.055, 'glass:#66757b')
      }
    })
    k.box(s * 2.552, upper - 0.144, -7.712, 2.017, 0.284, 9.933, carpet)
    k.at(s * 1.579, 0, -2.746, s > 0 ? 0 : Math.PI, () => edge(k, 1.878))
    k.at(s * 1.58, 0, -2.746, Math.PI / 2, () => edge(k, 7.116))
    for (const z of [-3.31, -6.749, -9.582]) {
      k.box(s * 3.392, 6.482, z, 0.103, 0.337, 0.148, charcoal)
      k.box(s * 3.392, 6.304, z, 0.09, 0.029, 0.141, 'light:#fff8d3')
      for (const y of [2.793, 3.681]) k.ball(s * 1.541, y, z, 0.044, 0.162, 0.162, 'light:#fff8df')
    }
  }
  k.box(0, -0.07, -6.352, 7.003, 0.14, 12.707, 'flags:#baa999')
  k.box(0, upper - 0.136, -11.266, 3.113, 0.272, 2.806, carpet)
  k.box(0, 3.89, -12.716, 7.024, 7.801, 0.152, wall)
  k.at(0, 0, -9.871, 0, () => edge(k, 1.581))
  k.box(0, rise - 0.057, -5.431, 3.018, 0.114, 1.371, oak)
  k.at(0.772, 0, -9.824, -Math.PI / 2, () => flight(k, 3.707, 1.404))
  k.at(-0.772, rise, -6.117, Math.PI / 2, () => flight(k, 3.732, 1.404))
  k.at(-1.496, rise, -4.805, 0, () => guard(k, 2.994, 0, silver))
}
