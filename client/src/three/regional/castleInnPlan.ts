import type { Feature, Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt } from './solidSpans'

// The Castle Inn, 38 Castle Street. OpenStreetMap has it as way 127761115, but the regional
// import leaves it out, so its outline stands here until the import contains it. The place
// castleStreet draws it and closes it to walkers.
export const inn: Feature = {
  id: 'w127761115',
  tags: { name: 'The Castle Inn' },
  points: [
    [-266, -876],
    [-258.1, -882.3],
    [-263.7, -889.5],
    [-265.6, -888.2],
    [-270.7, -896.4],
    [-276.9, -892.9],
  ],
}
/** Street front from its left end beside the gate to the flats at 34a. */
export const innFront: [Vec2, Vec2] = [inn.points[5], inn.points[0]]
/** Metres along the front, then out to the street. */
export const innAt = frameAt(innFront[0], yawOf(...innFront))
/** Party line of the tall house and the cottage, and the depth of each. */
export const innPlan = { mid: 10.05, deep: 7, back: 9.65, end: 20.11 }
