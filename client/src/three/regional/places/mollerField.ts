import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain } from '../../kit'
import type { Place } from '../placePainters'

// Churchill playing fields, Jim Barton, 6 July 2024.
// https://www.geograph.org.uk/photo/7819016 (CC BY-SA 2.0).
// The paler cut follows the fall from w148248189 onto w148248183.
// Its edges are estimates from the photograph and EA 1 m ground levels.
export default {
  *paint(k) {
    const [se, ne, nw, sw] = region.grass.find((f) => f.id === 'w148248183')!.points
    // Outward normal to the 100 m western touchline, towards the upper pitch.
    const west = ([x, z]: Vec2, d: number): Vec2 => [x - 0.908 * d, z - 0.419 * d]
    // The walk's 16 m grid softens the surveyed break of slope. Fit the cut
    // to that surface, narrowing it towards the north end of the field.
    const south = west(sw, 6),
      north = west(nw, 8)

    // Both cuts meet at one edge, 4 cm above the existing field grass.
    terrain(k, () => k.convexGround([se, ne, north, south], -0.006, 'grass:#93b643'))
    yield
    terrain(k, () => k.convexGround([south, north, west(nw, 14.8), west(sw, 14.8)], -0.006, 'grass:#a5b856'))
  },
} satisfies Place
