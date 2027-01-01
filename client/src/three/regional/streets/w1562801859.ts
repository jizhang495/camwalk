import type { StreetStudy } from '../streetStudies'

// West end of Topper Street. The red pavement wraps the blue corner flats.
// Estimate the width from the mapped w206413823 and the first building line.
// https://www.rightmove.co.uk/house-prices/details/17b8db74-28f4-4a29-8e2b-df5d5429e175
// https://www.rightmove.co.uk/house-prices/details/62daacfa-83fb-4a53-8757-66d8e28f6679
// https://www.rightmove.co.uk/house-prices/details/910bf229-38b1-4d86-8092-c27432de931d
export default {
  footway: 2.51,
  walks: [
    [0, 1, 'asphalt:#ae8071'],
    [1, 1, 'asphalt:#ae8071'],
    [2, 1, 'asphalt:#ac7c6e'],
    [3, 1, 'asphalt:#ac7c6e'],
    [4, 1, 'asphalt:#ae7c6d'],
    [5, 1, 'asphalt:#ae7c6d'],
  ],
} satisfies StreetStudy
