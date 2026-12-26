import type { StreetStudy } from '../streetStudies'

// Newnham Walk. Tarmac pavements between granite kerbs in the views of
// 8 April 2007 and 28 May 2014. Lamps are placed by eye. The cars on the north
// side are in franklinPlan.ts.
// https://www.geograph.org.uk/photo/783067
// https://www.geograph.org.uk/photo/787386
// https://www.geograph.org.uk/photo/4055276
export default {
  tarmac: true,
  posts: [
    [1, -1, 57, 'lamp'],
    [1, -1, 101, 'lamp'],
  ],
} satisfies StreetStudy
