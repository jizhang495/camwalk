import type { StreetStudy } from '../streetStudies'

// Broadway, Grantchester. The dark asphalt approach, verge light and
// 20 mph roundel are visible looking south to Wrights Row. The September
// view looks back at the same column from the Coton Road junction.
// John Sutton, 27 November 2021 https://www.geograph.org.uk/photo/7029488
// 27 September 2021 https://www.geograph.org.uk/photo/6975700
export default {
  walks: [
    [0, -1, 'asphalt:#898780'],
    [0, 1, 'asphalt:#88847c'],
    [1, -1, 'asphalt:#928d83'],
    [1, 1, 'asphalt:#88847c'],
  ],
  // The exact station is uncertain. Use the first raised stretch north of
  // the drive, clear of both dropped kerbs at the Coton Road junction.
  posts: [[1, 1, 6.25, 'limit', 0.42, 4.9]],
} satisfies StreetStudy
