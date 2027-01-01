import type { StreetStudy } from '../streetStudies'
import { green } from '../galfridRoad'

// Surveyed 20.56 m front with a single eight-metre ridge. The other
// red pair across Rayson Way establishes the proportions and handed
// lights. Front doors and the dividing fence are estimates.
// https://www.rightmove.co.uk/house-prices/details/8b1e0fa9-8682-491b-9a90-3d70dd1adfb1
// https://www.rightmove.co.uk/house-prices/details/433b8840-bfd3-4888-82b3-6f88d50c0900
export default {
  surface: 'asphalt:#8a8681',
  tarmac: true,
  homes: [
    {
      ...green,
      depth: 8.77,
      ridge: 8.06,
      garden: 'picket',
      pickets: '#88755b',
      homes: [['w169584673', 'LR', { each: { 0: { paint: '#506376' } } }]],
    },
  ],
} satisfies StreetStudy
