import type { StreetStudy } from '../streetStudies'

// Newnham Path, north side. OSM gives one narrow terrace on the
// Church Rate Walk spur. EA 2022 sets the shallow ridge. The division
// into three cottages, door colours and glazing are estimates.
export default {
  homes: [
    {
      type: 'lintelRow',
      garden: 'none',
      drive: 'none',
      bins: false,
      homes: [
        [
          'w161911277',
          'RLR',
          {
            edge: 3,
            eaves: 5.2,
            ridge: 6.5,
            wall: 'gault:#c9ba98',
            cover: 'slate:#596169',
            paint: '#355047',
            each: { 1: { paint: '#323b4b' }, 2: { paint: '#673839', coat: 'painted:#ece6d8' } },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
