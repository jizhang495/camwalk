import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Perry Court, the southern close off Clerk Maxwell Road. The cul-de-sac
// fronts, yellow brick and red dressings follow Bidwells' 26 September 2013
// appraisal of the Wilberforce Road fields, §§4.56–57 and plate 13.
// https://files.cambridge.gov.uk/public/ldf/draft_submission/reps/27257d%20Email.pdf#page=22
// The 2021 Savills particulars show a tiled cross gable and cream windows.
// https://assets.savills.com/properties/GBCARSCAS210034/CAS210034_CAS21000869.PDF
// OSM outlines and local EA height ranges at b4224293, December 2026. Take
// the 5.6–6.2 m wall returns on 244, 247, 251, 253 and 275 over their
// conflicting one-storey tags. The pitches, garages within the houses,
// opening groups, paths, door colours and assignments to plots are estimates.
// All the doors turn into the close, even at the cycleway and fields.
const house: BlockOptions = {
  floors: 2,
  wall: 'gault:#c6ad85',
  cover: 'concrete:#68524a',
  lintel: 'brick:#985641',
  bands: [
    [0.22, 0.15, 'brick:#92503b'],
    [2.75, 0.15, 'brick:#a45d44'],
  ],
  frame: '#f3efe4',
  trim: '#ece7de',
  gutter: '#48443f',
  crest: '#795948',
  glazing: 'top',
  sill: '#b88f72',
  garageDoor: '#e7dfce',
  door: '#405751',
  canopy: 'gable',
  arch: false,
  gablePosts: false,
  pitch: 3.35,
  overhang: 0.24,
  sizes: { w: [1.4, 1.3, 2], W: [2.04, 1.35, 3], G: [2.31, 2.15, 1] },
  usual: ['ws', 'w.'],
  mitrePaths: true,
}
const garage: BlockOptions = {
  wall: 'gault:#c3a87d',
  roof: 'gable',
  cover: 'concrete:#63514b',
  crest: '#75584a',
  front: 0,
  trim: '#e7e2d5',
  garageDoor: '#e0dccc',
  overhang: 0.1,
  bands: [[0.21, 0.15, 'brick:#91513b']],
  usual: ['.'],
}

