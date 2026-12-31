import type { Kit } from '../kit'
import { opening as sashOpening, sash } from '../regional/gwydirParts'
import { sheet, type P3 } from '../regional/placeParts'
import { hallYaw, stageEnd } from '../regional/places/plans/grantchesterHall'
import { masonry, opening, panel } from './botolphMasonry'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// https://www.geograph.org.uk/photo/6816807, John Sutton, 24 April 2021.
// The five sash windows face Vicarage Drive. The parish guide shows the
// two exits below them and the everyday entrance in the lower wing.
// https://grantchester.org.uk/activities/village-hall/village-hall-user-guide/
const lime = 'render:#fffdf2'
const trim = '#eee9d9'
const iron = 'enamel:#23252a'
const tiles = 'concreteTile:#554d43'
const width = 8.8,
  depth = 14.54,
  eaves = 4.08

function side(k: Kit, west: boolean) {
  const windows = [-2, -1, 0, 1, 2].map((i) => {
    const exit = west ? i === -1 || i === 2 : i === -2
    return opening((i * depth) / 5, 1.01, exit ? 2.08 : 1.864, 3.586, 0.155)
  })
  masonry(k, depth, -0.61, eaves + 0.14, lime, windows, trim)
  for (const { x, w, sill, head, depth: inset } of windows) {
    sash(k, sashOpening(x, w, sill, head, inset), { lights: 3, rows: 2, glass: clearPane })
    k.box(x, sill - 0.029, 0.012, w + 0.108, 0.072, 0.249, trim)
    for (const s of [-1, 1]) {
      const u = x + s * 0.514
      k.box(u, (sill + head) / 2, -0.222, 0.173, head - sill + 0.108, 0.074, '#757768')
      for (const dx of [-0.049, 0.013, 0.066])
        panel(k, u + dx, (sill + head) / 2, -0.261, 0.023, head - sill + 0.09, '#535e51')
    }
    if (sill > 2) {
      k.box(x, 0.977, 0.015, 1.15, 2.129, 0.058, '#242329')
      for (let i = -5; i <= 5; i++) panel(k, x + i * 0.102, 1, 0.047, 0.009, 2.05, '#100f12')
      k.box(x, 1.04, -0.053, 1.19, 2.095, 0.056, '#656665')
    } else k.box(x, 0.453, -0.091, 1.05, 0.53, 0.161, '#c4bfb1')
  }
  for (const i of [-1.5, -0.5, 0.5, 1.5])
    k.box((i * depth) / 5, eaves / 2, 0.019, 0.052, eaves, 0.031, '#615c53')
  for (const s of [-1, 1]) {
    const x = s * (depth / 2 - 0.16)
    k.cyl(x, 1.72, 0.086, 0.053, 0.053, 4.1, iron, 8)
    k.rod(x, 3.751, 0.086, x, 4.01, 0.32, 0.054, iron, 8)
    if (west) k.box(x - s * 0.14, 2.649, 0.054, 0.123, 0.23, 0.105, '#d1c6a6')
  }
  k.box(0, 4, 0.222, depth + 0.23, 0.145, 0.211, '#514536')
  k.cyl(0, 3.996, 0.336, 0.073, 0.073, depth + 0.31, iron, 8, 0, 0, Math.PI / 2)
  if (west) {
    for (const [a, b] of [
      [-7, -3.62],
      [-2.16, 5.08],
    ]) {
      k.box((a + b) / 2, 0.807, 0.103, b - a, 0.049, 0.06, iron)
      const count = Math.ceil((b - a) / 1.83)
      for (let i = 0; i <= count; i++) {
        const x = a + 0.095 + ((b - a - 0.19) * i) / count
        k.box(x, 0.752, 0.048, 0.023, 0.026, 0.108, iron)
        k.box(x, 0.777, 0.105, 0.023, 0.063, 0.026, iron)
      }
    }
  }
}

function gable(k: Kit, rear: boolean) {
  // Dark overlapping boards carry a small pale metal vent on the rear.
  k.box(0, 1.82, -0.105, width, 4.54, 0.21, lime)
  const y = (i: number) => eaves + (i * 2.593) / 15
  const edge = (i: number) => ((15 - i) * 4.54) / 15
  for (let i = 0; i < 15; i++) {
    const w = edge(i),
      u = edge(i + 1)
    sheet(
      k,
      [
        [-w, y(i), 0.041],
        [w, y(i), 0.041],
        [u, y(i + 1), 0],
        [-u, y(i + 1), 0],
      ],
      i % 4 ? '#433e38' : '#393832'
    )
    sheet(
      k,
      [
        [-w, y(i), -0.01],
        [w, y(i), -0.01],
        [w, y(i), 0.041],
        [-w, y(i), 0.041],
      ],
      '#292722'
    )
  }
  if (rear) {
    k.box(0, 5.06, 0.067, 0.963, 0.713, 0.083, '#222120')
    for (let i = 0; i < 9; i++) k.box(0, 4.791 + i * 0.067, 0.132, 0.818, 0.027, 0.069, '#dadad0', 0.29)
    k.box(0, 4.708, 0.107, 1.077, 0.067, 0.156, trim)
  }
}

