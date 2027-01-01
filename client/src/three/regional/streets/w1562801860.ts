import type { StreetStudy } from '../streetStudies'

// Topper Street outside 16–26. The red walk runs from the kerb to the garden rails. The
// mapped path w206413823 and the kerb imply about 3 m including the space for trees. The
// three cars are illustrative, clear of the drive to Chambers. The first photo dates from
// 18 May 2017.
// https://www.rightmove.co.uk/house-prices/details/f9f6e606-ac42-4ff1-a0de-90b7e3691a93
// https://www.rightmove.co.uk/house-prices/details/910bf229-38b1-4d86-8092-c27432de931d
// https://www.rightmove.co.uk/house-prices/details/52a0fc91-db3e-4e61-bfdc-6f5f608a30f2
export default {
  footway: 2.98,
  walks: [
    [0, 1, 'asphalt:#ac796d'],
    [1, 1, 'asphalt:#ac796d'],
    [2, 1, 'asphalt:#ac796d'],
    [3, 1, 'asphalt:#ac796d'],
  ],
  parking: [
    [0, 8.784, 1.922, 4],
    [0, 14.446, 1.919, 6, true],
    [0, 25.19, 1.916, 3],
  ],
} satisfies StreetStudy
