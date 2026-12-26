import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// The Lawns. OSM at b4224293, December 2026, and the EA regional height
// ranges give eight detached houses with stepped plans. The wall returns
// (6.4 and 5.6 m) for 238 and 260 suggest two storeys despite their tags.
// Bidwells' landscape appraisal of 26 September 2013 describes the brickwork,
// orientation, detached plots and planting of both this and Perry Court.
// https://files.cambridge.gov.uk/public/ldf/draft_submission/reps/27257d%20Email.pdf#page=22
// The lower garage wings, window groups, roof directions, chimneys, drives,
// and paint are estimates. Use the faces towards the two turning heads.
const buff: BlockOptions = {
  floors: 2,
  wall: 'gault:#c6ad85',
  cover: 'concrete:#68524a',
  lintel: 'brick:#97543f',
  bands: [
    [0.2, 0.16, 'brick:#93533b'],
    [2.81, 0.15, 'brick:#a05d42'],
  ],
  door: '#3a4e4a',
  garageDoor: '#dfddd0',
  trim: '#ede9dc',
  frame: '#f3efe7',
  gutter: '#4d4840',
  sill: '#b08069',
  crest: '#806452',
  glazing: 'top',
  pitch: 3.7,
  usual: ['ws', 'w.'],
  canopy: 'gable',
  overhang: 0.24,
  arch: false,
  gablePosts: false,
  sizes: { w: [1.42, 1.31, 2], W: [2.04, 1.35, 3], G: [2.28, 2.12, 1] },
  mitrePaths: true,
}
export default {
  blocks: [
    // The entry from Clerk Maxwell Road and the short eastern spur.
    [
      'w169850238',
      'courtFlats',
      {
        ...buff,
        front: 4,
        eaves: 6.4,
        ridge: 9,
        walls: { 4: ['Wnw', 'WdW'], 1: ['ws', 'G.'], 0: ['wWww', 'WFwW'], 5: ['ws.', 'w.w'] },
        gablets: [[4, 0.18, 3.05, 1.6]],
        door: '#5f4539',
        stacks: [[4.7, 6, 2]],
      },
    ],
    [
      'w169850260',
      'courtFlats',
      {
        ...buff,
        front: 1,
        eaves: 5.6,
        ridge: 7,
        wall: 'gault:#c4a980',
        walls: { 1: ['wnW', 'wdW'], 2: ['wW', 'wW'], 6: ['ws.w', 'w.wW'], 7: ['w.', 'wG'] },
        canopy: 'hood',
        roof: 'hip',
        door: '#344458',
      },
    ],
    [
      'w169850276',
      'courtFlats',
      {
        ...buff,
        front: 4,
        eaves: 5.8,
        ridge: 7.9,
        walls: { 4: ['nw', 'dW'], 2: ['ww', 'GG'], 5: ['Wwww', 'WwFW'], 0: ['w.ws', 'ww..'] },
        door: '#4c4853',
        gablets: [[4, 0.63, 3.72, 1.65]],
        stacks: [[3.2, 7.1, 2]],
      },
    ],
    [
      'w169850285',
      'courtFlats',
      {
        ...buff,
        front: 3,
        eaves: 5.9,
        ridge: 8,
        wall: 'gault:#cdb690',
        walls: { 3: ['Wnww', 'WdGG'], 2: ['www', 'w.w'], 1: ['wWw', 'WFw'] },
        gablets: [[3, 0.14, 3.58, 1.6]],
        door: '#41454c',
      },
    ],

    // Southern fan, w3997923. The gables go over the projecting returns.
    [
      'w169850274',
      'courtFlats',
      {
        ...buff,
        paths: false,
        front: 4,
        eaves: 5.9,
        ridge: 8,
        walls: { 4: ['ww', 'Wd'], 2: ['wn', 'Gw'], 0: ['wwWw', 'wWFW'], 5: ['s.w', 'ww.'] },
        gablets: [[4, 0.35, 3.75, 1.7]],
        door: '#6d4334',
      },
    ],
    [
      'w169850269',
      'courtFlats',
      {
        ...buff,
        paths: false,
        front: 3,
        eaves: 6,
        ridge: 8,
        walls: { 3: ['wn', 'Wd'], 1: ['ww', 'GG'], 5: ['wWww', 'WFwW'], 0: ['s.w', 'w.w'] },
        door: '#2c4455',
        gablets: [[3, 0.46, 4.2, 1.85]],
      },
    ],
    [
      'w169850281',
      'courtFlats',
      {
        ...buff,
        front: 3,
        eaves: 6,
        ridge: 8,
        walls: { 3: ['ww', 'dW'], 1: ['Ww', 'Ww'], 0: ['wws', 'W.w'], 5: ['WwwW', 'WFww'] },
        door: '#504f41',
        wall: 'gault:#bea77c',
        gablets: [[1, 0.46, 4.3, 1.75]],
      },
    ],
    [
      'w169850286',
      'courtFlats',
      {
        ...buff,
        front: 3,
        eaves: 6.1,
        ridge: 8,
        walls: { 3: ['wn', 'Wd'], 1: ['w', 'G'], 0: ['wsw', 'w.w'], 5: ['wWWw', 'wFWw'] },
        roof: 'hip',
        door: '#554740',
        canopy: 'hood',
        stacks: [[3.7, 6, 2]],
      },
    ],
  ],
} satisfies StreetStudy
