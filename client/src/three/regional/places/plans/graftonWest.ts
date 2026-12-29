import { bushes, type Fittings, fittingSolids, leafEnds, row, shrubSolids } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// The square before the Grafton Centre at Fitzroy Street and Burleigh Street, and the lanes behind it
// between Fitzroy Lane, James Street and Christchurch Street.
//
// Seen, on https://www.geograph.org.uk/photo/ : 7009284 round field of setts in the square; 5941849 (12 October 2018)
// steel litter bins and benches; 5941953 (12 October 2018) the lane with ivy on its walls and the words CAR PARK.
// 8392589 (21 August 2026), dish lamp on City Road and clear paving to the shop corner.
// The fan paving meets the brick aisle in burleighStreet.ts. Estimate the lamp position from
// the shop return and put the square's loose bin by the bench, clear of the five approaches.
// The lane outlines, cars and single plants are estimates.
const slabs = 'flags:#d6d2c8',
  tarmac = 'asphalt:#b1aba1'

export const yard: Yard = {
  paving: [
    { ring: [[957, -316], [959, -312.4], [973.4, -312.8], [973.7, -304.2], [976.8, -304.2], [977.4, -291], [980, -289], [982.6, -289], [998.8, -275.2], [1020, -276.4], [1021.4, -278.2], [1023.4, -275.4], [1023.2, -273], [999, -272.4], [992.9, -271], [960.1, -302.2], [957.6, -303.5]], finish: slabs }, // prettier-ignore
    { ring: [[949.2, -355.4], [956.3, -355.4], [956.7, -346.2], [960.2, -349.5], [964.4, -354.6], [1014, -358.5], [1022.9, -350.9], [1024.5, -331.4], [1043.1, -332.4], [1042.6, -341], [1050, -341.5], [1049.4, -347.4], [1044.8, -350], [1037, -350.8], [1033.4, -356.6], [1029.6, -364], [1028.9, -369.4], [1004.2, -367.2], [994.9, -371.7], [985.4, -370.7], [984.9, -375.6], [972.8, -377.4], [972.4, -391], [959.2, -391.6], [957, -376.4], [956.7, -367.8], [948.6, -367.4]], finish: tarmac }, // prettier-ignore
    // The lane towards Maids' Causeway and the yards on both sides
    { ring: [[959.2, -391.6], [972.4, -391], [972.6, -414], [971.6, -433.6], [969.6, -446.6], [963.4, -445.4], [963.2, -428], [961, -416.4], [958.6, -405.4]], finish: tarmac }, // prettier-ignore
    { ring: [[972.4, -391], [983.4, -391.6], [982.8, -399.3], [984.2, -399.6], [981.4, -410.8], [980.6, -415.8], [978.8, -429.7], [972.8, -435.6], [972.6, -414]], finish: 'aggregate:#b3a48c' }, // prettier-ignore
  ],
  edges: [
    {
      kind: 'leaves',
      line: [
        [960.2, -380.2],
        [960, -372.8],
      ],
      height: 1.5,
      depth: 1.3,
      tint: '#5b7640',
    },
    {
      kind: 'leaves',
      line: [
        [950.8, -359.6],
        [954, -359.2],
      ],
      height: 1.2,
      depth: 1.1,
      tint: '#6c8544',
    },
    // Walls of the lane, with ivy over them
    { kind: 'wall', line: [[962.2, -416.6], [963.6, -428.6], [963.5, -440.4]], height: 2.2, tint: 'gault:#a08c67', coping: 'gault:#80714f' }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [962, -418],
        [963.2, -429],
      ],
      height: 2.5,
      depth: 0.6,
      tint: '#4a6a38',
    },
    { kind: 'wall', line: [[971.4, -434.6], [972.4, -415.6], [972.2, -404]], height: 2, tint: 'gault:#ab966f', coping: 'gault:#85765a' }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [972.6, -429],
        [973, -417],
      ],
      height: 2.3,
      depth: 0.7,
      tint: '#557540',
    },
  ],
  shrubs: bushes([974.4, -374.6], [983.4, -373], 5, 0.7),
  cars: [
    parked([990.4, -365.7], [996, -365.9], 3, 0.98),
    parked([1008.4, -365.8], [1014, -366.2], 1, 1.05),
    parked([976.4, -396.6], [981, -397.2], 2, 1),
    parked([976.2, -399.4], [981, -400], 5, 1.04),
    parked([976, -405.2], [981, -405.8], 0, 0.97),
    parked([1036.4, -337.2], [1042, -337.6], 4, 1.08),
  ],
}
export const fittings: Fittings = {
  lamps: [[979.6, -294.6, 5.4], [988.6, -286, 5.4], [964.2, -310, 5.4], [971.4, -350.6 - 4.6, 4.4], [1026.8, -339.2, 4.4], [964.6, -399.4, 4.4], [956.3, -290.9, 5]], // prettier-ignore
  posts: [...row([1030.4, -340.8], [1041.4, -342], 6)],
  litter: [[975.4, -297.4, 0.8], [967.15, -310.15, 0], [994.25, -275.85, 0.75]], // prettier-ignore
  benches: [[972, -299.4, 0.75], [968.6, -309.8, 0], [990.6, -283.8, 0.75]], // prettier-ignore
  skips: [
    [1026.4, -334.6, 1.6, '#3d5a45'],
    [1026.2, -336.4, 1.6, '#4b5054'],
    [985.8, -368.6 - 0.9, 0.1, '#6a3b35'],
  ],
}
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [948, -448, 1051, -270],
  walls,
  solids: [
    ...solids,
    ...fittingSolids(fittings),
    // Open stair at the corner of the flats
    ['stair', [[1042.9, -337.6], [1042, -337.6], [1042, -339.6], [1042.8, -339.6]], 2.4], // prettier-ignore
  ],
} satisfies PlacePlan
