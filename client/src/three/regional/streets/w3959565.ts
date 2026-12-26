import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Winstanley Court, looking in from Cromwell Road. The December 2015
// draft Ridgeons SPD §2.8.4 and fig 91 place the four-storey section
// along the railway and show buff brick, slates, gables and internal
// entrances.
// https://www.cambridge.gov.uk/media/2458/ridgeons_site_cromwell_road_spdv2.pdf#page=46
// Red courses and small gables follow the kit's 2014 estate reference.
// https://www.geograph.org.uk/photo/3991022
// December 2026 OSM footway ends set the door positions and the split
// at the drive. EA 1 m ranges (flight date unknown) guide the connected
// ridges. Windows, gable spans, tint and exact drive opening are estimates.
const red = 'brick:#a46048'
const court: BlockOptions = {
  wall: 'gault:#c8b389',
  cover: 'slate:#62666a',
  crest: '#55585a',
  glazing: 'top',
  lintel: red,
  trim: '#e6e4dc',
  sill: '#dbd9cb',
  door: '#424d54',
  frame: '#f1f0e9',
  canopy: 'gable',
  overhang: 0.23,
  usual: ['.'],
  ridges: 'along',
  pitch: 3.12,
}
const rail: BlockOptions = {
  ...court,
  floors: 4,
  front: 0,
  eaves: 11.69,
  ridge: 14.08,
  bands: [
    [2.87, 0.14, red],
    [5.79, 0.14, red],
    [8.7, 0.15, red],
  ],
  sizes: { w: [1.34, 1.39, 2], W: [1.96, 1.43, 3], T: [3.9, 2.67, 1] },
}

export default {
  blocks: [
    // Railway walk, north to south. The first stair is on the return
    // beside the wide gable. The other entrances line up with the four
    // spurs w1007077598–w1007077601.
    [
      'w132630018',
      'courtFlats',
      {
        ...rail,
        front: 6,
        walls: { 0: ['n'], 1: ['w', 'D'], 2: ['WwW'], 3: ['n'], 4: ['w'], 5: ['.nWn.', 'wWnww'], 6: ['wWwwW'] },
        gablets: [[2, 0.5, 7.8, 1.8]],
      },
    ],
    [
      'w1007077616',
      'courtFlats',
      { ...rail, walls: { 0: ['wWwW', 'DWwW'], 2: ['WwwW'] }, widths: { 0: [3.86, 2.6, 1.87, 2.52] } },
    ],
    [
      'w1007077617',
      'courtFlats',
      {
        ...rail,
        walls: { 0: ['wnWw', 'wDWw'], 2: ['wnWw'] },
        widths: { 0: [2.08, 2.38, 2.8, 2.1] },
        gablets: [[0, 0.35, 4.8, 1.34]],
      },
    ],
    // w1007077612 follows the common wall. Keep the passage just south
    // of the join, with a clear opening right through to the service lane.
    [
      'w132630030',
      'courtFlats',
      {
        ...rail,
        walls: { 0: ['WwwnW', 'WwDnT'], 2: ['WwnwW', '.wnwW'] },
        widths: { 0: [2.76, 2.16, 2.42, 1.07, 4.35], 2: [4.35, 1.99, 1.64, 2.1, 2.68] },
      },
    ],
    [
      'w132630016',
      'courtFlats',
      {
        ...rail,
        walls: { 0: ['WnwW', 'WDwW'], 2: ['Wwwn'], 3: ['.n..', 'nWWn'] },
        widths: { 0: [3.03, 2.44, 2.29, 3.07] },
        gablets: [[0, 0.39, 4.74, 1.34]],
      },
    ],
    // Shorter eastern wings. The two-storey head is mapped separately
    // and has two very short entrances, w1007077594 and w1007077595.
    [
      'w132630015',
      'courtFlats',
      {
        ...court,
        front: 3,
        floors: 2,
        eaves: 6.2,
        ridge: 8.7,
        bands: [[3.05, 0.14, red]],
        walls: { 0: ['n'], 1: ['w'], 2: ['w'], 3: ['WwnwWw', 'WDnDWw'], 4: ['wn'] },
        widths: { 3: [2.7, 2.74, 1.02, 2.32, 2.36, 2.44] },
        gablets: [[3, 0.3, 4.12, 1.24]],
      },
    ],
    [
      'w132630031',
      'courtFlats',
      {
        ...court,
        front: 2,
        eaves: 8.92,
        ridge: 11.57,
        walls: { 0: ['Wnw'], 2: ['WwwWwW'], 4: ['n'], 5: ['w'], 6: ['Wnw'], 7: ['w', 'D'] },
        gablets: [
          [6, 0.5, 6.84, 1.58],
          [2, 0.78, 4.1, 1.2],
        ],
      },
    ],
    [
      'w132630013',
      'courtFlats',
      {
        ...court,
        front: 2,
        eaves: 8.87,
        ridge: 11.53,
        walls: { 0: ['wWWww'], 2: ['WwnwW', 'WwDwW'], 3: ['.n..', 'wWnw'] },
        gablets: [
          [2, 0.5, 4.38, 1.38],
          [0, 0.22, 4.1, 1.2],
        ],
      },
    ],
  ],
} satisfies StreetStudy
