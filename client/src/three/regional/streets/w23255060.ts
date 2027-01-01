import type { StreetStudy } from '../streetStudies'

// Buff herringbone blocks on the outside walks of the one-way loop.
// No. 10 shows the tactile break beside the red door. The same bond
// turns the opposite corner at No. 23. Retain the mapped carriageway.
// https://www.rightmove.co.uk/house-prices/details/0af3dda5-f9f4-4b9c-ba2e-43d8b2b4f9d9
// https://www.rightmove.co.uk/house-prices/details/5cb0bbc9-cbef-4bca-9bf9-7ba1bd275456
export default {
  walks: [
    [0, -1, 'herringbone:#dfc5ac'],
    [6, -1, 'herringbone:#e0d2b7'],
  ],
} satisfies StreetStudy
