import type { StreetStudy } from '../streetStudies'

// Suez Road, Romsey Town, from its bend at Hobart Road to the south. The homes on both sides,
// 107 to 126, stand with the rows of the same build in w4196804.ts. The pavement keeps the
// mapped width. Cars stand clear of the drives. They and the posts are estimates: no
// photograph looks down this part of the street.
export default {
  tarmac: true,
  parking: [
    [2, 10.3, -1.9, 3],
    [2, 19.4, 1.9, 0],
    [2, 42, -1.9, 5],
  ],
  posts: [
    [2, 1, 8.5, 'lamp'],
    [2, -1, 29.4, 'lamp'],
    [2, 1, 31, 'pole'],
  ],
} satisfies StreetStudy
