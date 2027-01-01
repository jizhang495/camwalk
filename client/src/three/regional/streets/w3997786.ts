import type { StreetStudy } from '../streetStudies'

// South side of Stukeley Close. The 2006 assessment describes the
// detached plots and the gardens backing onto Barton Road.
// https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20060209/Agenda/Item%2010.1%20-%20Land%20adjacent%203%20Stukeley%20Close%20%28Newnham%29.pdf
// OSM steps and the EA 2022 range distinguish the bungalow on the
// east from its two-storey neighbour. Casements, drive surfaces,
// chimney positions and tile colours are estimates.
export default {
  // A lamp on the northern verge, seen from the roof of 5 Pearce Close.
  // https://media.onthemarket.com/properties/17123497/1600933156/image-10-1024x1024.jpg
  posts: [[0, 1, 22.02, 'lamp', 1.09, 4.96]],
  homes: [
    {
      type: 'detached',
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      screen: false,
      bins: false,
      homes: [
        [
          'w176178444',
          'L',
          {
            edge: 3,
            eaves: 5.4,
            ridge: 8.2,
            wall: 'brick:#b37754',
            upper: 'render:#e1d8c5',
            paint: '#415768',
            cover: 'plain:#824c3a',
            stack: 'door',
            side: [5.19, 7.36, 'hip'],
            porch: 'hood',
          },
        ],
      ],
    },
    {
      type: 'lowBungalow',
      garden: 'open',
      drive: 'front',
      paving: 'concrete',
      screen: false,
      bins: false,
      homes: [
        [
          'w176178446',
          'R',
          {
            edge: 3,
            eaves: 3.2,
            ridge: 4.8,
            wall: 'gault:#ccb386',
            cover: 'concrete:#77635a',
            roof: 'hip',
            paint: '#355047',
            lower: [
              [0.29, 1.73, 3],
              [0.47, 1.44, 2],
              [0.76, 3.07, 4],
            ],
            depth: 9.65,
            rear: [2.74, 4.01, 'hip'],
            stack: 'far',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
