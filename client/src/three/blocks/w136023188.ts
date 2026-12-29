import type { Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { inscription } from '../regional/millLettering'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Meghna, 205 Victoria Road, at the corner of Clare Street. Until about 2000 the
// Blackamoor's Head. The walls and roofs with their heights are in
// regional/streets/w386808585.ts.
//
// Seen: yellow painted brick, dark red boards under the windows, brown frames and a
// long dark sign in a photograph of January 2022 on useyourlocal.com and at the edge of
// an agent's photograph of number 207. The hygiene inspection of 15 October 2025 shows it
// open under this name: https://ratings.food.gov.uk/business/1473054/meghna-cambridge
// John Sutton, 19 April 2021, looking east from the north pavement:
// https://commons.wikimedia.org/wiki/File:-2021-04-19_Victoria_Road,_Cambridge.jpg
// The corner is blind above the boarded display. Two hooded lamps light
// a red and black fascia. The side windows and sign sizes are estimates.
const board = '#2a1a1b',
  red = '#a3262a',
  maroon = '#6a2422',
  ivory = '#f0e6cf',
  iron = 'enamel:#292728'

// All distances on this front start at the Clare Street corner.
function fascia(k: Kit, w: number) {
  const x = w / 2
  k.box(x, 3.01, 0.07, w - 0.068, 0.921, 0.14, 'enamel:#813436')
  panel(k, x, 3.013, 0.144, w - 0.08, 0.348, board)
  for (const side of [-1, 1]) {
    k.box(x, 3.01 + side * 0.447, 0.132, w - 0.04, 0.033, 0.065, 'metal:#d3cfbe')
    k.box(x + side * (x - 0.037), 3.01, 0.13, 0.032, 0.862, 0.057, 'metal:#d3cfbe')
  }
  // The name is legible on the oval. Leave the small copy off the band.
  const centre = 2.87
  for (const [z, scale, tint] of [
    [0.149, 1, '#bd975a'],
    [0.154, 0.953, '#211b1e'],
  ] as const) {
    const rim = (angle: number): [number, number, number] => [
      centre + Math.cos(angle) * 0.636 * scale,
      3.01 + Math.sin(angle) * 0.402 * scale,
      z,
    ]
    for (let i = 0; i < 24; i++)
      k.tri([centre, 3.01, z], rim((i * Math.PI) / 12), rim(((i + 1) * Math.PI) / 12), tint)
  }
  inscription(k, centre, 3.071, 0.161, 0.184, 'MEGHNA', '#e1b762', false, 7.4)
  panel(k, centre, 2.929, 0.161, 0.752, 0.019, ivory)
  // Keep the small projecting sign at the west end and its mounting.
  k.box(w - 0.3, 3.05, 0.446, 0.09, 0.62, 0.62, red)
}

function lamps(k: Kit, w: number) {
  // Timber below the shared gutter. The hoods pivot down from short
  // brackets, with a pale lens recessed under each dark rim.
  k.box(w / 2, 5.244, 0.113, w, 0.11, 0.231, 'enamel:#682c29')
  for (const x of [1.08, 3.32]) {
    k.box(x, 5.023, 0.035, 0.236, 0.141, 0.07, iron)
    k.box(x, 4.994, 0.17, 0.083, 0.061, 0.265, iron, 0.234)
    k.box(x, 4.952, 0.303, 0.409, 0.118, 0.259, iron, 0.32)
    k.box(x, 4.893, 0.283, 0.334, 0.013, 0.19, 'glass:#99947f', 0.32)
  }
}

function display(k: Kit) {
  // Edge 9 in the study supplies the 1.73 m wide recessed window and
  // sill at 1.06 m. Keep the original central door and its step clear.
  const x = 1.525
  k.box(x, 0.504, 0.017, 1.747, 1.012, 0.038, '#391f20')
  for (let i = 0; i < 8; i++)
    k.box(x, 0.067 + i * 0.124, 0.042, 1.683, 0.115, 0.022, i % 3 ? 'enamel:#722828' : 'enamel:#6b2927')
  for (const side of [-1, 1]) {
    k.box(x + side * 0.858, 0.502, 0.041, 0.059, 1.001, 0.044, maroon)
    k.box(x + side * 0.856, 2.375, 0.038, 0.065, 0.35, 0.085, maroon)
    k.box(x + side * 0.701, 2.387, 0.095, 0.088, 0.131, 0.189, iron)
    k.cyl(x + side * 0.701, 2.314, 0.216, 0.083, 0.094, 0.221, iron, 8, -0.779)
  }
  windowGlass(k, x, 2.37, 0.012, 1.66, 0.311, 7, false, 'glass:#493736')
  k.box(x, 2.225, 0.047, 1.77, 0.067, 0.088, maroon)
  k.box(x, 2.51, 0.045, 1.77, 0.067, 0.093, maroon)
  k.box(x, 0.819, 0.064, 0.57, 0.244, 0.018, 'matte:#e4e1d7')
  panel(k, x, 0.858, 0.078, 0.356, 0.035, red)
  panel(k, x, 0.778, 0.078, 0.442, 0.023, '#665654')
}

export default {
  id: 'w136023188',
  name: 'Meghna',
  view: [-300.5, -1273.5, -308.2, -1261, 2.9],
  extra(k, { points: P }) {
    facing(k, P[9], P[10], (w) => {
      k.at(-w / 2, 0, 0, 0, () => {
        lamps(k, w)
        fascia(k, w)
        display(k)
        k.box(w - 0.944, 0.42, 0.03, 1.5, 0.78, 0.05, maroon)
      })
    })
    facing(k, P[8], P[9], (w) => {
      const x = w / 2 - 4.6
      k.box(x, 2.95, 0.07, 5.6, 0.6, 0.12, board)
      k.box(x - 1.9, 2.95, 0.08, 1.8, 0.6, 0.12, red)
      inscription(k, x + 0.9, 2.95, 0.14, 0.32, 'MEGHNA', ivory)
      k.box(0, 0.42, 0.025, w - 0.1, 0.78, 0.04, maroon)
    })
  },
} satisfies BuildingDetail