function roof(k: Kit) {
  for (const s of [-1, 1]) {
    const edge = s * 4.733
    sheet(
      k,
      [
        [edge, 4.046, -0.18],
        [edge, 4.046, depth + 0.18],
        [0, 6.715, depth + 0.18],
        [0, 6.715, -0.18],
      ],
      tiles
    )
    for (const z of [-0.141, depth + 0.141]) k.rod(edge, 4.047, z, 0, 6.714, z, 0.083, '#534839', 6)
    sheet(
      k,
      [
        [s * 4.39, 4.035, 0],
        [s * 4.39, 4.035, depth],
        [0, 6.31, depth],
        [0, 6.31, 0],
      ],
      '#cec4ac'
    )
  }
  k.cyl(0, 6.71, depth / 2, 0.127, 0.127, depth + 0.412, '#736550', 9, Math.PI / 2)
}

function entrance(k: Kit) {
  // The double leaf stays shut. White rails divide the four glazed panels.
  for (const s of [-1, 1]) {
    panel(k, s * 0.426, 1.1, -0.066, 0.82, 2.2, clearPane)
    k.box(s * 0.817, 1.053, -0.051, 0.098, 2.269, 0.107, trim)
    k.box(s * 0.044, 1.051, -0.048, 0.086, 2.27, 0.111, trim)
    k.box(s * 0.065, 1.015, 0.019, 0.053, 0.168, 0.052, 'metal:#84847c')
    k.box(s * 0.065, 1.051, 0.054, 0.031, 0.031, 0.072, 'metal:#85877c')
    k.box(s * 0.131, 1.051, 0.085, 0.156, 0.028, 0.03, 'metal:#a7aba7')
  }
  for (const y of [0.031, 0.883, 2.156]) k.box(0, y, -0.039, 1.724, 0.138, 0.107, trim)
  k.box(0, 2.241, 0.039, 1.899, 0.069, 0.084, trim)
  for (const s of [-1, 1]) k.box(s * 0.883, 1.107, 0.028, 0.052, 2.221, 0.067, trim)
  k.box(1.01, 1.118, 0.024, 0.087, 0.143, 0.078, iron)
  k.box(1.06, 2.121, 0.052, 0.171, 0.267, 0.131, '#e6e3ce')
  // Bowed clear rain canopy on three curved brackets.
  const p = (x: number, t: number): P3 => [x, 2.446 + 0.118 * Math.sin(t * Math.PI) - 0.145 * t, 0.878 * t]
  for (let i = 0; i < 4; i++) {
    const a = i / 4,
      b = (i + 1) / 4
    sheet(k, [p(-1.063, a), p(1.063, a), p(1.063, b), p(-1.063, b)], clearPane)
    for (const x of [-1.029, 0, 1.029]) k.rod(...p(x, a), ...p(x, b), 0.018, iron, 5)
  }
  for (const x of [-1.029, 0, 1.029]) {
    k.box(x, 2.377, 0.016, 0.034, 0.201, 0.04, iron)
    k.rod(x, 2.31, 0.016, ...p(x, 0.5), 0.017, iron, 5)
  }
  k.rod(...p(-1.063, 1), ...p(1.063, 1), 0.018, iron, 5)
}

