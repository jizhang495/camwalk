import type { StreetLife } from '../districtRoster'

// Mill Road from Parker’s Piece to Tenison Road, the busiest street outside the centre. People
// shop, meet, and wait for the bus at the shelters by Donkey’s Common. Numbers and pace are
// estimates.
export default {
  walks: [
    [6, -3.46, 54.5, 63.5, 1.28, 0.95, 1, 'browseLeft'],
    [10, -3.96, 48.3, 1, 1.78, 1.14, 2],
    // Turn short of the Ditchburn Place zebra beacons on segments 13 and 12.
    [13, 3.96, 41.3, 2.8, 1.68, 1, 2],
    [14, 3.96, 98.8, 59.4, 1.13, 0.99, 2],
    [6, 3.86, 64.7, 13.5, 1.32, 1.19, 2],
    [3, -3.96, 22.8, 1, 0.19, 1.21, 2],
    [8, 3.86, 43.4, 5.4, 0.09, 1.14, 1],
    [0, 4.26, 1, 36.8, 0.89, 1.25, 1],
    // Pass the kerbside lamp at No. 64 on the shop side.
    [9, 4.08, 16.8, 46.6, 1.61, 1.36, 1],
    [14, -4.06, 9.7, 29.5, 0.18, 1.36, 1],
    [12, -3.56, 27.5, 1, 1.77, 1.25, 1],
    [5, 4.06, 1, 16.3, 0.48, 1.36, 1],
    [7, 3.56, 26.6, 10.5, 1.54, 1.08, 1],
    [1, -3.96, 1, 18.5, 1.54, 1.31, 1],
    [10, 3.96, 48.2, 1, 1.63, 1.39, 1],
    [0, -4.26, 1, 36.8, 0.28, 1.28, 1],
  ],
  stops: [
    [9, -4.46, 21, 'chat', 24],
    [9, -4.36, 22.37, 'chat', 199],
    [0, 3.36, 29, 'wait', -32],
    [0, -3.36, 31, 'wait', 121],
    [12, 4.46, 9.5, 'shop', 100],
  ],
} satisfies StreetLife
