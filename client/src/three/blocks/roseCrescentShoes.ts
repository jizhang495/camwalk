import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter, lining } from './displayJoinery'
import { clothesRail, foldedTable } from './marketStreetDisplays'

const black = '#262022'
const brass = 'metal:#b68d54'
const chestnut = 'weatheredOak:#834d31'
const oak = 'weatheredOak:#bc9363'
const sides = [-1, 1]
const leather = ['#863d21', '#bd7740', '#352321', '#753e36', '#443332']

function shoe(k: Kit, colour: string, boot: boolean) {
  k.box(0.103, 0.009, 0, 0.099, 0.018, 0.103, black)
  k.ball(0, 0.023, 0, 0.171, 0.02, 0.065, black)
  k.ball(-0.022, 0.055, 0, 0.143, 0.04, 0.062, colour)
  k.ball(0.071, 0.086, 0, 0.084, 0.069, 0.059, colour)
  if (boot) {
    k.cyl(0.085, 0.167, 0, 0.067, 0.074, 0.199, colour, 8)
    k.cyl(0.085, 0.267, 0, 0.057, 0.057, 0.005, black, 8)
    k.box(0.085, 0.186, 0.063, 0.064, 0.137, 0.013, black)
    for (const s of sides) k.box(0.085 + s * 0.056, 0.272, 0, 0.018, 0.059, 0.023, '#c2a277')
  } else {
    k.ball(0.104, 0.14, 0, 0.043, 0.009, 0.033, black)
    for (let j = 0; j < 3; j++) k.box(-0.017 + j * 0.019, 0.101 + j * 0.014, 0, 0.009, 0.007, 0.083, '#302527')
  }
}

// Two tiers behind the glass, standing on the stall riser. Turn neighbouring
// pairs slightly so visitors see the heel, toe and profile from the lane.
export function shoeWindow(k: Kit, w: number, boot = false) {
  k.box(0, 0.479, -0.244, w, 0.694, 0.513, boot ? '#123d31' : chestnut)
  for (const s of sides) k.box(s * (w / 2 - 0.037), 1.037, -0.349, 0.025, 0.721, 0.025, brass)
  const count = Math.floor(w / 0.456)
  for (const [row, y] of [0.856, 1.346].entries()) {
    k.box(0, y, -0.228, w, 0.059, 0.456, oak)
    k.box(0, y + 0.017, 0.004, w, 0.012, 0.009, brass)
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * (w - 0.057)
      const n = i + 2 * row
      k.at(x, y + 0.03, -0.217, n % 2 ? -0.321 : 0.449, () => shoe(k, leather[n % 5], boot))
      if (i % 2 === row) panel(k, x, y, 0.011, 0.08, 0.043, '#efdec0')
    }
  }
}

// Stockroom boxes beneath three open, lit shelves. The deeper side bays
// have simpler leather profiles than the shoes nearest the glass.
function cabinet(k: Kit, w: number, wood: string, boot = false) {
  const n = Math.floor(w / 0.411)
  const pitch = (w - 0.092) / n
  k.box(0, 1.125, -0.165, w, 2.25, 0.049, wood)
  for (const s of sides) k.box(s * (w / 2 - 0.023), 1.125, 0, 0.046, 2.25, 0.342, wood)
  k.box(0, 0.089, -0.01, w, 0.178, 0.309, wood)
  k.box(0, 2.216, 0, w, 0.068, 0.36, wood)
  for (let row = 0; row < 3; row++) {
    const y = 0.733 + row * 0.497
    k.box(0, y, 0, w, 0.041, 0.364, wood)
    k.box(0, y + 0.434, 0.119, w - 0.103, 0.028, 0.033, '!#ffdf9a')
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * pitch
      const colour = leather[(i + row * 2) % 5]
      const box = (i + row) % 3 ? '#472d27' : '#91553b'
      const h = 0.267 + row * 0.177
      k.box(x, h, -0.014, pitch - 0.03, 0.162, 0.26, box)
      panel(k, x, h + 0.021, 0.119, 0.094, 0.052, '#eddfc8')
      k.box(x, h + 0.068, -0.014, pitch - 0.024, 0.036, 0.269, '#ba905c')
      k.box(x, y + 0.041, 0, 0.286, 0.041, 0.106, black)
      k.ball(x, y + 0.089, 0, 0.145, 0.051, 0.062, colour)
      k.cyl(x + 0.078, y + (boot ? 0.166 : 0.109), 0, 0.054, 0.065, boot ? 0.185 : 0.078, colour, 8)
      if (boot) k.box(x + 0.078, y + 0.18, 0.058, 0.053, 0.102, 0.009, black)
    }
  }
}

function seat(k: Kit, w: number, tint: string, arms = false) {
  for (const s of sides) {
    for (const d of sides) k.box(s * (w / 2 - 0.079), 0.14, d * 0.233, 0.062, 0.28, 0.062, chestnut)
    if (arms) k.box(s * (w / 2 - 0.058), 0.519, 0, 0.116, 0.349, 0.676, tint)
  }
  k.box(0, 0.278, 0, w, 0.159, 0.653, chestnut)
  k.box(0, 0.408, 0, arms ? w - 0.228 : w, 0.143, 0.652, tint)
  if (arms) k.box(0, 0.695, -0.352, w, 0.611, 0.145, tint, -0.12)
}

