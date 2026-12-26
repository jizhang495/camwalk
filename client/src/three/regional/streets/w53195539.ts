import type { StreetStudy } from '../streetStudies'

// St Philip's Road from Hemingford Road to Belgrave Road. The homes are in w53195541.ts. The lamp
// beside No. 78 and the marked bays on the north side are in two pictures of September 2021 at
// https://capturingcambridge.org/romsey/st-philips-road/. The cars are illustrative.
export default {
  tarmac: true,
  posts: [[1, 1, 6.4, 'lamp']],
  parking: [
    [0, 16.4, -1.92, 2],
    [0, 22.2, -1.92, 0],
    [0, 29, -1.92, 5],
  ],
} satisfies StreetStudy
