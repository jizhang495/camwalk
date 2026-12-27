import { length, yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// The cylinder to the west of the three track doors is seen end-on
// in the 20 April 2016 siding photograph. The 2021 aerial places the
// long, narrow structure in line with the west wall of the depot.
// https://commons.wikimedia.org/wiki/File:Coldham_Lane_depot.jpg
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2021/05/Coldhams-Road-Brochure.pdf#page=4
const steel = 'metal:#5c554b'
const oxide = 'enamel:#854c38'

export default {
  id: 'w1337808021',
  name: 'Coldham Lane depot trackside tank',
  partOf: 'w45270666',
  view: [1983.5, -118.4, 1958.35, -159.45, 3.63],
  eaves: 3.4,
  roofRise: 0.47,
  mass(k, site) {
    const [a, b, c] = site.points
    const run = length(a, b),
      wide = length(b, c)
    k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, b), () => {
      // Keep the concrete base on the mapped rectangle between the fences.
      k.box(0, 0.043, 0, run, 0.604, wide, 'stone:#989187')
      for (const side of [-1, 1]) {
        const z = side * (wide / 2 - 0.084)
        k.box(0, 0.753, z, run - 0.05, 0.85, 0.163, 'brick:#a7725d')
        k.box(0, 1.196, z, run, 0.085, 0.184, 'stone:#b3a795')
        k.box(0, 1.68, z, run - 0.08, 0.059, 0.05, steel)
        for (const x of [-8.97, -5.99, -2.99, 0, 2.99, 5.99, 8.97])
          k.box(x, 1.447, z, 0.045, 0.463, 0.046, steel)
      }
      const axis = 2.08,
        r = 1.79,
        body = run - 0.52
      const barrel = (x: number, radius: number, w: number, material: string) =>
        k.cyl(x, axis, 0, radius, radius, w, material, 16, 0, 0, Math.PI / 2)
      barrel(0, r, body, 'metal:#806554')
      for (const x of [-6.55, 0, 6.55]) {
        k.box(x, 0.575, 0, 0.63, 0.546, 3.46, 'stone:#a97d6a')
        barrel(x, r + 0.044, 0.117, steel)
      }
      for (const s of [-1, 1]) {
        barrel(s * (body / 2 - 0.047), r + 0.018, 0.177, oxide)
        barrel(s * (body / 2 + 0.047), r - 0.106, 0.058, s < 0 ? '#c6bd83' : '#948c72')
      }
      // The pale southern end has two short red bands below the centre.
      for (const y of [1.12, 1.43]) k.box(-body / 2 - 0.091, y, 0, 0.05, 0.131, 2.4, 'enamel:#c0584f')
      k.cyl(-6.3, 3.89, 0, 0.31, 0.31, 0.32, oxide, 8)
      k.cyl(-6.3, 4.058, 0, 0.39, 0.39, 0.075, steel, 8)
      k.cyl(-6.3, 4.13, 0, 0.09, 0.09, 0.12, oxide, 6)
      k.rod(-6.3, 4.18, 0, -6.3, 4.18, 1.1, 0.063, oxide, 6)
      k.rod(-6.3, 4.18, 1.08, -6.3, 3.32, 1.08, 0.063, oxide, 6)
    })
    return true
  },
} satisfies BuildingDetail