// The drawing on p. 2 has the kitchen beside the lobby, across the rear
// of the main hall. The mapped narrow return continues to the cloakrooms.
function serviceWing(k: Kit) {
  k.at(-4.4, 0, 17.37, -Math.PI / 2, () => {
    masonry(k, 5.7, -0.36, 2.808, lime, [opening(-1.41, 1.72, 0, 2.22, 0.105)])
    k.at(-1.41, 0, 0, 0, () => entrance(k))
    panel(k, 1.16, 1.756, 0.014, 0.822, 0.663, 'glass:#666e72')
    for (const y of [1.419, 2.09]) k.box(1.16, y, 0.032, 0.885, 0.045, 0.073, trim)
  })
  // Shallow cross-roof and its two triangular cheeks.
  for (const s of [-1, 1]) {
    k.tri([4.4 * s, 2.802, 14.52], [4.4 * s, 2.802, 17.48], [4.4 * s, 3.99, 14.52], lime)
  }
  k.box(-2.265, 1.348, 18.808, 0.082, 2.82, 2.77, lime)
  sheet(
    k,
    [
      [-4.56, 2.796, 17.68],
      [4.56, 2.796, 17.68],
      [4.56, 4.073, 14.51],
      [-4.56, 4.073, 14.51],
    ],
    'concreteTile:#4c4538'
  )
  k.box(4.293, 1.359, 16, 0.205, 2.92, 2.96, lime)
  k.box(0, 1.339, 17.367, 8.79, 3.032, 0.147, lime)
  k.box(-3.314, 1.354, 20.143, 2.172, 2.871, 0.111, lime)
  k.box(-3.316, 2.796, 18.867, 2.416, 0.192, 3.059, 'metal:#686562')
  k.box(-3.403, -0.014, 15.966, 1.981, 0.123, 2.814, '#827365')
  k.box(-2.482, 1.375, 15.988, 0.116, 2.772, 2.9, '#8b7d65')
  k.box(-3.382, 2.55, 15.966, 2.022, 0.078, 2.694, '#a99d8b')
  // The guide's lobby separates two inward-facing doors. Shade the
  // south wall visible through the glazed entrance from the ramp.
  k.at(-3.4, 0, 17.271, Math.PI, () => {
    panel(k, 0, 1.297, 0, 1.991, 2.596, '#827769')
    k.box(-0.097, 1.088, 0.045, 0.975, 2.178, 0.078, '#9f9684')
    panel(k, -0.097, 1.075, 0.088, 0.856, 2.101, '#4f575b')
    panel(k, -0.097, 1.594, 0.093, 0.276, 0.14, '#cdc4a8')
    k.box(0.19, 1.037, 0.112, 0.165, 0.031, 0.042, 'metal:#9e9580')
    k.box(0.667, 1.391, 0.051, 0.281, 0.368, 0.083, '#514b43')
    panel(k, 0.667, 1.391, 0.094, 0.246, 0.33, '#bcb6a1')
  })
  panel(k, -3.322, 1.096, 14.598, 0.926, 2.201, '#686962')
  k.box(-3.322, 1.012, 14.629, 0.487, 0.036, 0.055, 'metal:#c3b995')
  panel(k, 1.426, 1.52, 17.448, 1.475, 1.057, 'glass:#77878a')
  for (const x of [0.7, 1.43, 2.156]) k.box(x, 1.518, 17.47, 0.052, 1.113, 0.076, trim)
}

function interior(k: Kit) {
  // Stage across the north end. The usable boards are 5 by 2 metres.
  k.box(0, -0.014, depth / 2, 8.79, 0.095, depth, 'weatheredOak:#98704e')
  k.box(0, 0.414, 1.738, 5.262, 0.801, 2.609, trim)
  k.box(0, 0.844, 1.738, 5.302, 0.067, 2.61, '#896342')
  for (let i = 0; i < 4; i++)
    k.box(-3.07, 0.131 + i * 0.101, 2.917 - i * 0.213, 0.835, 0.201 + i * 0.202, 0.217, trim)
  for (let i = -13; i <= 13; i++) {
    const side = i % 2
    k.box(i * 0.182, 2.197, 1.65 + side * 0.029, 0.194, 2.657, 0.136, side ? '#b49d73' : '#bdab8a')
  }
  for (const s of [-1, 1]) {
    k.box(s * 2.609, 2.252, 2.599, 0.458, 2.864, 0.275, '#686c59')
    k.box(s * 3.384, 1.307, depth - 0.255, 1.016, 2.54, 0.102, '#767770')
  }
  k.box(0, 3.687, 2.817, 5.973, 0.267, 0.287, trim)
  for (const z of [3.861, 7.27, 10.679]) {
    k.box(0, 4.106, z, 8.76, 0.123, 0.072, trim)
    for (const s of [-1, 1]) {
      k.rod(0, 6.223, z, 2.19 * s, 4.102, z, 0.047, trim, 5)
      k.cyl(1.93 * s, 4.393, z, 0.011, 0.011, 1.886, trim, 5)
      k.ball(1.93 * s, 3.473, z, 0.31, 0.318, 0.31, '#fff2d5')
    }
  }
}

export default {
  id: 'w179316441',
  name: 'Grantchester Village Hall',
  view: [-1644.27, 2657.83, -1638.82, 2656.12, 1.79],
  eaves,
  roofRise: 2.76,
  mass(k) {
    k.at(stageEnd[0], 0, stageEnd[1], hallYaw, () => {
      k.at(-4.4, 0, depth / 2, -Math.PI / 2, () => side(k, true))
      k.at(4.4, 0, depth / 2, Math.PI / 2, () => side(k, false))
      k.at(0, 0, 0, Math.PI, () => gable(k, false))
      k.at(0, 0, depth, 0, () => gable(k, true))
      roof(k)
      serviceWing(k)
      interior(k)
    })
    return true
  },
} satisfies BuildingDetail
