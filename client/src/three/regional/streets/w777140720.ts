import type { StreetStudy } from '../streetStudies'

// Western ends of the Shrewsbury Road and Randal Way rows, w11n18.
// BDW1 update of 17 March 2021 pp 9–10 and the December 2026 OSM outlines.
// Align the upper room with the EA 2022 range at w693642740 and borrow the
// neighbouring ridge for w693642727. Estimated brick shades, entrance sides
// and upper window widths. Keep the small apron at the cycleway unobstructed.
// https://www.cambridge.gov.uk/media/9161/north-west-and-west-community-forum-2021-03-17-darwin-green-update-1.pdf#page=9
export default {
  homes: [
    {
      type: 'ownGable',
      eaves: 8.1,
      ridge: 9.7,
      depth: 9.45,
      wall: 'brick:#955948',
      cover: 'slate:#57595d',
      trim: '#494c50',
      frame: '#434749',
      paint: '#4d5958',
      porch: 'recess',
      doorStyle: 'tall',
      lower: [[0.68, 1.48, 2, 2.31, 1.78]],
      upperWindows: [
        [0.25, 0.83, 1],
        [0.68, 1.41, 2, 5.1, 1.89],
      ],
      gableWindows: [[0.5, 1.16, 2, 8.29, 1.91]],
      paving: 'block',
      drive: 'none',
      homes: [
        ['w693642740', 'L', { road: 'w656658118', edge: 0, garden: 'beds', porch: 'hood', hood: '#3f4245' }],
        [
          'w693642727',
          'L',
          {
            road: 'w656658119',
            edge: 2,
            depth: 9.64,
            garden: 'none',
            eaves: 6.79,
            ridge: 9.62,
            wall: 'brick:#aa6951',
            paint: '#414b53',
            walls: {
              right: {
                lower: [[0.66, 0.8, 1]],
                upper: [
                  [0.27, 0.83, 1],
                  [0.66, 0.8, 1],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
