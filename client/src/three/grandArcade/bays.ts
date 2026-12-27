import { bridgeStart, hallEnd, hallHalf, hallStart } from '../arcadePlan'

// Piers on the ground-floor corridor, measured from w375384960 and the
// adjoining shop polygons w1539109670–83. Subdivide the combined UNIQLO
// frontage into its two displays and centre entrance (September 2026).
export const leftBays = [
  hallStart,
  14.7,
  19.7,
  25.05,
  30.63,
  35.94,
  40.55,
  45.92,
  51.07,
  56,
  bridgeStart,
  hallEnd,
]
export const rightBays = [hallStart, 15.86, 20.31, 24.77, 31.7, 38.72, 45.87, 53.62, bridgeStart, hallEnd]
export const hallGlass = hallHalf + 0.12
export const firstPanel = 8 // Two solid bays against John Lewis, then the bridge.
