import type { Kit } from '../kit'
import { graphite, silver } from '../regional/babbageParts'
import { table } from '../regional/girtonReading'
import { arc } from '../regional/mathsCentreParts'
import { panel } from '../regional/westCambridgeLabs'

// W107-A, Charles Babbage Road. The front faces +Z and the fixed
// sidelights beside the revolving door meet the mapped entrance point.
// The building record gives the photograph, access survey and estimates.
const clear = 'plateGlass:#97b9be',
  shade = '#9ca8a8',
  oak = '#a78963',
  seat = '#305063',
  pale = '#d5d7cf'

function doors(k: Kit) {
  // 1.02 m sliding pair and fixed panes on either side of the opening.
  k.at(-5.304, 0, 0, 0, () => {
    panel(k, 0, 1.218, 0.018, 2.21, 2.436, clear)
    for (const u of [-1.096, -0.539, 0, 0.539, 1.096]) k.box(u, 1.218, 0.051, 0.058, 2.436, 0.096, graphite)
    for (const y of [0.045, 1.147, 2.342]) k.box(0, y, 0.056, 2.214, 0.068, 0.094, graphite)
    k.box(0, 2.407, 0.127, 0.221, 0.073, 0.097, silver)
    k.box(-1.121, 1.18, 0.134, 0.133, 0.188, 0.076, silver)
    panel(k, -1.121, 1.201, 0.183, 0.074, 0.048, graphite)
    k.box(-1.121, 1, 0.139, 0.081, 0.113, 0.052, graphite)
  })
  k.at(-3.04, 0, -0.962, 0, () => {
    // Include the jamb thickness in the 98 cm clear opening.
    const r = 1.05,
      half = Math.asin(0.537 / r)
    for (const s of [-1, 1]) panel(k, s * 0.818, 1.18, 0.923, 0.557, 2.262, clear)
    for (const start of [0, Math.PI]) {
      arc(k, r, start + half, start + Math.PI - half, 0.047, 2.32, clear, 0.246)
      for (const a of [start + half, start + Math.PI - half])
        k.box(r * Math.sin(a), 1.164, r * Math.cos(a), 0.071, 2.327, 0.065, graphite, 0, a)
    }
    for (let i = 0; i < 3; i++) {
      k.at(0, 0, 0, 0.31 + (i * Math.PI * 2) / 3, () => {
        panel(k, 0.491, 1.167, 0, 0.982, 2.264, clear)
        k.box(0.97, 1.161, 0, 0.048, 2.286, 0.049, graphite)
        k.box(0.564, 1.044, 0.063, 0.832, 0.038, 0.046, silver)
      })
    }
    k.cyl(0, 1.17, 0, 0.048, 0.048, 2.34, silver, 8)
    k.cyl(0, 0.03, 0, 1.106, 1.106, 0.054, graphite, 20)
    k.cyl(0, 2.367, 0, 1.104, 1.104, 0.142, graphite, 20)
  })
}

// Fixed furniture is indicated only in the part of the foyer seen from
// the square. The access guide places the desk 5 m diagonally to the right.
function lobby(k: Kit) {
  k.box(-2.33, -0.083, -4.02, 8.42, 0.166, 8.21, 'honedStone:#80827b')
  k.box(-4.023, 0.015, -1.32, 4.764, 0.029, 2.583, '#374246')
  k.box(-2.33, 5.846, -4.02, 8.42, 0.185, 8.21, '#7c8181')
  panel(k, -2.33, 2.88, -8.077, 8.42, 5.76, shade)
  panel(k, -3.22, 1.394, -8.051, 4.634, 2.788, 'glass:#4c6770')
  for (let i = -2; i <= 2; i++) k.box(-3.22 + i * 1.14, 1.394, -8.026, 0.055, 2.788, 0.076, graphite)
  for (const x of [-6.49, 1.836]) k.box(x, 2.88, -4.02, 0.098, 5.76, 8.086, shade)
  for (const x of [-5.404, -3.576, -1.748, 0.08]) {
    for (const z of [-1.42, -3.82, -6.22]) k.box(x, 5.724, z, 0.514, 0.071, 0.482, 'light:#e4eee9')
  }
  k.at(-0.69, 0, -4.23, -0.456, () => {
    for (const [x, w, h] of [
      [-0.895, 1.12, 0.76],
      [0.574, 1.817, 0.96],
    ]) {
      k.box(x, h / 2, 0, w, h, 0.676, oak)
      k.box(x, h, 0.047, w, 0.055, 0.782, pale)
      panel(k, x, 0.067, 0.345, w, 0.134, graphite)
    }
    panel(k, 0.576, 1.589, 0.083, 1.834, 1.209, clear)
    for (const x of [-0.333, 1.48]) k.box(x, 1.589, 0.077, 0.045, 1.21, 0.05, silver)
    k.box(0.576, 2.206, 0.077, 1.856, 0.047, 0.058, silver)
    k.box(0.773, 1.266, -0.144, 0.539, 0.362, 0.06, graphite)
    k.box(0.773, 1.063, -0.144, 0.056, 0.216, 0.051, graphite)
  })
  k.at(-5.846, 0, -4.11, Math.PI / 2, () => {
    k.box(0, 0.247, 0, 2.441, 0.447, 0.688, seat)
    k.box(0, 0.661, -0.292, 2.441, 0.502, 0.161, seat, -0.085)
    for (const s of [-1, 1]) k.box(s * 1.165, 0.563, 0, 0.113, 0.223, 0.666, seat)
    k.at(0, 0, 0.964, 0, () => table(k, 1.314, 0.586, oak, graphite, 0.428))
  })
}

export function msmReception(k: Kit) {
  lobby(k)
  doors(k)
  panel(k, -0.935, 1.217, 0.021, 2.01, 2.434, clear)
  for (const x of [-6.457, -4.173, -1.94, -0.935, 0.053]) k.box(x, 1.236, 0.054, 0.092, 2.472, 0.14, graphite)
  // A dark spandrel separates the entrance doors from the higher glass.
  k.box(-3.23, 3.134, 0.042, 6.603, 1.447, 0.112, 'glass:#74939f')
  panel(k, -2.33, 4.802, 0.052, 8.422, 1.905, clear)
  for (let i = 0; i <= 6; i++) k.box(-6.53 + 1.099 * i, 4.086, 0.098, 0.062, 3.354, 0.115, graphite)
  k.box(0.94, 4.802, 0.098, 0.062, 1.905, 0.115, graphite)
  for (const y of [0.034, 2.432]) k.box(-3.23, y, 0.08, 6.616, 0.083, 0.142, graphite)
  for (const y of [3.843, 5.735]) k.box(-2.33, y, 0.08, 8.443, 0.083, 0.142, graphite)
}
