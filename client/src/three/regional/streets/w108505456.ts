import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Perne Road west side, from the short eastern arm down to the flats
// north of the Birdwood Road roundabout. Paired hipped roofs, upper
// render, clay tiles, interwar brickwork and conversions are inferred
// from the same road. See the August 2023 plans at 145 and the local
// description at 67. No house numbers assigned by extrapolation.
// https://democracy.cambridge.gov.uk/documents/s63253/23-00199-FUL%20-%20145%20Perne%20Road%20-%20Final.pdf
// https://democracy.cambridge.gov.uk/documents/s49173/190866FUL%20-%20Report.pdf
// Use the OSM Dec 2026 party lines and EA 1 m ranges (2022 composite).
// Carry the surveyed partner's ridge across each unmeasured half. Place
// varied rear wings within the deeper outlines. Colours, doors, bay forms,
// hedges and the apron across the grass are estimates.
const red = 'brick:#915e4d'
const white = 'render:#e4e0d5'
const tiles = 'plain:#684d42'
const grey = 'concrete:#534f49'
const front = {
  edge: 0,
  road: 'w3752108',
  wall: red,
  cover: tiles,
  stackWall: red,
  gutter: '#333638',
  drive: 'front',
  garden: 'wall',
  gardenWall: 'brick:#905b48',
  screen: false,
  bins: false,
  footway: 9.55,
  crossing: 6.1,
  porch: 'arch',
  doorStyle: 'panel',
  upperWindows: [[0.184, 0.94, 2]],
  bay: { wide: 2.26, at: 0.71, apron: white },
} satisfies HomeChange

