import type { StreetStudy } from '../streetStudies'

// Hemingford Road from Romsey Road to the recreation ground. Its homes are in
// w3959603.ts. Cars stand on both sides and a pole beside the hedge on
// https://www.geograph.org.uk/photo/7273462 (4 September 2022). The lamp near
// the last house is on a photograph of 2012. The single places are estimates.
export default {
  footway: 1.4,
  tarmac: true,
  posts: [
    [0, 1, 2.2, 'lamp'],
    [0, -1, 27, 'pole'],
    [0, -1, 50.9, 'lamp'],
    [0, 1, 35, 'pole'],
    [0, 1, 75.2, 'pole'],
  ],
  parking: [
    [0, 15.4, 1.9, 0],
    [0, 21.4, 1.9, 1],
    [0, 28.2, 1.9, 4],
    [0, 40.6, 1.9, 2],
    [0, 46.8, 1.9, 6],
    [0, 53, 1.9, 0],
    [0, 64.4, 1.9, 5],
    [0, 70.4, 1.9, 3],
    [0, 77.6, 1.9, 1],
    [0, 19, -1.9, 3],
    [0, 33.4, -1.9, 0],
    [0, 39.6, -1.9, 5],
    [0, 54.2, -1.9, 1],
    [0, 60.4, -1.9, 2],
    [0, 67.6, -1.9, 6],
  ],
} satisfies StreetStudy
