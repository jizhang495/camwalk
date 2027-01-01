import type { StreetStudy } from '../streetStudies'

// Pale paving, a low grey kerb and railings on the linked frontages.
// The lamp between 3 and 5 is also visible in the wider photograph.
// https://www.rightmove.co.uk/house-prices/details/eda4a19c-1d4f-42b1-aa13-60187f339082
// https://www.rightmove.co.uk/house-prices/details/b6001ab0-8fe3-4067-bb20-89f722915cf5
export default {
  walks: [
    [2, -1, 'herringbone:#b5aca0'],
    [2, 1, 'herringbone:#b4aca3'],
  ],
  posts: [[2, 1, 19.231, 'lamp', 0.401, 6.112]],
} satisfies StreetStudy
