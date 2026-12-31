import type { StreetStudy } from '../streetStudies'

// Barton Road, east past the Red Bull. John Sutton, 10 August 2024,
// https://www.geograph.org.uk/photo/7846398. The two asphalt cycle paths
// w48549550 and w1383083466 run behind the grass on the north side.
// Illustrative occupancy on the south side. Keep the drive w209556881,
// the gap to the pub door and the turn into Hardwick Street clear.
export default {
  walks: [
    [3, -1, 'grass:#8d9e59'],
    [4, -1, 'asphalt:#928981'],
    [3, 1, 'asphalt:#a19d98'],
    [4, 1, 'asphalt:#a39f96'],
  ],
  parking: [
    [4, 10.3, 2.96, 0, true],
    [4, 21.5, 2.97, 3],
    [4, 28.3, 2.93, 6],
    [4, 33.55, 2.96, 1],
    [4, 38.55, 2.94, 4, true],
  ],
} satisfies StreetStudy
