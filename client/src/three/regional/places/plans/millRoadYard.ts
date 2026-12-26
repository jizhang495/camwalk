import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// The yard behind 233 to 247 Mill Road with its workshops. The Environment Agency 1 m height
// survey of 11 December 2019 shows it flat and open from the road to both of them. The
// photograph of 233 and 235 at https://capturingcambridge.org/mill-road-area/mill-road/233-mill-road/
// (31 August 2021) shows the tarmac of its mouth. What stands about in it is an estimate.
export const yard: Yard = {
  paving: [
    {
      ring: [
        [2142.6, 757],
        [2144.6, 748.4],
        [2142.2, 745.6],
        [2141.6, 736.9],
        [2135.6, 735.4],
        [2135.6, 731.6],
        [2138.2, 723.6],
        [2152, 728.8],
        [2151.4, 732.6],
        [2161.4, 736.2],
        [2158, 740],
        [2154.4, 743],
        [2152.2, 745.4],
        [2160.6, 745.6],
        [2165.2, 747.4],
        [2166.4, 752.6],
        [2163.2, 753],
        [2163, 757.6],
      ],
      finish: 'asphalt:#a19e99',
    },
  ],
  cars: [
    parked([2155.6, 750], [2155.4, 744], 4, 0.94),
    parked([2158.6, 750.1], [2158.4, 744], 2, 0.96),
    parked([2139.2, 731.6], [2140.9, 727], 0, 1),
  ],
  bins: [
    [2142.95, 743.6, 1.5, '#33373a'],
    [2142.9, 742.8, 1.5, '#2d5f9a'],
    [2142.9, 742, 1.5, '#3f6b45'],
    [2162.9, 748.6, 0.1, '#33373a'],
  ],
  edges: [
    // Between the workshops and the gardens behind Hemingford Road.
    {
      kind: 'board',
      line: [
        [2134.4, 720.4],
        [2137.4, 722.6],
      ] as Vec2[],
      height: 1.8,
      tint: '#7d6c56',
    },
  ],
}
/** Middle of the poster on the east gable of 235, which the same photograph shows. */
export const poster = { at: [2143.02, 751.62] as Vec2, yaw: 1.241, high: 4.05 }
const guard = guards(yard)

export default {
  bounds: [2134, 720, 2167, 758],
  walls: guard.walls,
  solids: guard.solids,
} satisfies PlacePlan
