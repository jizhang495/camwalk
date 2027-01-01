import type { StreetStudy } from '../streetStudies'

// The light concrete blocks at the edge of the road continue
// past the planted squares. The darker footpath behind each
// parking bay is part of the Osprey Drive frontage.
// https://www.rightmove.co.uk/house-prices/details/43ed0957-5592-4168-9448-a0300a003b66
// https://www.rightmove.co.uk/house-prices/details/203389c2-5e49-43ec-9618-bc1a7d9d80c1
export default {
  walks: [
    [2, 1, 'flags:#d3c5aa'],
    [3, 1, 'flags:#beb8ae'],
    [4, 1, 'flags:#c6bbab'],
    [5, 1, 'flags:#c6bcaa'],
  ],
} satisfies StreetStudy
