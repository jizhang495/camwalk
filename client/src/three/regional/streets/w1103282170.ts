import type { StreetStudy } from '../streetStudies'

// York Street between Fairsford Place and Rope Walk: the surface of the long stretch south of it
// goes on. Its homes are in w1014648362.ts and w1103282181.ts, and places/yorkStreetWest.ts moves
// both kerbs to the west. Residents park along the east kerb here too. No cars are drawn, because
// routes follow the mapped line and would then find no way to the doors of 86 to 90a.
export default {
  tarmac: true,
  footway: 1.3,
} satisfies StreetStudy
