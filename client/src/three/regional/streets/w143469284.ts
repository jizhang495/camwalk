import type { StreetStudy } from '../streetStudies'

// Mill approach. Low range behind the Newnham Road fronts, with the
// short north end facing the Mill Pit. The 2013 Newnham Croft appraisal
// documents the mixed domestic and converted buildings in this triangle.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf
// OSM plan and EA 2022 eaves. Estimated gables, service entrances, glazing
// and finishes. No occupier is inferred from the shape of the yards.
export default {
  blocks: [
    [
      'w143469323',
      'courtFlats',
      {
        front: 3,
        eaves: 6,
        ridge: 7.5,
        floors: 2,
        wall: 'gault:#cabb9b',
        cover: 'slate:#4d565f',
        roof: 'gable',
        glazing: 'bars',
        sill: '#eee5d5',
        lintel: 'render:#e4dac6',
        usual: ['wsw', 'www'],
        pitch: 3.25,
        ridges: 'along',
        walls: { 3: ['wwwnw', 'dwWwd'] },
        stacks: [
          [2.93, 2.81, 2],
          [15.12, 2.81, 3],
        ],
        bands: [[2.98, 0.12, 'render:#e4dac6']],
        door: '#355047',
        paths: false,
      },
    ],
    [
      'w143469320',
      'courtFlats',
      {
        front: 0,
        eaves: 5.5,
        ridge: 6.8,
        floors: 2,
        wall: 'brick:#af6f4d',
        cover: 'slate:#596169',
        roof: 'hip',
        glazing: 'bars',
        sill: '#eee5d5',
        lintel: 'render:#e4dac6',
        usual: ['wsw', 'www'],
        pitch: 3.25,
        door: '#673839',
        walls: { 0: ['wnw', 'wdw'], 1: ['wwsw', 'wWwF'] },
        bands: [[2.66, 0.09, 'gault:#d2be96']],
        stacks: [[1.28, 5.67, 2]],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
