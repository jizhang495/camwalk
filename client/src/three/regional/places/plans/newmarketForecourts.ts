import type { Vec2 } from '../../../../geo'
import { buddhist, corner, offices, opticians, pair, terrace, villas } from '../../causewayPlan'
import { on } from '../../napierPlan'
import type { PlacePlan } from '../../places'
import { guards, parallel, parked, type Yard } from '../../yardPlan'

// The ground between the south footway of Newmarket Road and the fronts from James Street to
// Wellington Street: paving before the terraces, and the parking places before the Cambridge
// Buddhist Centre and the low row beside it.
//
// Seen: https://www.geograph.org.uk/photo/6442456 (27 October 2018) and
// https://www.geograph.org.uk/photo/5364958 (21 April 2017): red-brown paving blocks before the
// Buddhist Centre, cars nose to the house, and dark paving with cars before the row.
// Estimates: the paving before Nos 6 to 26 and before Generator, and the number and place of all cars.
const road: Vec2[] = [[992, -454.2], [1057, -459.3], [1093.7, -465.1], [1109.4, -467.6], [1121.9, -469.4], [1159, -476], [1199.7, -484.5]] // prettier-ignore
const back = (from: number, to: number) => parallel(road, from, to, 4.3)
const out = (points: Vec2[]) => points.reverse()

export const yard: Yard = {
  paving: [
    { ring: [...back(4.6, 58.6), ...out([on(corner, 17.6, 0.3), on(corner, 0, 0.3), on(pair, 0, 0.3), on(terrace, 0, 0.3)])], finish: 'pavement:#cbc5b9' }, // prettier-ignore
    { ring: [...back(124.6, 153.6), ...out([on(villas, 17.7, 0.3), on(villas, -0.1, 0.3), on(villas, -0.1, 2.7), on(villas, -12.2, 2.7)])], finish: 'pavement:#cbc5b9' }, // prettier-ignore
    { ring: [...back(153.6, 174.6), ...out([on(villas, -12.2, 2.7), on(opticians, 19.9, 0.3), on(opticians, 0, 0.3)])], finish: 'asphalt:#a39f97' }, // prettier-ignore
    { ring: [...back(174.6, 187.4), ...out([on(buddhist, 13.9, 0.3), on(buddhist, 0, 0.3), on(offices, 20.6, 0.4)])], finish: 'brick:#a8705a' }, // prettier-ignore
    { ring: [...back(187.4, 206.4), ...out([on(offices, 20.6, 0.4), on(offices, -0.2, 0.4)])], finish: 'flags:#b4b1aa' }, // prettier-ignore
  ],
  cars: [
    parked(on(buddhist, 1.5, -6.4), on(buddhist, 1.5, 0), 0, 0.98),
    parked(on(buddhist, 4.3, -6.7), on(buddhist, 4.3, 0), 3),
    parked(on(opticians, 5.3, -8.2), on(opticians, 5.3, 0), 2, 0.97),
    parked(on(opticians, 8.2, -8.4), on(opticians, 8.2, 0), 6),
    parked(on(opticians, 14.3, -8.2), on(opticians, 14.3, 0), 4, 0.95),
  ],
  shrubs: [
    [...on(opticians, 3.6, -0.75), 0.75, '#6b8549'],
    [...on(opticians, 9, -0.7), 0.7, '#7a8f52'],
  ],
}
const { walls, solids } = guards(yard)

export default { bounds: [994, -482, 1201, -444], walls, solids } satisfies PlacePlan
