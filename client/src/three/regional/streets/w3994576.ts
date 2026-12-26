import type { StreetStudy } from '../streetStudies'

// Alpha Road. The Castle and Victoria Road appraisal, 2012, pp.25–26
// describes both the villa pairs and the taller groups, in gault and slate
// with low walls. Keep the path beside the former brick pit clear at the
// corner, where the north side has hardly a metre beyond the flags.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/CASTLE%20CAA.pdf#page=25
// OSM edges, levels and shared walls at 774e0cc2a. EA 1 m eaves and ridges
// grouped only for aligned roofs. The height of w136107268, three storeys
// on w136107265, individual sashes, bays, garden edges and doors are estimates.
const stock = 'gault:#c4b28b'
const rail = '#353d39'
const slate = 'slate:#5e6269'
const white = 'painted:#ebe8df'

export default {
  homes: [
    // Short group set below the outside of the turn.
    {
      type: 'roundDoorRow',
      edge: 1,
      wall: 'gault:#baa986',
      gardenWall: stock,
      eaves: 5.6,
      ridge: 7.6,
      depth: 5.9,
      homes: [['w136107268', 'L', { paint: '#3d534f', outrigger: false }]],
    },
    {
      type: 'tallTownRow',
      edge: 1,
      wall: stock,
      cover: slate,
      eaves: 8,
      ridge: 9.5,
      depth: 6.62,
      heads: [2.5, 5.06],
      tall: [1.52, 1.42],
      raise: 0.16,
      cellar: [],
      garden: 'wall',
      gardenWall: stock,
      divider: 'wall',
      arch: 'gauged',
      lintel: 'gault:#b29b78',
      homes: [
        [
          'w136107265',
          'RLR',
          {
            paint: rail,
            each: {
              1: { paint: '#754337', panes: [1, 1] },
              2: { paint: '#3f4b5b', scraper: true },
            },
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 1,
      wall: 'gault:#cabf9f',
      eaves: 5.7,
      ridge: 8.1,
      depth: 7.6,
      roof: 'hip',
      gardenWall: stock,
      upperWindows: [
        [0.21, 0.92, 1],
        [0.69, 1.46, 2],
      ],
      homes: [['w136107241', 'R', { paint: '#5b473c', bay: { wide: 2.54, lights: 2 } }]],
    },
    // The pair immediately east of the park path, then a succession of
    // narrower houses with their steps straight onto the paving.
    {
      type: 'bandedRow',
      edge: 3,
      eaves: 5.95,
      ridge: 7.15,
      depth: 10.2,
      wall: stock,
      cover: slate,
      lower: [[0.67, 1.68, 2]],
      tall: [1.6, 1.56],
      garden: 'wall',
      gardenWall: stock,
      divider: 'wall',
      outrigger: false,
      homes: [
        ['w430553384', 'R', { paint: rail, garden: 'open' }],
        ['w136107269', 'L', { paint: '#72413b' }],
      ],
    },
    {
      type: 'redArchRow',
      edge: 3,
      wall: 'gault:#bfac8a',
      cover: slate,
      eaves: 6.7,
      ridge: 8.45,
      depth: 8.5,
      heads: [2.64, 5.8],
      panes: [2, 1],
      lower: [[0.68, 1.45, 2]],
      upperWindows: [
        [0.24, 0.95, 1],
        [0.68, 1.26, 1],
      ],
      homes: [
        ['w430553372', 'R', { paint: '#374941' }],
        ['w136107243', 'L', { paint: '#684337' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      wall: stock,
      eaves: 6.4,
      ridge: 8.45,
      depth: 8,
      heads: [2.63, 5.49],
      motif: true,
      homes: [
        ['w430553350', 'R', { paint: '#423b33' }],
        ['w136107240', 'L', { paint: '#31414a', coat: white }],
      ],
    },
    {
      type: 'bandedRow',
      edge: 3,
      wall: 'gault:#bfae89',
      eaves: 6.65,
      ridge: 8.65,
      depth: 7.82,
      heads: [2.63, 5.72],
      panes: [2, 1],
      homes: [
        ['w430553327', 'R', { paint: rail }],
        ['w136107253', 'L', { paint: '#6c3f36' }],
      ],
    },
    // The two wide, low fronts have the deepest paired gardens on this bend.
    {
      type: 'stoneBayRow',
      edge: 1,
      wall: stock,
      gardenWall: stock,
      eaves: 5.55,
      ridge: 7.55,
      depth: 7.4,
      bay: { wide: 2.95, at: 0.73, lights: 2, out: 0.79 },
      lower: [[0.36, 0.91, 1]],
      upperWindows: [
        [0.16, 0.92, 1],
        [0.38, 1.11, 1],
        [0.73, 1.72, 2],
      ],
      homes: [
        ['w430553359', 'R', { paint: '#523c32', panes: [2, 1], outrigger: false }],
        ['w136107264', 'L', { paint: rail, garden: 'hedge' }],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 1,
      wall: 'gault:#c7b994',
      gardenWall: stock,
      eaves: 6.7,
      ridge: 8.3,
      depth: 11.72,
      outrigger: false,
      heads: [2.61, 5.68],
      bay: { wide: 2.6, lights: 2 },
      homes: [['w136107261', 'R', { paint: '#34463c' }]],
    },
    {
      type: 'tallBayRow',
      edge: 1,
      wall: stock,
      gardenWall: stock,
      depth: 7.8,
      eaves: 7.8,
      ridge: 8.7,
      heads: [2.8, 6.35],
      tall: [1.84, 1.74],
      bay: { wide: 2.33, apron: stock },
      porch: 'round',
      homes: [
        ['w136107263', 'L', { paint: '#373d44' }],
        ['w136107262', 'R', { paint: '#765044', eaves: 6.4, ridge: 8.3, heads: [2.51, 5.48] }],
      ],
    },
    // Keep the two mapped floors despite the high roof samples.
    {
      type: 'stoneBayRow',
      wall: stock,
      gardenWall: stock,
      edge: 1,
      eaves: 7.9,
      ridge: 10.2,
      heads: [2.85, 6.4],
      tall: [1.89, 1.79],
      band: 'gault:#a99976',
      bandAt: [3.63],
      panes: [2, 1],
      upperWindows: [
        [0.22, 1, 1],
        [0.69, 1.38, 2],
      ],
      bay: { wide: 2.6, lights: 2, out: 0.69 },
      homes: [
        ['w136107258', 'L', { depth: 6.43, paint: '#425346' }],
        ['w136107251', 'R', { depth: 7.37, eaves: 7.7, ridge: 9.4, paint: '#654537' }],
        [
          'w136107247',
          'L',
          { edge: 2, depth: 8.72, eaves: 6.9, ridge: 8.8, heads: [2.7, 5.9], paint: '#373c44', coat: white },
        ],
      ],
    },
  ],
} satisfies StreetStudy
