import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { lantern } from '../regional/mitreParts'
import { area, bay, black, fronts, sectionEnd, stoop, white, type Quad } from '../regional/portugalDoors'
import { eastGable, eaves, frame, goldHelix, render, section, shell } from '../regional/portugalHelix'
import { fronts as plan, frontFrame } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// The Golden Helix, 20 Portugal Place, home of Francis Crick from the 1950s, with the
// gilded single helix that he hung over the door. Grey-white render, a canted bay
// with dark blue-grey frames, and stone steps behind hooped railings.
// https://www.geograph.org.uk/photo/6224647 (30 July 2019), the helix and both fronts
// https://www.geograph.org.uk/photo/7373042 (28 December 2022), the bay, door and steps
// The council appraisal gives the helix to No. 20 in its table and to No. 19 in
// its text. It hangs over the shared steps, on the side of No. 20.
// https://www.greatercambridgeplanning.org/media/gcpjseeo/portugal-place.pdf
const model: BuildingDetail = {
  id: 'w172401331',
  name: 'The Golden Helix, 20 Portugal Place',
  aliases: ['Francis Crick’s house', 'The Golden Helix'],
  view: [109.4, -636.3, 106.4, -631.9, 3.4],
  wall: render,
  roof: 'slate:#8f959b',
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      lane = frontFrame(plan.helix)
    if (p.length !== 4 || !lane) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...lane(x, z)) - level : 0)
    const quad: Quad = [p[1], p[2], p[3], p[0]],
      s = plan.helix.stoops[0]
    along(k, p[1], p[2], (w) => {
      const first = 3.55
      fronts(
        k,
        base,
        first,
        [{ l: 0, r: w, tint: white }],
        [],
        [{ x: s.x, floor: s.floor, spring: 3.02, w: 0.92, paint: 'enamel:#3f4650' }]
      )
      fronts(
        k,
        first,
        eaves,
        [{ l: 0, r: w, tint: render }],
        [{ x: 2.85, sill: 6.95, w: 0.8, h: 1.4, lights: 1 }]
      )
      bay(
        k,
        plan.helix.bays[0],
        [base, eaves - 0.05],
        [
          { sill: 1.55, h: 1.65, cheek: 0.42, pane: 1.02, lights: 1 },
          { sill: 4.2, h: 1.7, cheek: 0.42, pane: 1.02, lights: 1 },
          { sill: 6.95, h: 1.5, cheek: 0.42, pane: 1.02, lights: 1 },
        ],
        { tint: render, frame }
      )
      stoop(k, s, ground(s.x, s.out - 0.1), white)
      lantern(k, 2.3, 2.75, 0.26, 0.8)
      goldHelix(k, 2.72, 3.95, 0.34)
      const [l, r, out] = plan.helix.areas[0]
      area(k, l, r, out, ground(1.1, out), true)
      downpipe(k, 0.06, ground(0), eaves - 0.1, black, 0.05)
    })
    shell(k, quad, base)
    sectionEnd(k, p[2], p[3], section, base, white, true)
    eastGable(k, p[0], p[1], base)
    return true
  },
}
export default model
