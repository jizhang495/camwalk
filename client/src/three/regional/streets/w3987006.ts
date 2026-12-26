import type { StreetStudy } from '../streetStudies'

// New Street from St Matthew's Street to York Street. Tarmac pavements, lamps on the side of the
// university and, further east, on the side of the flats. Its cars are in places/plans/newStreetGround.ts.
//
// Seen on photographs:
// https://www.geograph.org.uk/photo/5708583 (pavement at the passage, 16 March 2018)
// https://www.geograph.org.uk/photo/5219965 (lamps and pavement, 4 June 2016)
//
// Estimated: the place of each lamp, by about 3 m.
export default {
  tarmac: true,
  posts: [
    [4, 1, 4, 'lamp'],
    [5, 1, 14.4, 'lamp'],
    [6, 1, 24.5, 'lamp'],
    [7, -1, 41, 'lamp'],
    [7, -1, 70, 'lamp'],
  ],
} satisfies StreetStudy
