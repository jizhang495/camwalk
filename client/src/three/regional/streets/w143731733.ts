import type { StreetStudy } from '../streetStudies'

// Fanshawe Road redevelopment. The council's Coleridge update and the
// 2025 scheme account describe 84 replacement homes and houses on the
// edges. Only the one 28.8 m terrace on the eastern access is present
// here in the 16 December 2026 map, north of a small service building.
// https://www.cambridge.gov.uk/shaping-coleridge
// https://clarephillips.org/developments/fanshawe-road-cambridge/
// The terrace postdates the 2022 EA 1 m composite. Five roughly
// 5.75 m bays, heights, roof shape, openings, colours and planting are
// estimates. The service building has a 3.1 m flat fit, use plain louvres.
export default {
  homes: [
    {
      type: 'flushRow',
      edge: 2,
      eaves: 5.76,
      ridge: 8.82,
      depth: 11.09,
      wall: 'brick:#b68363',
      cover: 'slate:#565b60',
      frame: '#41474a',
      trim: '#424646',
      gutter: '#35393c',
      doorStyle: 'plank',
      lower: [[0.67, 1.63, 2]],
      upperWindows: [
        [0.24, 0.89, 1],
        [0.68, 1.52, 2],
      ],
      tall: [1.6, 1.68],
      heads: [2.31, 5.16],
      garden: 'beds',
      divider: 'picket',
      drive: 'none',
      paving: 'block',
      footway: 2.39,
      flatBacks: true,
      homes: [
        [
          'w1563845060',
          'LRLRL',
          {
            each: {
              0: {
                paint: '#454c51',
                flank: 'hedge',
                walls: {
                  left: {
                    lower: [
                      [0.27, 1.18, 2],
                      [0.74, 0.94, 1],
                    ],
                    upper: [
                      [0.28, 1.18, 2],
                      [0.73, 1.28, 2],
                    ],
                  },
                },
              },
              1: { paint: '#4c5b52', garden: 'open', panels: 'plank:#96734e' },
              2: { paint: '#704635', wall: 'brick:#b98b66', panels: 'plank:#96734e' },
              3: { paint: '#444a50', garden: 'open', paving: 'flags' },
              4: {
                paint: '#42564f',
                flank: 'fence',
                walls: {
                  right: {
                    lower: [[0.22, 1.27, 2]],
                    upper: [
                      [0.2, 1.17, 2],
                      [0.65, 0.82, 1],
                    ],
                  },
                },
              },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w861197529',
      'store',
      {
        front: 2,
        eaves: 2.98,
        parapet: 0.12,
        wall: 'brick:#91624e',
        trim: '#535550',
        door: '#47514b',
        cover: 'felt:#53514e',
        walls: { 2: ['L'], 3: ['s.'] },
      },
    ],
  ],
} satisfies StreetStudy
