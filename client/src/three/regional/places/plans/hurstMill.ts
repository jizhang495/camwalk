import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, type Yard } from '../../yardPlan'

// Measured along the bay wall of No. 36. The forecourt and its garage
// have separate entrances, either side of the short low garden wall.
// https://hpehistory.uk/the-mill/
export const yaw = Math.atan2(-5.8, 5.2)
export const at = frameAt([743.573, -1812.231], yaw)
export const piers = [at(3.148, 5.89), at(6.55, 6.02), at(10.43, 6.18), at(13.33, 6.29), at(15.07, 6.667)]
export const screen = [at(6.736, 4.415), at(11.84, 4.614)]
const turn = [at(12.452, 1.125), at(16.985, 0.96)]
export const yard: Yard = {
  paving: [
    {
      ring: [at(-1.604, 0.028), at(-1.604, 7.06), at(1.604, 7.21), at(1.604, 0.028)],
      finish: 'aggregate:#b89c7c',
    },
    { ring: [at(11.651, -4.181), ...turn, at(16.485, -4.181)], finish: 'aggregate:#b89c7c' },
    { ring: [turn[0], at(15.735, 8.144), at(19.036, 9.128), turn[1]], finish: 'aggregate:#b89c7c' },
  ],
  edges: [
    { kind: 'wall', line: piers, height: 0.666, depth: 0.292, tint: 'brick:#915742', coping: 'brick:#73452f' },
    { kind: 'board', line: screen, height: 1.102, tint: '#795e49' },
  ],
  shrubs: [
    [...at(3.898, 4.686), 1.687, '#647736'],
    [...at(4.847, 4.765), 1.668, '#778243'],
    [...at(5.91, 4.943), 1.439, '#5b7135'],
    [...at(6.65, 5.136), 1.098, '#74854a'],
    [...at(7.921, 5.179), 1.236, '#515e33'],
    [...at(10.218, 5.257), 1.426, '#7c8641'],
    [...at(11.996, 5.318), 1.318, '#6c7934'],
    [...at(13.295, 5.362), 0.975, '#688043'],
  ],
  cars: [parked(at(-0.101, 3.953), at(-0.081, 1.9), 4, 0.867)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [736, -1814, 764, -1791],
  // Cambridge City Council 2571, 2026, sheets 29 and 66. No. 36's own
  // tree record is provisional. Positions by the kerb, crown sizes and
  // heights are estimates for Nos. 32 and 34 on the council schedule.
  // https://www.cambridge.gov.uk/media/pzxaave0/tree-work-schedule-2571-west-chesterton-cambridge-city-council.pdf#page=33
  trees: [
    [744.52, -1798.22, 8.517, 4.886, 'Koelreuteria'],
    [749.77, -1788.8, 5.618, 3.998, 'Prunus'],
  ],
  walls,
  solids: [...solids, ...bushes(yard)],
} satisfies PlacePlan
