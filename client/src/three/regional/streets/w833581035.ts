import type { StreetStudy } from '../streetStudies'

// Mowbray Road, south from the Glebe Road junction to the Dutch roundabout.
// Broad grass strips broken by drives, tarmac behind them and narrow on-road
// cycle lanes. Lamp and pole positions are estimated from the views.
// https://www.geograph.org.uk/photo/7714532 (23 February 2024)
// https://www.geograph.org.uk/photo/7723221 (5 March 2024)
// https://www.geograph.org.uk/photo/7642106 (2 November 2023)
// https://www.geograph.org.uk/photo/8077624 (20 June 2025)
// Stations run north. Leave the Holbrook Road and Hulatt Road mouths,
// Mulgrave Court drive and both bus stops clear. Keep the raised kerb drops.
export default {
  surface: 'asphalt:#989796',
  footway: 5.28,
  tarmac: true,
  verges: [
    [0, -1, 6.7, 12.6],
    [0, -1, 17.5, 25.9],
    [0, -1, 29.9, 44.72],
    [1, -1, 9.2, 17.4],
    [1, -1, 20.68, 31.05],
    [1, -1, 35.92, 56.65],
    [1, -1, 74.7, 86.5],
    [1, -1, 89.96, 96.4],
    [1, -1, 100.12, 112.7],
    [2, -1, 7.05, 18.4],
    [2, -1, 21.5, 31.56],
    [2, -1, 36.87, 48.55],
    [2, -1, 54.7, 65.55],
    [2, -1, 71.4, 82.63],
    [2, -1, 88.31, 100.43],
    [2, -1, 104.77, 115.53],
    [2, -1, 122.53, 134.93],
    [3, -1, 7.65, 26.32],
    [4, -1, 2.67, 13.3],
  ],
  posts: [
    [0, -1, 32.2, 'lamp', 0.34, 7.68],
    [0, 1, 42.7, 'pole', 0.39, 8.21],
    [1, 1, 24.55, 'lamp', 0.34, 7.74],
    [1, -1, 48.83, 'pole', 0.39, 8.55],
    [1, -1, 108.1, 'lamp', 0.34, 7.87],
    [1, 1, 79.81, 'lamp', 0.34, 7.71],
    [2, 1, 29.3, 'pole', 0.39, 8.32],
    [2, -1, 40.11, 'lamp', 0.34, 7.92],
    [2, 1, 72.7, 'lamp', 0.34, 7.44],
    [2, -1, 105.8, 'pole', 0.39, 8.42],
    [2, -1, 132.2, 'lamp', 0.34, 7.65],
    [3, 1, 14.4, 'lamp', 0.34, 7.82],
  ],
} satisfies StreetStudy