export function cheaney(k: Kit, w: number) {
  lining(k, w - 0.343, 2.687, 5.787, '#ede4cf', 'weatheredOak:#956546')
  k.at(1.431, 0, -2.563, -Math.PI / 2, () => cabinet(k, 3.397, oak))
  k.at(-0.551, 0, -5.539, 0, () => cabinet(k, 2.104, chestnut))
  k.at(-0.524, 0, -4.531, 0, () => counter(k, 1.977, chestnut, oak))
  k.box(1.087, 1.295, -5.684, 1.046, 2.343, 0.059, chestnut)
  k.box(1.087, 1.295, -5.632, 0.954, 2.211, 0.05, 'glass:#8b9597')
  k.box(-0.079, 0.008, -2.392, 2.079, 0.016, 2.358, '#74463f')
  k.at(0.053, 0.016, -2.345, -Math.PI / 2, () => seat(k, 1.532, '#99624c'))
  // Sample shoe on a low stand by the fitting bench.
  k.box(-0.688, 0.109, -2.686, 0.43, 0.186, 0.328, oak)
  k.at(-0.688, 0.202, -2.686, 0.392, () => shoe(k, '#7b3721', false))
}

export function bootRoom(k: Kit, w: number) {
  const green = '#123d31'
  const shirts = ['#ede4cf', '#8a9685', '#353944', '#b69967', '#7d4a37']
  lining(k, w - 0.343, 2.687, 6.794, '#e9dec7', 'weatheredOak:#917151')
  for (const s of sides) {
    k.at(s * 6.109, 0, -3.154, (-s * Math.PI) / 2, () => clothesRail(k, 4.127, shirts))
    k.at(s * 3.729, 0, -6.512, 0, () => cabinet(k, 3.548, chestnut, true))
    k.box(s * 3.31, 0.009, -2.889, 3.744, 0.018, 2.718, '#b8946c')
    k.at(s * 4.176, 0.018, -2.847, (-s * Math.PI) / 2, () => seat(k, 1.537, '#583726'))
    k.at(s * 2.458, 0.018, -2.847, (-s * Math.PI) / 2, () => foldedTable(k, 1.428, 0.725, oak, shirts))
    k.box(s * 3.308, 2.379, -2.953, 0.017, 0.618, 0.017, black)
    k.cyl(s * 3.308, 2.001, -2.953, 0.082, 0.326, 0.195, green, 10)
    k.cyl(s * 3.308, 1.897, -2.953, 0.296, 0.296, 0.021, '!#ffe4ac', 10)
  }
  k.box(0, 1.334, -6.699, 3.65, 2.666, 0.069, green)
  k.sign(0, 1.819, -6.654, 2.912, 0.425, 'R.M.Williams', green, '#edca86', 0, { border: false })
  k.at(0, 0, -5.051, 0, () => counter(k, 3.484, green, chestnut))
  // An island with looped Chelsea boots links the two former shop bays.
  k.box(0, 0.394, -1.718, 1.938, 0.788, 0.796, chestnut)
  k.box(0, 0.823, -1.718, 2.024, 0.071, 0.861, oak)
  for (const s of sides) k.at(0.536 * s, 0.859, -1.607, -s * 0.359, () => shoe(k, leather[1 + s], true))
  k.box(0, 0.962, -1.718, 0.398, 0.207, 0.41, green)
  k.at(0, 1.066, -1.718, 0.316, () => shoe(k, leather[1], true))
}

export function loake(k: Kit, w: number) {
  // The end wall draws in towards Market Hill. Follow it at the rear so
  // the right-hand case never breaks through the exposed return.
  const edge = w / 2 - 0.171
  const depth = 5.204
  const inset = 0.852
  for (const y of [0, 2.687]) {
    const tint = y ? '#e8e3da' : 'weatheredOak:#805940'
    k.tri([-edge, y, 0], [edge, y, 0], [edge - inset, y, -depth], tint)
    k.tri([-edge, y, 0], [edge - inset, y, -depth], [-edge, y, -depth], tint)
  }
  k.box(-edge, 1.344, -depth / 2, 0.052, 2.688, depth, '#eee5d7')
  k.box(
    edge - inset / 2,
    1.344,
    -depth / 2,
    0.052,
    2.688,
    Math.hypot(depth, inset),
    '#eee5d7',
    0,
    Math.atan2(inset, depth)
  )
  k.box(-inset / 2, 1.344, -depth, 2 * edge - inset, 2.688, 0.051, '#eee5d7')
  k.at(-3.467, 0, -2.743, Math.PI / 2, () => cabinet(k, 3.683, chestnut))
  k.at(1.315, 0, -4.931, 0, () => cabinet(k, 2.899, oak))
  k.at(edge - inset / 2 - 0.093, 0, -depth / 2, Math.atan2(inset, depth) - Math.PI / 2, () => {
    k.box(0, 1.334, 0, 1.345, 2.314, 0.128, chestnut)
    k.box(0, 1.334, 0.078, 1.211, 2.197, 0.031, 'glass:#858f95')
  })
  k.at(-1.685, 0, -4.031, 0, () => counter(k, 2.437, chestnut, oak))
  k.box(-1.661, 1.561, -5.112, 2.377, 1.549, 0.063, black)
  k.sign(-1.661, 1.878, -5.072, 1.863, 0.605, 'Loake', black, '#e4c082', 0, { border: false })
  k.box(-0.155, 0.009, -2.356, 4.747, 0.018, 2.209, '#a39275')
  for (const s of sides) {
    k.at(s * 1.651, 0.018, -2.368, -s * 0.678, () => seat(k, 0.885, '#863d21', true))
    k.box(s * 1.65, 2.648, -2.556, 0.09, 0.078, 4.76, brass)
    k.box(s * 1.65, 2.601, -2.556, 0.078, 0.017, 4.73, '!#ffebba')
    k.box(s * 0.951, 0.122, -1.84, 0.463, 0.208, 0.364, oak)
    k.at(s * 0.951, 0.226, -1.84, -s * 0.33, () => shoe(k, leather[2 + s], false))
  }
}
