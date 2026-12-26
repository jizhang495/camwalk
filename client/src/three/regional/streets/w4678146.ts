import type { StreetStudy } from '../streetStudies'

// St Philip's Road from Belgrave Road to the cycle way of Hobart Road. The homes are in
// w53195541.ts. Tarmac pavements, the marked bays and the cars along both kerbs follow
// https://www.geograph.org.uk/photo/6298548 (17 October 2019). Which cars stand where is illustrative.
export default {
  tarmac: true,
  posts: [[0, 1, 26.5, 'lamp']],
  parking: [
    [0, 17.6, -1.92, 0],
    [0, 23.4, -1.92, 4],
    [0, 34.6, -1.92, 2],
    [0, 45.2, -1.92, 6],
    [0, 56.8, -1.92, 1],
    [0, 31.8, 1.92, 3],
    [0, 43.4, 1.92, 5],
  ],
} satisfies StreetStudy
