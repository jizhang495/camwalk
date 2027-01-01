import type { StreetStudy } from '../streetStudies'

// Topper Street by the blue corner and coach house. Estimate the width of the reddish
// pavement from the trees and the parallel mapped w206413823. Two cars on the straight
// section beyond the bend. Both photographs are undated.
// https://www.rightmove.co.uk/house-prices/details/503ffdc3-c9be-4e29-9871-ba4d6c44331b
// https://www.rightmove.co.uk/house-prices/details/02e56fc9-9cbd-4498-8111-84c43300efce
export default {
  footway: 3.28,
  walks: [
    [0, 1, 'asphalt:#a8786b'],
    [1, 1, 'asphalt:#a8786b'],
    [2, 1, 'asphalt:#a8786b'],
    [3, 1, 'asphalt:#a8786b'],
    [4, 1, 'asphalt:#a8786b'],
    [5, 1, 'asphalt:#a8786b'],
  ],
  parking: [
    [3, 8.728, 1.923, 2],
    [3, 14.417, 1.901, 4, true],
  ],
} satisfies StreetStudy
