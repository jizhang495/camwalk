import type { StreetStudy } from '../streetStudies'

// Coleridge Road between Fanshawe Road and Hobart Road, past the recreation ground. The homes
// are listed in w3301612.ts, w23911338.ts and w1113730550.ts, the railings, trees, shelter and
// signals in ../places/coleridgeRec.ts and ../places/coleridgeCrossroads.ts.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 7921121 (11 November 2024), 6522238 (28 June 2020), 8207504 (6 December 2025) and 4761960
//   (10 December 2015): poles and lamps near Fanshawe Road, cars on the east side
// - 7992233 (9 March 2025) and 5459451 (12 July 2017): lamps with a 20 mph disc
// - 6056798 (7 February 2019) and 8175988 (21 October 2025): lamp at the shelter, parked cars
// - 7787686 (2 June 2024), 5691996 (26 February 2018) and 8084799 (29 June 2025): pole and
//   lamps north of the crossroads, cars at both kerbs
// Places are read from these to a few metres. The height survey of 11 December 2019 has three of
// the cars on the west side.
export default {
  // Wide red-brown tarmac behind pale kerbs, as on the rest of the road.
  footway: 2.6,
  tarmac: true,
  // The way runs north, so side 1 is east.
  posts: [
    [0, -1, 27, 'lamp'],
    [0, 1, 46, 'lamp'],
    [0, 1, 50.5, 'pole'],
    [0, -1, 65, 'lamp'],
    [0, 1, 88, 'pole'],
    [0, -1, 101.4, 'limit'],
    [0, 1, 104, 'lamp'],
    [0, 1, 135, 'pole'],
    [0, -1, 140, 'lamp'],
    [1, -1, 10.5, 'lamp'],
    [1, 1, 28.5, 'lamp'],
    [1, 1, 46.9, 'pole'],
    [1, -1, 47.5, 'limit'],
    [1, 1, 72, 'lamp'],
    [2, -1, 34, 'lamp'],
    [2, 1, 43, 'lamp'],
    [2, 1, 47, 'pole'],
    [2, -1, 70, 'lamp'],
    [2, 1, 91, 'pole'],
    [2, -1, 103, 'lamp'],
    [2, 1, 117, 'lamp'],
  ],
  parking: [
    [0, 72, 1.9, 2],
    [0, 78.2, 1.9, 5],
    [0, 111.7, -1.9, 1],
    [0, 118, 1.9, 0],
    [0, 124.2, 1.9, 3],
    [0, 146, -1.9, 4],
    [1, 26.4, -1.9, 2],
    [1, 32.4, -1.9, 6],
    [2, 52, 1.9, 1],
    [2, 99, 1.9, 0],
    [2, 109, -1.9, 3],
  ],
} satisfies StreetStudy
