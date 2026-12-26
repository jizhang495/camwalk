import type { StreetStudy } from '../streetStudies'

// Newnham Walk. Tarmac pavements between granite kerbs, and marked bays
// along the north side with single cars in them, in the views of 8 April 2007
// and 28 May 2014. The cars are illustrative and keep off the drives of
// Ridley Hall and the Rosalind Franklin Building. Lamps are placed by eye.
// https://www.geograph.org.uk/photo/783067
// https://www.geograph.org.uk/photo/787386
// https://www.geograph.org.uk/photo/4055276
export default {
  tarmac: true,
  parking: [
    [1, 47.6, 1.9, 6],
    [1, 54.3, 1.9, 3],
    [1, 71, 1.9, 4],
    [1, 85.4, 1.9, 0],
    [1, 92, 1.9, 2],
  ],
  posts: [
    [1, -1, 57, 'lamp'],
    [1, -1, 101, 'lamp'],
  ],
} satisfies StreetStudy
