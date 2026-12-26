import type { StreetStudy } from '../streetStudies'

// Last three north-side fronts of Collier Road, at Mackenzie Road,
// following the run ending at no. 33 in w3987084. Mill Road Conservation
// Area Appraisal (2011), p. 23, describes red brick, white stacks and
// terracotta ridges, three lights over a low bay, at nos. 29–39.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// EA 1 m survey and the mapped notch between the two rear wings.
// Party lines, garden detail, paint colours and rear windows estimated.
export default {
  homes: [
    {
      type: 'stoneBayRow',
      edge: 7,
      road: 'w3987085',
      eaves: 5.9,
      ridge: 7.6,
      depth: 7.92,
      wall: 'brick:#94604c',
      stackWall: 'gault:#c6b791',
      cover: 'slate:#66686c',
      crest: '#8f4c3a',
      lintel: 'render:#e4ded0',
      panes: [1, 1],
      arch: 'flat',
      porch: 'recess',
      keystone: false,
      doorStyle: 'panel',
      paving: 'tiles',
      garden: 'wall',
      gardenWall: 'gault:#b7a37a',
      divider: 'wall',
      bay: { shape: 'square', wide: 2.7, out: 0.75, lights: 3, top: 'parapet', base: 'render:#ebe8de' },
      upperWindows: [
        [0.2, 0.75, 1],
        [0.7, 1.94, 3],
      ],
      outrigger: false,
      rear: [5.2, 6.4, 'shed'],
      flatBacks: true,
      homes: [
        [
          'w134558494',
          'LRL',
          {
            each: {
              0: { paint: '#354960' },
              1: { paint: '#74362f' },
              2: { paint: '#344e46', garden: 'open' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
