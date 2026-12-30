import type { Kit } from '../kit'
import { adviceDesk, brochures, takeaway, terminal } from './andrewDisplays'
import { bistro, counter, lining, shelves } from './displayJoinery'

const chalk = '#f3efe9'
const steel = 'metal:#b8b8b5'
const dark = '#302d2b'
const red = '#c82429'

// The bank branches straddle pairs of bays, leaving the two rooms beside
// the intervening café independent. These layouts behind the glass are estimates.
export function hsbcHall(k: Kit, w: number) {
  const navy = '#303046'
  lining(k, w, 2.848, 5.913, '#ddd8d2', '#746f69')
  // The ATM housings back onto the screened Premier consultation area.
  k.box(-3.965, 1.278, -0.274, 2.325, 2.556, 0.606, steel)
  k.box(-3.069, 1.36, -5.81, 3.884, 2.72, 0.116, navy)
  k.sign(-3.038, 1.897, -5.73, 2.25, 0.327, 'HSBC Premier', 'transparent', chalk)
  k.at(-2.398, 0, -3.445, 0.249, () => adviceDesk(k, '#b59475', navy))
  k.at(-0.975, 0, -1.219, 0.05, () => brochures(k, navy, red))
  for (let i = 0; i < 6; i++) k.box(-0.478, 1.159, -5.543 + 0.339 * i, 0.093, 2.318, 0.161, '#a5815c')
  k.box(2.641, 1.38, -5.793, 4.774, 2.754, 0.152, chalk)
  for (const side of [-1, 1]) {
    k.box(2.641 + side * 1.929, 1.38, -5.692, 0.532, 2.754, 0.067, red)
    k.at(2.641 + side * 0.61, 0, -5.453, 0, () => terminal(k, steel, red))
  }
  k.at(1.134, 0, -2.288, 0.298, () => counter(k, 1.703, red, chalk))
  k.box(2.755, 0.011, -0.798, 2.286, 0.022, 1.402, '#595554')
  // Wall-mounted statement printer and forms rail next to the entrance.
  k.at(5.201, 0, -2.74, -Math.PI / 2, () => {
    k.box(0, 1.356, 0, 1.332, 1.744, 0.124, '#bcac95')
    k.box(0, 1.541, 0.072, 0.789, 0.52, 0.067, dark)
    k.box(0, 1.54, 0.11, 0.686, 0.426, 0.017, '!#a8c0c4')
    k.box(0, 1.034, 0.26, 1.384, 0.095, 0.509, navy)
    for (const s of [-1, 1]) k.box(s * 0.325, 1.112, 0.217, 0.235, 0.063, 0.286, chalk)
  })
}

export function santanderHall(k: Kit, w: number) {
  lining(k, w, 2.848, 5.376, '#e5e5e1', '#a39c94')
  // A pair of service positions under a deep red ribbon and downlights.
  k.box(0.812, 1.149, -5.279, 6.233, 2.298, 0.082, '#c1a68a')
  k.box(0.812, 2.37, -4.679, 6.245, 0.417, 1.289, red)
  for (const x of [-0.574, 2.252]) {
    k.cyl(x, 2.157, -4.434, 0.117, 0.117, 0.018, '!#fff6e2', 10)
    k.at(x, 0, -3.893, 0, () => counter(k, 2.267, chalk, '#a8a299'))
    k.box(x, 0.708, -3.565, 2.059, 0.048, 0.011, red)
  }
  k.at(-3.629, 0, -3.286, 0.474, () => adviceDesk(k, chalk, red))
  k.at(4.504, 0, -2.116, -0.53, () => brochures(k, red, '#be9277'))
  for (const [i, colour] of [red, '#635d59', red].entries()) {
    const x = -1.619 + i * 0.827
    k.cyl(x, 0.22, -1.42, 0.364, 0.354, 0.44, colour, 12)
    k.cyl(x, 0.45, -1.42, 0.373, 0.373, 0.049, colour, 12)
  }
}

