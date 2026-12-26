import type { StreetStudy } from '../streetStudies'

// Hamilton Road from Pretoria Road to the east. Tarmac footways, seen in
// https://www.geograph.org.uk/photo/8438862 and
// https://www.geograph.org.uk/photo/8438865, both of 19 October 2026.
// The places of the lamps are estimates. Walls, trees and cars stand in
// places/hamiltonRoad.ts.
export default {
  tarmac: true,
  posts: [
    [0, -1, 24, 'lamp'],
    [0, -1, 62, 'lamp'],
    [0, -1, 97, 'lamp'],
  ],
} satisfies StreetStudy
