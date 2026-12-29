import type { PlacePlan } from './places'

// Christ's Pieces w147488008 behind Drummer Street bus station.
// N Chadwick, 3 October 2020, CC BY-SA 2.0, https://www.geograph.org.uk/photo/6922945
// Heights in metres from EA 1 m first-return peaks above terrain at the stems.
// Estimate diameters across the high returns. The western crowns overlap.
// The last two numbers describe the rendered trunk's lean per metre of rise.
// They attach the extra boughs in drummerCrowns, and depend on the seeded
// stem positions and diameters used by vegetation/growth.ts.
type Crown = [x: number, z: number, height: number, diameter: number, leanX: number, leanZ: number]
export const crowns: Crown[] = [
  [426.1, -181.4, 27.4, 16.6, 0.046, 0.081],
  [434.2, -181.5, 25.4, 15.5, 0.007, -0.099],
  [445.2, -183.5, 28.6, 16.2, 0.024, 0.037],
  // The peak at [454.46, -193.06] overhangs w64764896. Keep the stem on the grass.
  [454.1, -195.6, 29.3, 13.1, -0.028, -0.028],
  // At the exact mapped stem outerWood replaces r1345 with the measured crown.
  [463.4, -190, 28, 16.4, -0.069, -0.012],
  [476.6, -188.6, 24.1, 17.2, -0.075, -0.028],
]

export const drummerTrees: NonNullable<PlacePlan['trees']> = crowns.map(([x, z, h, d]) => [x, z, h, d])
