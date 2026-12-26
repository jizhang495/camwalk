import type { StreetStudy } from '../streetStudies'

// Paradise Street. All its buildings have models of their own in blocks/. Cars stand in the bays on the south side:
// https://www.geograph.org.uk/photo/7783945 (28 May 2024) and /4469433 (21 March 2015). Which bays are taken is an
// estimate. Kerbs, yard and lamps are in places/plans/paradiseStreet.ts.
export default {
  tarmac: true,
  footway: 1.35,
  parking: [
    [0, 30.6, 1.58, 4],
    [0, 46, 1.43, 0],
    [0, 62.8, 1.35, 2],
    [0, 75, 1.36, 1],
    [0, 80.6, 1.37, 5],
  ],
} satisfies StreetStudy
