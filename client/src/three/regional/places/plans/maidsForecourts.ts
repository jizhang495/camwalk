import type { Vec2 } from '../../../../geo'
import { mansion, sixtyEight, sixtySix, zebra } from '../../causewayPlan'
import { on } from '../../napierPlan'
import type { PlacePlan } from '../../places'
import { guards, parallel, parked, plot, type Yard } from '../../yardPlan'

// The ground between the footways of Maids' Causeway and the fronts of No 66, No 68, the former
// Zebra and No 73, with the forecourt of No 73.
//
// Seen: https://www.geograph.org.uk/photo/5704508 (11 November 2017) and
// https://www.geograph.org.uk/photo/5630869 (30 June 2017): a brick wall along the pavement, two piers
// with lanterns beside the drive to the porch, cars behind the wall, two limes and a horse chestnut.
// The Kite Conservation Area Appraisal (draft of 26 November 2013) names the wide pavements.
// Estimates: the length of the wall, its height, the hedges at both sides and the place of each tree and car.
export const road: Vec2[] = [[915.4, -440.3], [977.4, -452.6], [992, -454.2]] // prettier-ignore
const path: Vec2[] = [[966.7, -444.1], [931.8, -437.2]] // prettier-ignore
const wall = 'stock:#a8936a'
/** Piers with lanterns at both sides of the drive. */
export const piers: Vec2[] = [[981.6, -458.45], [986.2, -458.95]] // prettier-ignore
const front = parallel(road, 50.5, 67.2, -4.75)
const at = (u: number, v: number) => on(mansion, u, v)

export const yard: Yard = {
  paving: [
    { ring: [...parallel(road, 22.5, 49.5, 4.3), ...parallel(path, 1.2, 28.6, 0)], finish: 'pavement:#cbc5b9' },
    { ring: [...parallel(path, 7, 28.6, 0).reverse(), on(sixtySix, 7.6, 0.3), on(sixtySix, 0, 0.3), on(sixtyEight, 6.6, 0.3), on(sixtyEight, 0, 0.3)], finish: 'pavement:#cbc5b9' }, // prettier-ignore
    { ring: [...parallel(road, 53.5, 73.3, 4.3), on(zebra, -0.9, 0.3), on(zebra, 14.8, 0.3), on(zebra, 17.7, 0.6)], finish: 'pavement:#cbc5b9' }, // prettier-ignore
    { ring: [...parallel(road, 50, 76, -4.3), [989.5, -471.5], at(18.4, 0.3), at(0, 0.3), [965.6, -470.6]], finish: 'asphalt:#a9a59c' }, // prettier-ignore
  ],
  edges: [
    { kind: 'wall', line: [...front, piers[0]], height: 1.2, tint: wall, coping: 'stock:#8f7e5b' },
    { kind: 'wall', line: [piers[1], [991.9, -459.6], [990.4, -465]], height: 1.2, tint: wall, coping: 'stock:#8f7e5b' }, // prettier-ignore
    { kind: 'leaves', line: [[990.1, -466.2], [988.9, -471]], height: 2, tint: '#4f6b39' }, // prettier-ignore
    { kind: 'leaves', line: [[965.5, -457.4], [965.3, -469.5]], height: 1.8, tint: '#587542' }, // prettier-ignore
  ],
  cars: [
    parked(at(0.6, -5.4), at(0.6, 0), 3),
    parked(at(3.4, -5.6), at(3.4, 0), 0, 0.96),
    parked(at(6.2, -5.4), at(6.2, 0), 5, 0.94),
  ],
  bins: [[...at(17.2, -0.6), 0.3, '#2c4d86'], [...at(16.4, -0.6), 0.3, '#33363a']] as Yard['bins'], // prettier-ignore
}
const { walls, solids } = guards(yard)

export default {
  bounds: [935, -479, 993, -431],
  trees: [
    [971.6, -459.6, 11.5, 6, 'Tilia'],
    [977.9, -461.2, 11, 5.5, 'Tilia'],
    [988.4, -463.2, 13.5, 8, 'Aesculus'],
  ],
  walls,
  solids: [
    ...solids,
    ...piers.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(p, 0.1, 0.56, 0.56),
      2.4,
    ]),
  ],
} satisfies PlacePlan
