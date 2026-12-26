import type { Vec2 } from '../../../geo'
import { letterBox } from '../millFixtures'
import { boardFence, cycleStand, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { atShop, garages, hoops, screen, shopYaw, things } from '../vineryShopPlan'
import { shed, stand } from '../yardParts'

// Forecourt of the shop and the salon at 4 Vinery Way: red blocks, pillar box, bin and hoops as on
// 29 March 2008, https://www.geograph.org.uk/photo/743104, the boards round the bins and the pole at
// the lane also on 20 December 2017, https://www.geograph.org.uk/photo/7818869.
const quad = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  atShop([u0, v0]),
  atShop([u1, v0]),
  atShop([u1, v1]),
  atShop([u0, v1]),
]
export default {
  *paint(k) {
    pave(k, quad(-8.2, 10.9, -2.6, 0.35), 0.006, 'herringbone:#a4695c')
    // Tarmac from the forecourt to the lane.
    const strip: Vec2[] = [[7, -2.6], [7.4, -7.4], [15, -7.4], [13.4, -2.6], [12.2, 3], [11, 8.2], [9.7, 8.2], [9.7, 0.35], [10.9, 0.35], [10.9, -2.6]]
    pave(k, strip.map(atShop), 0.003, 'asphalt:#a19c94')
    yield
    shed(k, garages)
    yield
    boardFence(k, screen.map(atShop), 1.7, '#7b7364')
    stand(k, atShop(things.letters), shopYaw, () => letterBox(k, false))
    stand(k, atShop(things.bin), shopYaw, () => {
      k.cyl(0, 0.48, 0, 0.27, 0.25, 0.96, '#26292c', 14)
      k.cyl(0, 1, 0, 0.29, 0.29, 0.1, '#33373a', 14)
      k.box(0, 0.8, 0.26, 0.3, 0.12, 0.04, '#101213')
    })
    for (const at of hoops) stand(k, atShop(at), shopYaw, () => cycleStand(k, 0, 0, 'metal:#a9aeb0'))
    // Telegraph pole with the sign of the 5 mph limit on the lane.
    stand(k, atShop(things.pole), shopYaw, () => {
      k.cyl(0, 4.1, 0, 0.1, 0.13, 8.4, '#665b4c', 10)
      k.box(0, 7.9, 0, 0.9, 0.09, 0.09, '#5a5043')
      for (const x of [-0.38, -0.15, 0.15, 0.38]) k.cyl(x, 8, 0, 0.03, 0.04, 0.12, '#d9d8d0', 8)
      k.cyl(0, 2.75, 0.14, 0.24, 0.24, 0.02, '#c5262d', 20, Math.PI / 2)
      k.cyl(0, 2.75, 0.152, 0.185, 0.185, 0.02, '#efefea', 20, Math.PI / 2)
      k.sign(0, 2.75, 0.166, 0.2, 0.24, '5', '#efefea', '#1c1d1f', 0, { border: false, font: 'Arial', weight: 700, height: 0.9 })
    })
  },
} satisfies Place
