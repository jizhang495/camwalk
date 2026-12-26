import type { StreetStudy } from '../streetStudies'

// Montreal Road. Its homes are rows of w132851734.ts.
// https://www.geograph.org.uk/photo/6767036 (1 March 2021) shows tarmac footways, a line
// of cars along the garden walls of 3 to 5 and a lamp near Natal Road. The timber pole
// north of 7 is in https://www.geograph.org.uk/photo/5538536 (16 September 2017).
// Places along the kerbs are estimates.
export default {
  tarmac: true,
  posts: [
    [1, 1, 5.5, 'pole'],
    [4, -1, 32, 'lamp'],
  ],
  parking: [
    [4, 4.5, -1.9, 2],
    [4, 10.3, -1.9, 5],
    [4, 16, -1.9, 0],
    [4, 22.4, -1.9, 3],
  ],
} satisfies StreetStudy
