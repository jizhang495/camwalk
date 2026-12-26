import type { StreetStudy } from '../streetStudies'

// York Street from the bend to New Street, along St Matthew's Piece. Patched tarmac and cars at the
// kerb before the houses, seen in https://www.geograph.org.uk/photo/4868858 (Hugh Venables, 6 March
// 2016). How many stand there and their colours are made up. The three pairs are in w3987067.ts.
export default {
  tarmac: true,
  parking: [
    [3, 7.5, 1.9, 4],
    [3, 13, 1.9, 0],
    [3, 18.6, 1.9, 5],
    [6, 6, 1.9, 2],
    [6, 11.8, 1.9, 0],
  ],
} satisfies StreetStudy