export default {
  blocks: [
    // East arm beyond the block-paved fork w1262957103.
    [
      'w169850244',
      'courtFlats',
      {
        ...house,
        front: 0,
        eaves: 6,
        ridge: 8.6,
        door: '#323c46',
        walls: { 0: ['wWnww', 'wWdGG'], 2: ['wwWww', 'WwFwW'], 3: ['.sw', 'wnW'] },
        gablets: [[0, 0.3, 4.25, 1.85]],
        stacks: [[2, 4.25, 2]],
      },
    ],
    [
      'w169850251',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 5,
        eaves: 5.8,
        ridge: 8.1,
        walls: { 5: ['wnwW', 'GdWW'], 0: ['w.s', 'ww.'], 1: ['wwW', 'WwF'] },
        widths: { 5: [1.24, 0.85, 1, 1.35] },
        door: '#683b36',
        gablets: [[5, 0.84, 3.8, 1.8]],
      },
    ],
    [
      'w169850255',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 3,
        eaves: 5.2,
        ridge: 8.1,
        roof: 'hip',
        wall: 'gault:#ccb48b',
        walls: { 3: ['wwnww', 'GGdwW'], 1: ['WwwW', 'WwFw'] },
        canopy: 'hood',
      },
    ],
    [
      'w169850271',
      'courtFlats',
      {
        ...house,
        front: 3,
        eaves: 5.5,
        ridge: 8.1,
        walls: { 3: ['Wwnww', 'WwdGG'], 1: ['wWww', 'WFww'] },
        door: '#37475e',
        roofLights: 4.1,
        gablets: [[3, 0.15, 3.85, 1.65]],
      },
    ],
    [
      'w169850284',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 5,
        eaves: 5.8,
        ridge: 8,
        wall: 'gault:#bc9f76',
        walls: { 5: ['wn', 'Wd'], 1: ['wW', 'wW'], 3: ['wWww', 'WFwW'], 4: ['.ws', 'w.s'] },
        roof: 'hip',
        canopy: 'hood',
        door: '#5b4037',
      },
    ],
    [
      'w169850246',
      'courtFlats',
      {
        ...house,
        front: 2,
        eaves: 5.8,
        ridge: 8,
        walls: { 2: ['wsw', 'Wdw'], 4: ['wW', 'WW'], 0: ['wwWw', 'WwFW'] },
        gablets: [[4, 0.5, 4.1, 1.7]],
        door: '#385145',
      },
    ],
    [
      'w169850242',
      'courtFlats',
      {
        ...house,
        front: 4,
        eaves: 6,
        ridge: 8.4,
        walls: { 4: ['wwnww', 'GGdwW'], 0: ['wWwww', 'wwWFW'], 5: ['sww', 'wW.'] },
        gablets: [[4, 0.86, 3.65, 1.7]],
        door: '#484640',
        stacks: [[8.8, 4.35, 2]],
      },
    ],

    // South arm, from the bend on w1262957102 to the hammerhead w1262957100.
    [
      'w169850253',
      'courtFlats',
      {
        ...house,
        front: 0,
        eaves: 6.2,
        ridge: 8.4,
        walls: { 0: ['Wwnww', 'WwdGG'], 2: ['www', 'wFW'], 5: ['wW.s', 'WW..'] },
        gablets: [[0, 0.13, 3.75, 1.7]],
        door: '#6c3831',
        wall: 'gault:#cbb38a',
      },
    ],
    [
      'w169850259',
      'courtFlats',
      {
        ...house,
        front: 4,
        eaves: 5.9,
        ridge: 8.5,
        walls: { 4: ['wwnwW', 'GGdwW'], 2: ['wWwwwW', 'wwWwFW'], 0: ['wn', 'Ww'] },
        door: '#364653',
        gablets: [[4, 0.87, 3.9, 1.8]],
        roofLights: 4.6,
      },
    ],
    [
      'w169850247',
      'courtFlats',
      {
        ...house,
        front: 0,
        eaves: 5.6,
        ridge: 8,
        walls: { 0: ['WwnW', 'WWdW'], 2: ['wWww', 'wFWw'], 3: ['nw', 'Ww'] },
        roof: 'hip',
        canopy: 'hood',
        door: '#2e3836',
        stacks: [[8.2, 4.4, 2]],
      },
    ],
    [
      'w169850275',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 5,
        eaves: 5.8,
        ridge: 8.1,
        walls: { 5: ['Wwnw', 'WWdW'], 3: ['wWw', 'WFw'], 6: ['sw.', 'w.w'] },
        wall: 'gault:#bca584',
        gablets: [[5, 0.14, 3.5, 1.6]],
        door: '#615048',
      },
    ],
    [
      'w169850262',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 1,
        eaves: 6,
        ridge: 8.2,
        walls: { 1: ['wwnW', 'WwdW'], 3: ['Wwww', 'WFwW'] },
        door: '#433348',
        roof: 'hip',
        stacks: [[4.6, 4.2, 2]],
      },
    ],
    [
      'w169850241',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 1,
        eaves: 5.9,
        ridge: 8.2,
        walls: { 1: ['wwnwW', 'GGdwW'], 3: ['wwWw', 'WwFW'] },
        door: '#334855',
        wall: 'gault:#ccb68f',
        gablets: [[1, 0.86, 3.7, 1.7]],
      },
    ],
    [
      'w169850266',
      'courtFlats',
      {
        ...house,
        paths: false,
        front: 1,
        eaves: 5.9,
        ridge: 8.1,
        walls: { 1: ['Wnww', 'WdGG'], 3: ['wWww', 'WFww'] },
        door: '#495340',
        roof: 'hip',
        canopy: 'hood',
      },
    ],

    // Back-to-back garage pairs in the two end courts. Keep the shared
    // walls blind. 256 borrows the surveyed roof of 7098 beside it.
    ['w169850254', 'store', { ...garage, eaves: 3.1, ridge: 4.1, walls: { 0: ['GG'] } }],
    ['w1262957099', 'store', { ...garage, eaves: 3, ridge: 4.4, walls: { 0: ['GG'] } }],
    ['w169850256', 'store', { ...garage, front: 2, eaves: 3, ridge: 4.4, walls: { 2: ['GG'] } }],
    ['w1262957098', 'store', { ...garage, front: 2, eaves: 3, ridge: 4.4, walls: { 2: ['GG'] } }],

    // Unnamed outbuilding on the far side of the field access w1563191632.
    // The 2013 assessment shows a maintenance garage in this vicinity.
    // No height return here. The use, green doors and low profile are inferred.
    [
      'w23442036',
      'store',
      {
        front: 1,
        eaves: 3.4,
        ridge: 4.9,
        roof: 'gable',
        wall: 'brick:#98745b',
        cover: 'zinc:#727873',
        garageDoor: '#4d6259',
        door: '#586963',
        walls: { 1: ['LGGGGL'], 0: ['ss'], 3: ['s.s.s.s'] },
      },
    ],
  ],
} satisfies StreetStudy
