import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hampden Gardens. The December 2015 draft Ridgeons SPD, §2.8.4 and
// fig 92, shows three to five floors of buff brick and render with
// Juliet balconies and hipped tile roofs.
// https://oc2.greatercambridgeplanning.org/document/183/34901
// https://www.cambridge.gov.uk/media/2458/ridgeons_site_cromwell_road_spdv2.pdf#page=46
// December 2026 OSM footprints and paths. EA 1 m ranges (flight unknown)
// for the falls in height towards Cromwell Road and the southern link.
// Bay divisions, cladding, planting and door positions are inferred.
// w430755408 borrows the measured crest of its neighbours.
const cream = 'render:#e6e0d1'
const honey = 'gault:#c3a77b'
const tile = 'concrete:#66584e'
const bronze = '#444542'
const courtyard: BlockOptions = {
  wall: honey,
  cover: tile,
  gutter: '#3e3c38',
  crest: '#5c4b42',
  frame: '#efede5',
  rail: bronze,
  door: '#3b4f54',
  trim: '#e3dfd2',
  overhang: 0.32,
  usual: ['.'],
  finishes: { c: cream, t: 'brick:#b18764' },
  sizes: { J: [1.64, 2.08, 2], W: [1.86, 1.44, 3] },
  bands: [[2.91, 0.13, 'gault:#daceaa']],
}
const town: HomeChange = {
  wall: honey,
  cover: tile,
  crest: '#604e44',
  gutter: bronze,
  trim: '#e8e3d6',
  frame: '#efede5',
  overhang: 0.19,
  porch: 'hood',
  doorStyle: 'panel',
  glazing: 'top',
  door: 1.11,
  lower: [[0.69, 1.79, 3]],
  upperWindows: [
    [0.226, 1, 2],
    [0.683, 1.62, 2],
  ],
  heads: [2.15, 4.88],
  tall: [1.36, 1.41],
  garden: 'open',
  screen: false,
  drive: 'none',
  paving: 'block',
  bins: false,
  flatBacks: true,
}
const long: HomeChange = {
  upperWindows: [
    [0.21, 0.88, 1],
    [0.68, 1.56, 2, 4.91, 2.02],
  ],
  juliet: bronze,
}
const corner: HomeChange = {
  walls: {
    left: {
      lower: [[0.33, 1.26, 2]],
      upper: [
        [0.37, 1.26, 2],
        [0.72, 0.91, 1],
      ],
    },
  },
}
const end: HomeChange = { walls: { right: { upper: [[0.57, 1.22, 2]] } } }

