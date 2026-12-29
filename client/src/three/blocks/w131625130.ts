import { iron, shelter } from './downingCycleSheds'
import type { BuildingDetail } from './types'

// Across the lane, under the paired windows of Genetics.
const roof = 'pantile:#876759'
const eaves = 2.244

export default {
  id: 'w131625130',
  name: 'Genetics east cycle shelter',
  view: [309.44, 174.51, 317.915, 179.27, 1.801],
  wall: iron,
  roof,
  eaves,
  mass(k, site) {
    const [d, a, b, c] = site.points
    shelter(k, site, [a, b, c, d], eaves, 1.502, roof, 5, ['#855849', '#7a5346', '#865d52'])
    // Longitudinal brace above the first pair of racks, north side.
    k.rod(324.276, 0.884, 176.808, 321.762, 2.099, 177.855, 0.035, iron)
    // The 5 disc shows above this corner in Geograph 7018284. Keep the
    // bracket on the existing upright, clear of the path at ground level.
    const post = 'metal:#77797a'
    k.rod(324.276, 1.87, 176.808, 323.97, 2.07, 176.523, 0.028, post)
    k.rod(323.97, 2.07, 176.523, 323.97, 3.09, 176.523, 0.031, post)
    k.at(323.97, 3.048, 176.523, 2.19, () => {
      k.cyl(0, 0, 0.025, 0.294, 0.294, 0.045, 'enamel:#a42d35', 20, Math.PI / 2)
      k.cyl(0, 0, 0.052, 0.242, 0.242, 0.014, 'enamel:#e8e6de', 20, Math.PI / 2)
      k.sign(0, 0, 0.066, 0.25, 0.318, '5', 'transparent', '#242627', 0, {
        font: 'Arial,sans-serif',
        border: false,
        height: 0.94,
      })
    })
    // Long diagonal visible across the west end.
    k.rod(311.706, 2.086, 182.044, 313.393, 0.708, 185.474, 0.031, iron)
    return true
  },
} satisfies BuildingDetail
