import type { StreetStudy } from '../streetStudies'

// Coton Road at Lacies Farm. From the Bridle Way mouth the black shed
// and the rail stand behind a grass strip. The tarmac paths reappear
// among the village houses. Keep the separately mapped farm drive free.
// https://www.geograph.org.uk/photo/8306521 (28 April 2026)
// https://www.geograph.org.uk/photo/6441748 (13 April 2020)
export default {
  tarmac: true,
  walks: [
    [5, -1, 'grass:#949d58'],
    [6, -1, 'grass:#92a160'],
    [6, 1, 'grass:#93a260'],
    [7, -1, 'grass:#8d9b57'],
    [7, 1, 'grass:#98a361'],
  ],
} satisfies StreetStudy
