import type { StreetStudy } from '../streetStudies'

// Rubicon side of Eddington Avenue. The red track runs against the kerb
// and then peels off behind a grass wedge before the crossing. Keep the
// existing raised profile. The block walk is part of w501347209.
// Hugh Venables, 8 December 2022, https://www.geograph.org.uk/photo/7359841
// and https://www.geograph.org.uk/photo/7359846. Split position estimated.
export const track = 'asphalt:#854331'
export default {
  walks: [
    [1, -1, track],
    [2, -1, 'grass:#98ab6a'],
  ],
} satisfies StreetStudy
