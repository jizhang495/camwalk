import { region } from '../../../geo/region'
import { terrain } from '../../kit'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'

// The lane off Girton Road stops square to its axis (OSM, 16 Dec 2026).
// Fan the last few metres out to the north edge of the drive at w204826648.
// The turn and gravel are inferred from the adjoining geometry and finish.
// Local example only, checked 26 Dec 2026, not an address match.
// https://www.rightmove.co.uk/properties/88175529
export default {
  paint(k) {
    const way = region.roads.find((f) => f.id === 'w238312626')!
    const { point, half } = roadSection(way, way.points.length - 2)
    const west = point(1, half, -0.021)
    const east = point(1, -half, -0.021)

    const house = homePlans.get('w204826648')![0]
    const drive = house.garden!.paving[0]
    const [x, z] = toWorld(house.frame, drive[0])
    // Stop a metre short of the wall, leaving the strip under the windows green.
    const [u, v] = toWorld(house.frame, [drive[0][0], -1])
    terrain(k, () => {
      k.tri(west, [x, -0.014, z], [u, -0.014, v], 'aggregate:#cdb892')
      k.tri(west, [u, -0.014, v], east, 'aggregate:#cdb892')
    })
  },
} satisfies Place
