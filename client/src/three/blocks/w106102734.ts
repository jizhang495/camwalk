import { foundationLevel } from '../foundations'
import { onFront, opening, wall, type Bands } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { datum, paintBlock, white } from '../regional/robertsFlats'
import { amblecote } from '../regional/robertsFlatsPlan'
import type { BuildingDetail } from './types'

// Amblecote, six pairs of council flats with their windows to East Road and the deck to the green.
// The deck runs on to the corner stair of Fazeley House. See ../regional/robertsFlats for both blocks.
// The windows on East Road are in https://www.geograph.org.uk/photo/3998241 and
// https://www.geograph.org.uk/photo/6671284, mostly behind trees. The bays of the deck are in
// https://www.geograph.org.uk/photo/1624126. The low store at the south end is known only from
// the 1 m survey, so its door is an estimate.
const brick: Bands = [[99, coat('gault:#a98f5b')]]

const model: BuildingDetail = {
  id: 'w106102734',
  partOf: 'w3987107',
  name: 'Amblecote',
  view: [1158.2, -148.6, 1174, -142, 4.6],
  mass(k, site) {
    const lift = datum - foundationLevel(site)
    onFront(k, site, 5, (s) => {
      const ground = (x: number, z: number) => s.grade(x, z) - lift
      k.at(0, lift, 0, 0, () => {
        paintBlock(k, s, {
          ...amblecote,
          ground: (x, side) => ground(x, side === 'windows' ? 0.4 : -8.8),
          open: true,
        })
        const [l, r, top] = [28.35, 31.5, 2.6]
        const low = Math.max(0, ground(30, -8.7)) + 0.03,
          door = opening(1.2, 0.95, low, low + 2.02, 0.12)
        wall(k, s, [l, -0.04], [r, -0.04], { tops: top, bands: brick, base: -1.25 })
        wall(k, s, [r, -0.04], [r, -8.2], { tops: top, bands: brick, base: -1.25 })
        wall(k, s, [l, -8.2], [l, -6.7], { tops: top, bands: brick, base: -1.25 })
        wall(k, s, [r, -8.2], [l, -8.2], { tops: top, bands: brick, ops: [door], base: -1.25 }, () => {
          sheet(k, door.x - 0.475, door.x + 0.475, door.low, door.top, -0.1, '#3e5273')
          k.box(door.x + 0.34, door.low + 1, -0.07, 0.04, 0.14, 0.05, 'metal:#b9b5a8')
        })
        k.box((l + r) / 2 + 0.05, top + 0.02, -4.12, r - l + 0.2, 0.1, 8.4, white)
        k.box((l + r) / 2 + 0.05, top + 0.08, -4.12, r - l + 0.14, 0.05, 8.34, '#6f7072')
      })
    })
    return true
  },
}
export default model
