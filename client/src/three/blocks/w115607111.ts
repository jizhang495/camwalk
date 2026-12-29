import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Small workshop immediately left of the Pye doors, Chris Allen, 23 October 2022.
// https://commons.wikimedia.org/wiki/File:Cambridge_Museum_of_Technology_-_Pye_Building_-_geograph.org.uk_-_7330149.jpg
// The street study keeps the west doors and draws the lower casement.
// Clip the timber laps to the two slate verges above that opening.
function gable(k: Kit, width: number, eaves: number) {
  const ridge = 3.83
  const centre = width / 2
  const foot = eaves - 0.18
  const inset = (y: number) => Math.max(0, ((y - eaves) * centre) / (ridge - eaves))
  k.tri([0, eaves, 0.018], [width, eaves, 0.018], [centre, ridge, 0.018], '#2e2722')
  sheet(k, 0, width, foot, eaves, 0.018, '#2e2722')
  for (let i = 0; i < 10; i++) {
    const low = foot + i * 0.165
    const top = low + 0.149
    const a = inset(low)
    const b = inset(top)
    const tint = ['#483a30', '#3e3430', '#37312d', '#4b3f37'][i % 4]
    k.tri([a, low, 0.057], [width - a, low, 0.057], [width - b, top, 0.029], tint)
    k.tri([a, low, 0.057], [width - b, top, 0.029], [b, top, 0.029], tint)
  }
  k.box(centre, foot - 0.019, 0.032, width, 0.038, 0.089, '#382e26')
  // Small pale cowl at the peak and a short pipe on a rusty bracket.
  const x = centre + 0.42
  k.cyl(x, 3.077, 0.116, 0.211, 0.162, 0.223, '#d9c78d', 4, 0, Math.PI / 4)
  k.cyl(x, 3.239, 0.116, 0.044, 0.222, 0.114, '#e9dbab', 4, 0, Math.PI / 4)
  k.box(3.51, 2.553, 0.091, 0.239, 0.152, 0.101, '#844b36')
  k.rod(3.51, 2.553, 0.155, 3.77, 2.532, 0.165, 0.046, 'metal:#a0714d', 7)
  k.rod(3.77, 2.532, 0.165, 4.57, 2.882, 0.155, 0.039, 'metal:#c0bdb3', 7)
  k.box(4.57, 2.882, 0.106, 0.092, 0.081, 0.126, '#403e3d')
}

// Gutter and vertical pipe are supplied by the east return. The shoe
// must meet that pipe 140 mm back from the corner, behind the verge.
function outlet(k: Kit, eaves: number) {
  k.box(0.14, eaves - 0.125, 0.141, 0.161, 0.148, 0.122, '#302b28')
  k.rod(0.14, eaves - 0.119, 0.147, 0.14, eaves - 0.309, 0.055, 0.044, '#252424', 7)
  for (const y of [0.33, 1.85]) k.box(0.14, y, 0.05, 0.123, 0.035, 0.116, '#41362c')
}

export default {
  id: 'w115607111',
  name: 'Museum of Technology workshop beside the Pye Building',
  partOf: 'w115607786',
  view: [1786.38, -937.98, 1798.37, -945.14, 1.83],
  extra(k, site, eaves) {
    const p = site.points
    along(k, p[3], p[0], (w) => {
      gable(k, w, eaves)
      // Pale lintel and green stops around the recessed pair of lights.
      k.box(3.28, 1.968, 0.022, 1.18, 0.15, 0.071, 'stone:#b7a480')
      for (const s of [-1, 1]) k.box(3.28 + s * 0.49, 1.286, 0.017, 0.057, 1.22, 0.065, '#25473d')
      k.box(3.28, 1.876, 0.026, 1.023, 0.047, 0.057, '#25473d')
    })
    along(k, p[0], p[1], () => outlet(k, eaves))
  },
} satisfies BuildingDetail
