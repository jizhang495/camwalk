import type { StreetStudy } from '../streetStudies'

// Looking along the pale block pavement towards the lamp, on
// the approach to Maythorpe Road. The low garden walls are behind it.
// https://www.rightmove.co.uk/house-prices/details/97bf0840-e6e2-4af3-887c-af5a1bbcac2c
// The avenue photograph places grass between the black path and kerb.
// https://www.geograph.org.uk/photo/8065741
// The dark approach widens past the narrow pale kerb to the beds.
// https://www.geograph.org.uk/photo/7689436
export default {
  walks: [
    [0, 1, 'asphalt:#635e60'],
    [2, -1, 'grass:#929954'],
    [2, 1, 'flags:#c4b89e'],
  ],
  posts: [[2, 1, 49.807, 'lamp', 0.396, 6.122]],
} satisfies StreetStudy
