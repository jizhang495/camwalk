import type { StreetStudy } from '../streetStudies'

// Broadway runs north. A continuous narrow tar path follows the white
// cottages and the bend on the west. The eastern edge opens onto pasture.
// John Sutton, 17 May 2026, https://www.geograph.org.uk/photo/8320036
// Keep the path on both sides at the village end beyond the bend.
export default {
  tarmac: true,
  walks: [
    [2, 1, 'grass:#92a35e'],
    [3, 1, 'grass:#8f9d55'],
    [4, 1, 'grass:#909e52'],
    [5, 1, 'grass:#8e9f59'],
    [6, 1, 'grass:#8e9f59'],
    [7, 1, 'grass:#8e9f59'],
  ],
} satisfies StreetStudy
