import type { StreetStudy } from '../streetStudies'

// OSM at b4224293. The long halls are north of the road against the
// busway, with w346038962 coming in from the east. Abbey's 2021–22
// guide shows brick, light panels and grey trim on Purbeck House.
// https://www.abbeycambridge.co.uk/wp-content/uploads/2021/05/Purbeck-student-guide-2021-22updated.pdf
// EA 2022 composite ranges of 12.2–17.5 and 14.5–18 m guide the stepped
// roofs. The two parts share their short wall. Storeys, panel rhythm,
// entrance bays and position of the rooftop enclosure are estimates.
// The planning report retains 1 and 2 across the street. The west
// return has no survey fit, so take the east half's roofline for both.
// https://democracy.cambridge.gov.uk/documents/s22894/Planning%20Report%20for%2013-1250-OUT%20Homerton.pdf
export default {
  blocks: [
    // Purbeck House. Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7171690.
    // The pale wings and signed red projection step back from the garden
    // edge. places/purbeckHouse.ts retains both doors and the rear bays
    // of this plan, and fits the upper storeys to the 1 m EA returns.
    [
      'w650348233',
      'studentRooms',
      {
        front: 0,
        eaves: 11.82,
        parapet: 0.13,
        overhang: 0,
        floors: 4,
        ground: 2.76,
        pitch: 3.08,
        wall: 'brick:#a66350',
        base: 'brick:#845245',
        panel: 'zinc:#b9babe',
        frame: '#4a5155',
        walls: {
          0: ['PPPPgPPPPgPPPPPP', 'PPPPDXXXPgPPPPPP'],
          1: ['.'],
          3: ['gPPP...', 'gXXXXD.'],
        },
        clad: { 0: ['....a....a......', '................'], 3: ['aa.....', '.......'] },
        finishes: { a: 'render:#eeeae1' },
      },
    ],
    [
      'w172139061',
      'studentRooms',
      {
        front: 0,
        eaves: 14.55,
        floors: 5,
        pitch: 3.04,
        wall: 'brick:#ae6751',
        panel: 'zinc:#b0b7b8',
        upper: 'render:#efece3',
        frame: '#4c5359',
        parapet: 0.47,
        walls: {
          0: ['PPPgPPPPPPgPPPPPPgPP', 'PPPDPPPXXXgPPPPPPgPP'],
          1: ['P.g.P'],
          3: ['.'],
        },
        clad: { 0: ['...a......a......a..', '....................'] },
        finishes: { a: 'render:#dcdcd5' },
        plant: [
          [15.4, 8.8, 11.6, 5.7, 3.21],
          [45, 8.8, 9.3, 5.8, 2.41],
        ],
      },
    ],
    [
      'w173299566',
      'courtFlats',
      {
        front: 4,
        eaves: 6.6,
        ridge: 8.1,
        floors: 2,
        ridges: 'along',
        wall: 'gault:#c9ab85',
        cover: 'slate:#605856',
        bands: [[3.09, 0.13, 'brick:#975842']],
        canopy: 'hood',
        walls: { 3: ['.'], 4: ['ww', 'dw'], 6: ['s..w', 's..w'] },
      },
    ],
  ],
  homes: [
    {
      type: 'flatFront',
      edge: 2,
      depth: 8.7,
      eaves: 6.6,
      ridge: 8.1,
      wall: 'gault:#c4a786',
      cover: 'slate:#605856',
      garden: 'open',
      drive: 'none',
      paint: '#395450',
      homes: [['w173299565', 'R']],
    },
  ],
} satisfies StreetStudy
