import type { StreetStudy } from '../streetStudies'

// Both sides of Madingley Road by the Redwoods. The shallow grass
// verge breaks at the car park. Retain the separate cycleway w75894526.
// https://www.cambridge2000.com/cambridge2000/html/2020/PB0720254m.html
// https://www.cambridge2000.com/cambridge2000/html/2020/PA0720093.html
// https://www.geograph.org.uk/photo/703838
export default {
  surface: 'asphalt:#999796',
  walks: [
    [1, -1, 'asphalt:#a5a19d'],
    [1, 1, 'asphalt:#b99c8d'],
    [2, -1, 'asphalt:#a5a19d'],
    [2, 1, 'asphalt:#b99c8d'],
    [3, 1, 'asphalt:#b99c8d'],
  ],
  verges: [
    // Opposite Transport House, w164365667 lowers both kerbs. Stay
    // beyond the 4.6 m drop and 1.5 m ramp on each side of the bend.
    [1, 1, 16.58, 19.36],
    // East across Lansdowne Road, 10 December 2009, and the same
    // verge in front of The Redwoods on 1 March 2020.
    // https://www.geograph.org.uk/photo/1614407
    // https://www.geograph.org.uk/photo/6402252
    [2, 1, 6.34, 58.16],
    [3, 1, 6.51, 45.12],
  ],
} satisfies StreetStudy
