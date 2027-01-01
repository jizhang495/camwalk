import type { StreetStudy } from '../streetStudies'
import { slab, twoLights } from '../stanesfieldRoad'

// Three pairs around the turning head. Match the 1950s stock nearby.
// Redmayne Arnold & Harris identifies No 3, its drive and side gate.
// 26/04459/FUL proposes an additional dwelling, with no evidence here
// of construction. The six original homes retain private rear grounds.
// https://rah.co.uk/property/stanesfield-close-cambridge/
// https://www.zoopla.co.uk/for-sale/details/72871401/
export default {
  surface: 'asphalt:#918d87',
  tarmac: true,
  footway: 1.68,
  homes: [
    {
      ...slab,
      edge: 1,
      homes: [
        ['w168706433', 'L', { drive: 'front', garden: 'picket', paint: '#67443e' }],
        ['w430080175', 'R', { garden: 'hedge' }],
      ],
    },
    {
      ...slab,
      edge: 0,
      plot: 5.37,
      homes: [
        ['w168706442', 'L', { drive: 'front', screen: true, garden: 'open', paving: 'block' }],
        ['w430080374', 'R', { garden: 'hedge', paint: '#324446', drive: 'front' }],
      ],
    },
    {
      ...twoLights,
      edge: 3,
      homes: [
        ['w168706441', 'L', { garden: 'picket', drive: 'side', screen: true }],
        ['w430080458', 'R', { garden: 'wall', paint: '#813635', drive: 'front' }],
      ],
    },
  ],
} satisfies StreetStudy