export default {
  homes: [
    {
      type: 'tiledSemi',
      ...front,
      depth: 6.86,
      eaves: 5.88,
      ridge: 7.8,
      roof: 'gable',
      homes: [
        [
          'w156846895',
          'R',
          { bay: { wide: 1.88, at: 0.73 }, porch: 'recess', paint: '#475849', garden: 'open' },
        ],
        [
          'w172932762',
          'L',
          {
            paint: '#652829',
            garden: 'hedge',
            paving: 'block',
            rear: [
              [5, [5.02, 6.3, 'gable']],
              [8, 2.86],
            ],
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      ...front,
      depth: 8.5,
      eaves: 5.94,
      ridge: 7.76,
      homes: [
        ['w156846889', 'R', { porch: 'recess', paint: '#383f49', garden: 'hedge', bay: { wide: 2.02 } }],
        ['w172932775', 'L', { paint: '#77392d', rear: [2.53, 3.52, 'lean'], upper: white, paving: 'gravel' }],
        ['w156846892', 'R', { depth: 8.66, eaves: 6.1, paint: '#31544b', garden: 'privet', drive: 'side' }],
        [
          'w172932774',
          'L',
          {
            depth: 8.66,
            eaves: 6.1,
            paint: '#353b42',
            upper: 'dash:#beb6a8',
            paving: 'block',
            loft: ['light'],
          },
        ],
        [
          'w156846893',
          'R',
          { eaves: 6.1, ridge: 7.9, wall: 'brick:#a16b52', paint: '#394c55', garden: 'open' },
        ],
        ['w172932772', 'L', { eaves: 6.1, ridge: 7.9, paint: '#613129', garden: 'hedge', drive: 'side' }],
      ],
    },
    {
      type: 'gabletSemi',
      ...front,
      depth: 8.54,
      eaves: 6.14,
      ridge: 8,
      homes: [
        ['w156846897', 'R', { paint: '#31443d', garden: 'open', cover: grey }],
        ['w172932768', 'L', { paint: '#254b5b', upper: white, bay: { gable: white }, drive: 'side' }],
        ['w156846891', 'R', { paint: '#665346', paving: 'gravel', bay: { apron: 'tile:#924d3c' } }],
        ['w172932763', 'L', { paint: '#743730', porch: 'glazed', garden: 'privet', upper: 'dash:#c7bdab' }],
        ['w156846890', 'R', { ridge: 8.45, paint: '#474d53', loft: ['light'], garden: 'hedge' }],
        [
          'w172932759',
          'L',
          {
            ridge: 8.45,
            paint: '#262d34',
            cover: grey,
            frame: '#45494b',
            loft: ['box', 'light'],
            paving: 'block',
          },
        ],
        [
          'w156846894',
          'R',
          { depth: 8.08, ridge: 8.1, paint: '#2f454e', drive: 'side', wall: 'brick:#965e49' },
        ],
        [
          'w172932761',
          'L',
          { depth: 8.08, ridge: 8.1, paint: '#733d37', paving: 'concrete', rear: [2.55, 3.5, 'hip'] },
        ],
      ],
    },
    // Four wider pairs. The second has a markedly higher ridge in the survey.
    {
      type: 'tiledSemi',
      ...front,
      eaves: 6.15,
      ridge: 8.14,
      depth: 8.72,
      homes: [
        ['w172808077', 'R', { paint: '#304a54', upper: white, garden: 'hedge' }],
        [
          'w172932770',
          'L',
          { paint: '#6b3636', bay: { apron: 'tile:#92563b' }, garden: 'privet', paving: 'flags' },
        ],
        [
          'w172808123',
          'R',
          {
            depth: 8.55,
            eaves: 6.55,
            ridge: 8.96,
            paint: '#4a4d51',
            loft: ['light'],
            rear: [2.62, 3.43, 'lean'],
          },
        ],
        [
          'w172932760',
          'L',
          {
            depth: 8.55,
            eaves: 6.55,
            ridge: 8.96,
            paint: '#2d3d46',
            cover: grey,
            loft: ['box', 'lights'],
            rear: 3.04,
            garden: 'open',
            drive: 'full',
          },
        ],
        [
          'w172808093',
          'R',
          { depth: 8.45, eaves: 6.07, ridge: 8.05, wall: white, paint: '#344d54', rear: 2.95, garden: 'hedge' },
        ],
        [
          'w172932776',
          'L',
          {
            depth: 8.45,
            eaves: 6.07,
            ridge: 8.05,
            paint: '#4c3530',
            bay: { top: 'gable', gable: white },
            rear: [2.55, 3.5, 'lean'],
          },
        ],
        [
          'w172808079',
          'R',
          { depth: 8.34, eaves: 6.29, ridge: 8.1, paint: '#314d3d', garden: 'open', rear: 2.57 },
        ],
        [
          'w172932769',
          'L',
          {
            depth: 8.34,
            eaves: 6.29,
            ridge: 8.1,
            paint: '#5f3528',
            rear: 2.76,
            paving: 'block',
            porch: 'hood',
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      ...front,
      eaves: 6.18,
      ridge: 8.15,
      depth: 8.57,
      homes: [
        ['w172808115', 'R', { paint: '#6c3431', wall: white, drive: 'side', rear: 2.82 }],
        [
          'w172808105',
          'L',
          {
            paint: '#214356',
            wall: white,
            loft: ['box'],
            garden: 'open',
            rear: [
              [3.5, [5.25, 6.5, 'gable']],
              [4, 2.78],
            ],
          },
        ],
        ['w172808090', 'R', { paint: '#512d29', depth: 7.59, porch: 'recess', garden: 'hedge' }],
        ['w172932767', 'L', { paint: '#303638', depth: 7.59, frame: '#444544', paving: 'gravel' }],
        ['w172808108', 'R', { paint: '#294638', wall: 'brick:#a5725b', garden: 'privet' }],
        ['w172932755', 'L', { paint: '#514238', drive: 'side', loft: ['light'], cover: grey }],
        // The low return on w172808119 depresses its height range. Use the
        // neighbour's roof for both halves but keep the lower outshot.
        ['w172808119', 'R', { paint: '#335468', depth: 7.36, wall: white, porch: 'hood', rear: 2.63 }],
        ['w172932764', 'L', { paint: '#65352b', depth: 7.36, garden: 'hedge', rear: 2.84 }],
        [
          'w172808095',
          'R',
          {
            edge: 2,
            paint: '#343d3e',
            depth: 9.24,
            roof: 'gable',
            rear: [4.92, 6.4, 'gable'],
            garden: 'open',
            loft: ['lights'],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Two-storey court on the inside of the roundabout. Retain the deep
    // recess and narrow side returns in the mapped footprint.
    [
      'w172788337',
      'courtFlats',
      {
        front: 10,
        floors: 2,
        eaves: 6.6,
        ridge: 9,
        roof: 'hip',
        // A flat crown keeps the estimated pitch near 29 degrees across this deep plan.
        crown: 4.4,
        wall: 'gault:#c0a785',
        cover: 'plain:#674d43',
        bands: [[3.12, 0.14, 'brick:#935846']],
        walls: {
          10: ['WwwgwwW', 'WwwDwwW'],
          23: ['wwww', 'WwDW'],
          9: ['wWw', 'wWw'],
          22: ['wWwwWw', 'wDwwDw'],
        },
        usual: ['wsw', 'www'],
        pitch: 3.26,
        glazing: 'top',
        door: '#394847',
        canopy: 'hood',
        gablets: [[10, 0.5, 3.24, 1.13]],
      },
    ],
  ],
} satisfies StreetStudy
