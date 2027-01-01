import type { StreetStudy } from '../streetStudies'

// At the corner by No. 271 the lamp stands between the wide
// pavement and the carriageway. The blocks continue around to the flats.
// https://www.rightmove.co.uk/house-prices/details/fbf1aa5c-09be-4d8f-8edc-f82f8144bced
// https://www.rightmove.co.uk/house-prices/details/c61c8952-ac29-4213-b098-420de4258ea2
// The avenue photograph places grass between the black path and kerb.
// https://www.geograph.org.uk/photo/8065741
export default {
  walks: [
    [0, -1, 'grass:#929954'],
    [1, -1, 'grass:#929954'],
    [2, -1, 'grass:#929954'],
    [3, -1, 'grass:#929954'],
    [4, -1, 'herringbone:#b9af9d'],
    [0, 1, 'flags:#c6b79e'],
    [1, 1, 'flags:#c4b598'],
    [2, 1, 'flags:#c4b598'],
    [3, 1, 'flags:#c4b598'],
  ],
  posts: [[0, 1, 10.58, 'lamp', 0.392, 6.074]],
} satisfies StreetStudy
