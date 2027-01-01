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
    [1, 1, 'asphalt:#a6a399'],
    [2, -1, 'asphalt:#a5a19d'],
    [2, 1, 'asphalt:#a6a399'],
  ],
  verges: [
    [1, 1, 16.58, 25.38],
    [2, 1, 0.32, 13.62],
  ],
} satisfies StreetStudy
