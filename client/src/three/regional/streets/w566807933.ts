import type { StreetStudy } from '../streetStudies'

// Hills Road at Harrison Drive. John Sutton, 23 April 2024,
// https://www.geograph.org.uk/photo/7756539. The red asphalt abuts
// both kerbs. Retain the falls and the drop at the drive, and leave
// the independent cycleways w566807934 and w566807935 in place.
const red = 'asphalt:#d3937f'

// Either side of Hills Road by Homerton. OSM 16 Dec 2026, EA composite
// roof ranges and the March 2012 Hills Road appraisal, pp. 19–21.
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf
// The appraisal describes tiled roofs, brick, render and tall front hedges.
// Pairing, colour, bays, rear wings, openings and garden edges are estimates.
// Keep drives back from both cycle strips and the turn into Blinco Grove.
export default {
  walks: [
    [2, -1, red],
    [2, 1, red],
    // Blinco Grove to Hills Avenue, looking north past Luard Road.
    // Tim and Chris Heaton, 22 October 2023, Geograph 7650129 and
    // 7648651. A grass margin separates each red strip from the walk.
    [5, -1, red],
    [5, 1, red],
    [6, -1, red],
    [6, 1, red],
    // The completed GCP scheme continues past Alliance Court. The
    // council's 2012 view of the buildings predates these cycle strips.
    [7, -1, red],
    [7, 1, red],
    // Both sides continue past the Perse School and Holbrook Road.
    // John Sutton, January and May 2025, Geograph 7953768 and 8039353.
    // The floating stops and crossings are in hillsHolbrook.
    [8, -1, red],
    [8, 1, red],
    [9, -1, red],
    [9, 1, red],
    [10, -1, red],
    [10, 1, red],
    [11, -1, red],
    [11, 1, red],
    [12, -1, red],
    [12, 1, red],
  ],
  homes: [
    {
      type: 'tiledSemi',
      edge: 5,
      footway: 8.45,
      crossing: 6.19,
      depth: 9.25,
      eaves: 6.3,
      ridge: 8.9,
      roof: 'hip',
      wall: 'brick:#a9654a',
      rear: [4.91, 6.68, 'lean'],
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      homes: [['w172152122', 'RL', { paint: '#35494a', each: { 1: { paint: '#583b33' } } }]],
    },
    {
      type: 'tallBaySemi',
      edge: 7,
      footway: 8.45,
      crossing: 6.19,
      depth: 8.68,
      eaves: 6.9,
      ridge: 9.7,
      roof: 'hip',
      wall: 'render:#e3ddce',
      cover: 'plain:#885f49',
      rear: [4.8, 6.74, 'hip'],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      homes: [['w172152134', 'LR', { paint: '#313b40', each: { 1: { paint: '#344939' } } }]],
    },
    {
      // Match the eaves of the shared two-storey front to the mean
      // of the EA ranges. The deeper west ends narrow on both sides.
      type: 'gaultBay',
      footway: 8.5,
      crossing: 6.16,
      depth: 8.97,
      eaves: 6.65,
      ridge: 9.85,
      cover: 'slate:#575964',
      wall: 'gault:#c1a881',
      glazing: 'sash',
      roof: 'gable',
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      rear: [5.26, 7.4, 'gable'],
      homes: [
        ['w178352221', 'L', { edge: 1, paint: '#703e34' }],
        ['w178352222', 'R', { edge: 3, paint: '#27443e' }],
      ],
    },
    // The pale upper return over brick and the dark boarded parking court
    // on Glebe Road. The council's 2011 report on 10/0996/FUL confirms
    // the gables and shared wall. https://www.geograph.org.uk/photo/7953768
    {
      type: 'roughcastVilla',
      edge: 5,
      garden: 'none', // boarding and the openings in hillsHolbrook
      eaves: 6.47,
      ridge: 9.39,
      depth: 11.38,
      rear: [5.42, 7.38, 'gable'],
      wall: 'brick:#8e523d',
      upper: 'render:#ebe6d8',
      split: 3.24,
      cover: 'slate:#57575c',
      gutter: '#2b302f',
      glazing: 'top',
      tall: [1.86, 1.71],
      heads: [2.72, 5.94],
      gables: [{ wide: 4.44, out: 0.83, top: 8.89, wall: 'dash:#8e8276', timber: '#efe9de' }],
      bay: {
        shape: 'square',
        wide: 3.71,
        out: 0.79,
        apron: 'render:#dfd3bf',
        walls: 'brick:#945943',
        base: 'brick:#945943',
        top: 'flat',
        lights: 3,
        skirt: false,
      },
      upperWindows: [
        [0.19, 1.28, 2],
        [0.405, 1.29, 2],
      ],
      lower: [[0.398, 1.47, 2]],
      porch: 'hood',
      doorStyle: 'panel',
      homes: [
        ['w172919311', 'L', { paint: '#465148' }],
        [
          'w172919392',
          'R',
          {
            paint: '#63372a',
            walls: {
              right: {
                lower: [
                  [0.19, 1.26, 2],
                  [0.47, 1.54, 2],
                  [0.75, 1.18, 2],
                ],
                upper: [
                  [0.19, 1.17, 2],
                  [0.47, 1.41, 2],
                  [0.75, 1.24, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    // The next two homes appear across the stop. The nearer brick
    // villa has two little framed gables. The cream house beyond
    // has two roof lights and an exposed south gable.
    // https://www.geograph.org.uk/photo/4759607
    {
      type: 'roughcastVilla',
      edge: 5,
      eaves: 6.3,
      ridge: 9.5,
      roof: 'hip',
      cover: 'slate:#555961',
      wall: 'brick:#844632',
      upper: 'brick:#864b38',
      gutter: '#e5ded0',
      bay: {
        shape: 'square',
        wide: 3.54,
        at: 0.201,
        twin: true,
        out: 0.72,
        apron: 'brick:#794332',
        walls: 'brick:#834836',
        base: 'brick:#834836',
        top: 'flat',
        lights: 3,
        skirt: false,
      },
      gables: [{ wide: 4.36, out: 0.79, top: 9.04, wall: 'dash:#978875', timber: '#eeeae1' }],
      upperWindows: [[0.5, 1.22, 2]],
      tall: [1.86, 1.62],
      heads: [2.73, 5.89],
      stack: 'right',
      rear: [5.2, 7.26, 'gable'],
      porch: 'recess',
      paint: '#493c33',
      footway: 8.8,
      crossing: 6.18,
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      homes: [['w172919271', 'C']],
    },
    {
      type: 'detached',
      edge: 3,
      eaves: 6.39,
      ridge: 9.08,
      roof: 'gable',
      wall: 'render:#efe7d3',
      cover: 'plain:#665d53',
      gutter: '#383735',
      rear: [4.9, 7.4, 'gable'],
      loft: ['lights'],
      roofLights: [0.62, 0.8],
      bay: false,
      lower: [
        [0.2, 2.22, 3],
        [0.79, 2.26, 3],
      ],
      upperWindows: [
        [0.2, 1.88, 3],
        [0.49, 1.23, 2],
        [0.79, 1.84, 3],
      ],
      tall: [1.66, 1.61],
      stack: 'left',
      porch: 'hood',
      paint: '#404944',
      walls: { right: { lower: [], upper: [] } },
      footway: 8.69,
      crossing: 6.16,
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [['w172919388', 'C']],
    },
    // The shallow hips and deep drives on the west side at the
    // school entrance. The actual houses sit behind mature shrubs.
    // https://www.geograph.org.uk/photo/8039353. Estimate the hidden
    // windows, tints and rear additions. Use the measured roof ranges
    // where available and the council's Hills Road appraisal, pp. 19–20.
    {
      type: 'detached',
      garden: 'none',
      roof: 'hip',
      bay: false,
      porch: 'hood',
      glazing: 'top',
      lower: [
        [0.183, 3.13, 4],
        [0.808, 3.14, 4],
      ],
      upperWindows: [
        [0.18, 2.63, 3],
        [0.5, 1.45, 2],
        [0.805, 2.58, 3],
      ],
      wall: 'brick:#9b6049',
      upper: 'render:#e6e1d4',
      cover: 'plain:#714b3e',
      stack: 'right',
      stackHigh: 1.13,
      paint: '#484c49',
      homes: [
        [
          'w172138961',
          'C',
          {
            edge: [3, 5],
            eaves: 5.3,
            ridge: 8.3,
            front: [5.09, 7.01, 'hip'],
            rear: [4.43, 6.42, 'hip'],
            lower: [[0.79, 3.78, 5]],
            upperWindows: [
              [0.51, 1.58, 2],
              [0.78, 2.77, 3],
            ],
          },
        ],
        [
          'w172138973',
          'C',
          {
            edge: 1,
            eaves: 5.48,
            ridge: 7.72,
            porch: 'canopy',
            wall: 'brick:#a77359',
            upper: 'brick:#a77359',
            stack: 'left',
            paint: '#373e43',
          },
        ],
        [
          'w172139058',
          'C',
          {
            edge: 3,
            eaves: 5.9,
            ridge: 7.6,
            porch: 'gable',
            rear: [2.64, 3.67, 'lean'],
            cover: 'plain:#5f5148',
          },
        ],
        [
          'w172138966',
          'C',
          {
            edge: 1,
            eaves: 5.51,
            ridge: 7.83,
            cover: 'plain:#895b43',
            porch: 'recess',
            wall: 'render:#ded8cf',
            stack: 'both',
          },
        ],
        [
          'w172139043',
          'C',
          {
            edge: 1,
            eaves: 6,
            ridge: 8.6,
            cover: 'plain:#6b5145',
            wall: 'brick:#92634e',
            upper: 'brick:#92634e',
            porch: 'canopy',
            paint: '#784937',
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      footway: 10.81,
      crossing: 8.15,
      roof: 'gable',
      eaves: 6.92,
      ridge: 10.41,
      cover: 'plain:#6e5041',
      wall: 'brick:#90523c',
      upper: 'render:#ece4d3',
      split: 3.36,
      quoins: false,
      glazing: 'top',
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      tall: [1.75, 1.61],
      heads: [2.76, 5.99],
      stack: 'far',
      lower: [[0.38, 1.33, 2]],
      upperWindows: [
        [0.14, 0.96, 1],
        [0.39, 1.27, 2],
      ],
      bay: { wide: 3.41, out: 0.85, apron: 'tile:#7d4a35', base: 'brick:#92533d', skirt: true },
      rear: [5.48, 7.83, 'gable'],
      homes: [
        ['w172919291', 'L', { edge: 7, paint: '#355044' }],
        ['w172919357', 'R', { edge: 7, paint: '#442f29' }],
      ],
    },
    {
      type: 'gabledDetached',
      footway: 10.12,
      crossing: 8.04,
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      wall: 'brick:#825644',
      cover: 'plain:#644b40',
      ridge: 9.08,
      eaves: 6.09,
      gables: [{ wide: 3.92, top: 8.53, wall: 'render:#e3dece', timber: '#4d4039', out: 0.37 }],
      bay: { wide: 3.19 },
      lower: [[0.371, 1.27, 2]],
      upperWindows: [
        [0.18, 1.12, 2],
        [0.39, 1.21, 2],
      ],
      porch: 'hood',
      stack: 'left',
      pots: 3,
      homes: [
        ['w172919371', 'R', { edge: 3, paint: '#38463b', stack: 'right' }],
        ['w172919394', 'L', { edge: 6, garden: 'none', paint: '#352f30', rear: [5.62, 7.1, 'hip'] }],
      ],
    },
    // Flanking wings turn away from the front doors. Preserve the
    // dropped entrance and the crossing opposite the shared wall.
    {
      type: 'roughcastVilla',
      footway: 9.18,
      crossing: 6.04,
      // The mapped party wall ends 10.85 m behind the entrance of
      // w172919300. Keep the extra 5.21 m of w172919369 under its rear hip.
      depth: 10.85,
      eaves: 6.84,
      ridge: 10.42,
      cover: 'plain:#664941',
      wall: 'brick:#9e6247',
      upper: 'dash:#e9dfcc',
      split: 3.29,
      stack: 'far',
      tall: [1.76, 1.61],
      heads: [2.77, 6.04],
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      bay: false,
      gables: [],
      porch: 'hood',
      front: { eaves: 6.41, ridge: 9.13, roof: 'gable', timber: '#564638' },
      rear: [5.72, 7.86, 'hip'],
      homes: [
        ['w172919300', 'L', { edge: [3, 5], paint: '#363f43' }],
        ['w172919369', 'R', { edge: [6, 1], paint: '#533c36' }],
      ],
    },
  ],
} satisfies StreetStudy
