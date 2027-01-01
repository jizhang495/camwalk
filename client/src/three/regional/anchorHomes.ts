import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import type { AnchorHouse } from './anchorPlots'
import { coat } from './homeFinish'
import { maythorpeFront } from './maythorpeHouses'
import { light, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const buff = coat('gault:#d3b682:#e2cfae:0.488')
const sand = coat('gault:#ccb084:#dfcba6:0.473')
const top = 8.791

// Photo 20 resolves four window columns per pair, two shorter
// openings in each flank and black pipes at the outside corners.
// https://www.onthemarket.com/details/15996437/#/photos/20
export function anchorHome(k: Kit, { n, right, ring }: AnchorHouse) {
  const [a, b, c, d] = ring
  const brick = [1, 2, 3, 4, 9, 11].includes(n) ? buff : sand
  flatRoof(k, ring, top - 0.048, 'metal:#77726a')
  // The unseen street side follows the photographed corner pair
  // at 14–16 Maythorpe Road nearby.
  edge(k, a, b, (w) => maythorpeFront(k, w, brick, n, 'high', right, top))
  edge(k, c, d, (w) => {
    const centre = right ? w * 0.343 : w * 0.657
    const doors = opening(centre, 2.011, 0.124, 2.168, 'recess')
    const holes = [doors, opening(w - centre + (right ? 0.424 : -0.424), 0.737, 0.934, 2.168)]
    for (const j of [0, 1]) {
      const lower = 3.643 + j * 2.684
      for (const u of [0.329, 0.679]) {
        holes.push(opening(w * u, 0.843, lower, lower + 1.366))
      }
    }
    wall(k, w, top, brick, holes, n)
    light(k, doors, n + 3, true)
  })
  const flank = (w: number) => {
    const x = w * (right ? 0.572 : 0.428)
    const holes = [0, 1].map((j) => opening(x, 0.548, 3.843 + 2.681 * j, 4.911 + 2.681 * j))
    wall(k, w, top, brick, holes, n + 4)
    // The front downpipe is part of the entrance model.
    pipe(k, right ? 0.171 : w - 0.171, top)
  }
  if (right) edge(k, d, a, flank)
  else edge(k, b, c, flank)
}