export default {
  blocks: [
    // Railway side, with a higher projecting stair on each main wing. Use
    // the last bay of the long block for the drive on w11099376. It runs
    // just inside the northern party line at either end.
    [
      'w129783972',
      'gardenCourt',
      {
        ...courtyard,
        front: 2,
        floors: 5,
        eaves: 15.3,
        ridge: 17.3,
        walls: {
          0: ['n'],
          1: ['Jn', 'wn'],
          2: ['JgwJ', 'wDww'],
          3: ['wJ', 'ww'],
          4: ['n'],
          5: ['wJnw', 'wwnw'],
          6: ['nwWwwn'],
        },
        clad: { 1: ['c', '.'], 2: ['c..c', '....'], 3: ['c', '.'] },
      },
    ],
    [
      'w129783977',
      'gardenCourt',
      {
        ...courtyard,
        front: 2,
        floors: 5,
        eaves: 14.38,
        ridge: 17.8,
        walls: {
          0: ['nw'],
          1: ['nJ', 'nw'],
          2: ['WggW', 'wDww'],
          3: ['Jn', 'wn'],
          4: ['wJwW', 'wwwT'],
          6: ['WwnwWwnwWn', '.wnwWwnwWn'],
          7: ['...w'],
        },
        widths: { 4: [2.5, 2.65, 2.42, 3.99] },
        sizes: { ...courtyard.sizes, T: [3.56, 2.55, 1] },
        clad: { 1: ['c', '.'], 2: ['.cc.', '....'], 3: ['c', '.'] },
      },
    ],
    [
      'w129783982',
      'gardenCourt',
      {
        ...courtyard,
        front: 0,
        eaves: 8.6,
        ridge: 11.3,
        walls: { 0: ['wJwgwJw', 'wwwDwww'], 2: ['nwwWwwn'], 3: ['Jnw', 'wnw'] },
        clad: { 0: ['..ccc..', '.......'] },
      },
    ],
    // Two Ls facing the green. The deeper one backs onto the head of the
    // short service arm. Their common wall is left plain.
    [
      'w129783983',
      'gardenCourt',
      {
        ...courtyard,
        front: 2,
        eaves: 9.68,
        ridge: 12.6,
        walls: { 0: ['wnw'], 2: ['JwWwJw', 'wwWwww'], 3: ['wJwgJw', 'wwwDww'], 4: ['nwJ', 'nww'], 5: ['wn'] },
        clad: { 2: ['c...c.', '......'], 3: ['.c..c.', '......'] },
      },
    ],
    [
      'w129783976',
      'gardenCourt',
      {
        ...courtyard,
        front: 2,
        floors: 4,
        eaves: 12.67,
        ridge: 15.5,
        walls: {
          0: ['nww'],
          2: ['wJwWwJwJ', 'wwwWwwww'],
          3: ['.....n'],
          4: ['WngwJ', 'WnDww'],
          5: ['wJn', 'wwn'],
        },
        clad: { 2: ['.c...c.c', '........'], 4: ['..ccc', '.....'] },
      },
    ],
    // The bend and the south-facing walk, stepping down a floor in each
    // shorter wing. The last return overlooks Cromwell Road.
    [
      'w129783979',
      'gardenCourt',
      {
        ...courtyard,
        front: 2,
        floors: 4,
        eaves: 12.58,
        ridge: 15.4,
        walls: { 1: ['wnJw', 'wnww'], 2: ['WwgJwW', 'WwDwwW'], 3: ['wJJw', 'wwww'] },
        clad: { 2: ['..cc..', '......'], 3: ['.cc.', '....'] },
      },
    ],
    [
      'w129783984',
      'gardenCourt',
      {
        ...courtyard,
        front: 3,
        floors: 4,
        eaves: 12.33,
        ridge: 14.3,
        walls: { 1: ['ww....wn'], 3: ['wJwgwwJw', 'wwwDwwww'] },
        clad: { 3: ['cc....cc', '........'] },
      },
    ],
    [
      'w129783981',
      'gardenCourt',
      {
        ...courtyard,
        front: 3,
        eaves: 9.92,
        ridge: 12.1,
        walls: { 1: ['nwwn'], 3: ['JwgwJ', 'wwDww'] },
        clad: { 3: ['c...c', '.....'] },
      },
    ],
    [
      'w129783985',
      'gardenCourt',
      {
        ...courtyard,
        front: 1,
        eaves: 7.73,
        ridge: 9.93,
        ground: 2.72,
        bands: [[2.6, 0.1, 'gault:#daceaa']],
        walls: {
          0: ['n'],
          1: ['JwgW', 'wwDW'],
          2: ['wJwwJw', 'wwwwww'],
          3: ['wnJ', 'wnw'],
          5: ['wn'],
          7: ['w'],
        },
        clad: { 1: ['c..c', '....'], 2: ['.c..c.', '......'] },
      },
    ],
  ],
  homes: [
    // Fig 101 counts thirteen houses. Allow three broad fronts for the
    // undivided terrace at the eastern end to complement the ten individual
    // outlines. Heights estimated from the measured row facing the bend.
    {
      type: 'garageTown',
      ...town,
      ...long,
      road: 'w824240993',
      edge: 0,
      depth: 8.52,
      eaves: 7.8,
      ridge: 9.81,
      roof: 'hip',
      door: 1.36,
      lower: [[0.67, 2.12, 3]],
      homes: [
        [
          'w132630639',
          'LRL',
          {
            each: {
              0: { ...corner, paint: '#3b5155', garden: 'beds' },
              1: { paint: '#724b40', upper: cream, split: 2.67 },
              2: { ...end, paint: '#393e49', garden: 'beds' },
            },
          },
        ],
      ],
    },
    // West-facing mews on the service road. Keep the short aprons clear.
    {
      type: 'garageTown',
      ...town,
      road: 'w140713490',
      edge: 2,
      depth: 9.92,
      eaves: 7.71,
      ridge: 9.9,
      homes: [
        ['w1543219029', 'L', { ...corner, ...long, paint: '#3c5252' }],
        ['w1543219030', 'R', { paint: '#333c48', upper: cream, split: 2.6 }],
        ['w1543219031', 'L', { paint: '#683f37', upper: cream, split: 2.6 }],
        ['w129783973', 'R', { ...end, ...long, paint: '#374d40' }],
      ],
    },
    // North-facing run. Short paths lead between the planted edges.
    {
      type: 'garageTown',
      ...town,
      edge: 1,
      depth: 10.23,
      eaves: 7.89,
      ridge: 9.96,
      garden: 'beds',
      homes: [
        ['w129783978', 'L', { ...corner, paint: '#4d4a43', porch: 'canopy' }],
        ['w430755300', 'R', { ...long, paint: '#394948' }],
        ['w430755345', 'R', { paint: '#353d48', upper: cream, split: 2.65, garden: 'open' }],
        ['w430755370', 'L', { paint: '#6d423c', upper: cream, split: 2.65 }],
        ['w430755388', 'L', { ...long, paint: '#38403f', garden: 'open' }],
        ['w430755408', 'R', { ...end, paint: '#364c56', porch: 'canopy' }],
      ],
    },
  ],
} satisfies StreetStudy
