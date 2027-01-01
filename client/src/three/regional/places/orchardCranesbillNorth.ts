import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { cornerWindow, pairedHouse } from '../orchardCranesbillBays'
import { light } from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { corners, garden, homes, lights, yaw } from './plans/orchardCranesbillNorth'

function end(k: Kit, site: Feature) {
  const id = site.id === 'w641607144' ? 'w641607144' : 'w721089011'
  const west = id === 'w641607144',
    side = west ? 'right' : 'left'
  const h = homes[id]
  pairedHouse(k, site, h, {
    colour: west ? 'enamel:#eee9df' : 'enamel:#40544e',
    end: side,
    array: 'rear',
    wood: west,
    shutter: 'slats',
  })
  walls(
    k,
    site,
    5.617,
    (_, _base, i) => {
      if (i === (west ? 1 : 3)) light(k, west ? -0.353 : 0.353, 4.158, 0.742, 0.853, 1)
    },
    h.shell
  )
  cornerWindow(k, site, corners[id], side)
}
function centre(k: Kit, site: Feature) {
  pairedHouse(k, site, homes[site.id], {
    colour: 'enamel:#224f43',
    high: true,
    end: site.id === 'w721089013' ? 'left' : 'right',
    shutter: 'slats',
  })
}
function low(k: Kit, site: Feature) {
  pairedHouse(k, site, homes[site.id], { colour: 'enamel:#e9e6de', shutter: 'slats' })
}
export default {
  homes: {
    w721089011: end,
    w721089012: low,
    w721089013: centre,
    w721089014: centre,
    w721089015: low,
    w641607144: end,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    for (const [x, z] of lights) lampColumn(k, x, z, yaw, 5.389, 'metal:#797970')
  },
} satisfies Place