export function postalHall(k: Kit, w: number) {
  lining(k, w, 2.848, 5.575, '#e3d9c7', '#827c74')
  k.at(-4.951, 0, -2.694, Math.PI / 2, () =>
    shelves(k, 2.561, chalk, ['#bf965c', '#9c7353', '#876551', '#c75f46'])
  )
  // Numbered secure positions along the back wall. Leave the customer
  // lane open from the left-hand entrance through to the parcel scales.
  k.box(0.45, 2.312, -3.762, 8.489, 0.369, 0.345, red)
  for (let i = 0; i < 4; i++) {
    const x = -2.641 + 2.06 * i
    k.at(x, 0, -3.849, 0, () => counter(k, 2.053, '#e5dcd1', '#948978'))
    k.box(x, 1.615, -3.874, 2.044, 1.081, 0.013, 'plateGlass:#adb9bb')
    k.box(x - 1.014, 1.564, -3.874, 0.062, 1.258, 0.093, steel)
    k.sign(x, 2.308, -3.581, 0.242, 0.258, String(i + 1), 'transparent', chalk, 0, { weight: 700 })
    k.box(x - 0.428, 0.98, -3.721, 0.448, 0.08, 0.302, steel)
    k.box(x - 0.428, 1.126, -3.712, 0.317, 0.212, 0.26, '#ac7953')
    k.box(x - 0.432, 1.128, -3.579, 0.15, 0.081, 0.014, chalk)
  }
  for (const x of [-2.672, 0.195, 3.062]) {
    k.cyl(x, 0.027, -2.127, 0.161, 0.181, 0.054, steel, 8)
    k.cyl(x, 0.511, -2.127, 0.034, 0.034, 0.956, steel, 8)
    if (x < 3) k.box(x + 1.4335, 0.899, -2.127, 2.867, 0.071, 0.015, red)
  }
  k.at(-1.731, 0, -0.941, -0.257, () => brochures(k, red, '#315662'))
}

// The two non-parallel elevations at Wendy's look into one dining room.
// In the Emmanuel Street frame the left edge follows the wall beside
// the Post Office, and the two near edges follow the glazing bars.
export function wendys(k: Kit) {
  const paint = '#e3c9a8'
  const wood = '#ae7350'
  // Stop the slabs at the wall line. The jambs and sill under the
  // projected panes close the last 46 cm without crossing the corner pier.
  const plan: [number, number][] = [
    [-7.71, -4.16],
    [-4.454, 0],
    [2.432, 0],
    [2.432, -6.9],
    [-4.109, -6.9],
  ]
  k.convexGround(plan, 0.136, '#947459')
  k.convexGround([...plan].reverse(), 3.728, '#49433d')
  for (let i = 2; i < plan.length; i++) {
    const [x, z] = plan[i]
    const [u, v] = plan[(i + 1) % plan.length]
    k.box(
      (x + u) / 2,
      1.932,
      (z + v) / 2,
      Math.hypot(u - x, v - z) + 0.06,
      3.592,
      0.065,
      paint,
      0,
      Math.atan2(z - v, u - x)
    )
  }
  k.at(0, 0.136, -5.711, 0, () => takeaway(k, false))
  k.box(0, 3.181, -5.862, 4.429, 1.093, 1.673, dark)
  for (const x of [-3.476, -0.801, 1.724]) k.box(x, 3.675, -2.663, 0.103, 0.093, 3.796, '!#ffe5bc')
  for (const [x, z, yaw] of [
    [-4.271, -4.262, -0.269],
    [-2.811, -2.115, 0.107],
    [1.627, -2.28, Math.PI / 2],
  ])
    k.at(x, 0.136, z, yaw, () => bistro(k, wood, '#962a2c'))
  // Timber dado, pendant and drinks dispenser in view from both approaches.
  k.box(2.374, 0.691, -3.438, 0.066, 1.109, 6.813, wood)
  k.box(2.341, 1.277, -3.438, 0.095, 0.077, 6.813, dark)
  k.rod(1.627, 2.368, -2.28, 1.627, 3.727, -2.28, 0.014, dark, 6)
  k.cyl(1.627, 2.288, -2.28, 0.159, 0.293, 0.254, red, 12)
  k.cyl(1.627, 2.154, -2.28, 0.279, 0.279, 0.016, '!#ffe6ba', 12)
  k.box(-3.031, 1.405, -6.819, 1.781, 2.532, 0.076, red)
  k.box(-3.031, 0.636, -6.471, 1.542, 1, 0.608, dark)
  k.box(-3.031, 1.151, -6.392, 1.563, 0.056, 0.773, steel)
  k.box(-3.031, 1.694, -6.626, 1.468, 1.026, 0.309, dark)
  k.box(-3.031, 1.983, -6.39, 1.447, 0.39, 0.373, steel)
  for (const [i, tint] of [red, '#91411f', '#486e47', '#85b3bb'].entries()) {
    const x = -3.548 + 0.345 * i
    k.box(x, 1.997, -6.196, 0.294, 0.271, 0.026, tint)
    k.cyl(x, 1.736, -6.329, 0.032, 0.023, 0.106, steel, 6)
  }
}
