import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { lamp } from '../libraryGrounds'
import { patch, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import plan, { lantern } from './plans/lernerGrounds'

// N Chadwick, 12 January 2014. Wet empty bays, edged lawn, tree pits and lantern.
// https://commons.wikimedia.org/wiki/File:Clare_College_-_geograph.org.uk_-_3922423.jpg
// Follow w1215368865, about 5 m from its east edge to the kerb. The western
// edge of mapped lawn w1064357122 falls short of the surveyed plane.
const edge = (z: number, out = 0): Vec2 => [-592.4 + (z + 179.6) * 0.0133 - out, z + out * 0.0133]
const kerb: Vec2[] = [[-597.5, -185.8], edge(-185.8), edge(-146.4), [-597, -146.4]]

function* paint(k: Kit) {
  // Keep the crossing path w1064357121 and cycleway w3997889 open. Match
  // libraryApproach's asphalt at the south seam and stop at its kerb.
  pave(k, [[-601.1, -186.5], [-597.5, -186.5], kerb[0], kerb[3], [-600.6, -146.4]], -0.0135, 'asphalt:#a9a69f')
  pave(k, kerb, -0.0135, 'asphalt:#93938f')
  terrain(k, () => {
    // The darker parking strip has a joint by the aisle and a narrow channel
    // at the foot of the kerb. No fixed glare from the wet January road.
    strip(k, [kerb[0], kerb[3]], -0.055, 0.045, patch, patch, 'asphalt:#858380')
    strip(k, kerb, 0.06, 0.24, patch, patch, 'asphalt:#716f68')
    // Estimated 2.5 m pitch. The lines end short of the driving aisle.
    for (let i = 0; i <= 15; i++) {
      const z = -184.5 + i * 2.5
      stripe(k, [edge(z, 0.13), edge(z, 4.88)], 0, 0.085, 'marking:#d3cfc3')
    }
  })
  yield
  along(k, kerb, 0.915, (size) => k.box(0, -0.003, 0, size - 0.01, 0.15, 0.14, 'portland:#9d988b'))
  yield
  for (const [x, z] of [[-591.5, -179.6], ...plan.trees]) {
    pave(
      k,
      [
        [x - 0.74, z - 0.96],
        [x + 0.57, z - 1.02],
        [x + 0.8, z - 0.83],
        [x + 0.78, z + 0.9],
        [x - 0.6, z + 1.03],
        [x - 0.74, z + 0.84],
      ],
      -0.012,
      'matte:#392f27'
    )
    // A low collar buries the flared foot of the shared trunk in the mulch.
    terrain(k, () => k.cyl(x, 0.014, z, 0.35, 0.63, 0.09, 'matte:#302921', 9))
  }
  terrain(k, () => lamp(k, lantern))
}

export default { paint } satisfies Place
