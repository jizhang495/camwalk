import type { StreetStudy } from '../streetStudies'

// The two views along Ploughman Way from Nos. 15 and 23 show dark
// interlocking paving, a warmer course by the kerb and a slim lamp
// at No. 23. The copper driveway at No. 32 stops at the pavement.
// https://www.onthemarket.com/uk-house-prices/ploughman-way-cambridge-cb2/
// https://www.vebra.com/details/property/34911984
export default {
  surface: 'herringbone:#a39a91',
  walks: [
    [0, -1, 'herringbone:#c2b093'],
    [1, -1, 'herringbone:#bdae9a'],
    [1, 1, 'herringbone:#bdaa94'],
  ],
  posts: [[1, -1, 17.01, 'lamp', 0.413, 6.067]],
} satisfies StreetStudy
