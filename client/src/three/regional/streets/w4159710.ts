import type { StreetStudy } from '../streetStudies'

// The turn to the hall. A narrow tarmac walk follows the western
// bungalows. On the other side the grass comes down to the kerb.
// https://housingcare.org/downloads/facilities/photos/7790.jpg
export default {
  surface: 'asphalt:#827972',
  walks: [
    [3, -1, 'asphalt:#968b81'],
    [3, 1, 'grass:#839052'],
  ],
} satisfies StreetStudy
