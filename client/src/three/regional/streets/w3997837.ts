import type { StreetStudy } from '../streetStudies'

// Church Rate Walk. The 2011 appraisal, pp.45–46, records narrow paths,
// brick boundary walls and a low roofline along the lane.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
// OSM plans, EA 2022 heights except w206376726. Estimated hipped wings,
// brick finishes, window groups and doors. Keep the footpath unobstructed.
export default {
  blocks: [
    [
      'w206376726',
      'gardenCourt',
      {
        front: 8,
        eaves: 5.88,
        ridge: 8.13,
        floors: 2,
        wall: 'gault:#cab698',
        cover: 'slate:#4d565f',
        frame: '#eeeadd',
        door: '#323b4b',
        usual: ['wW', 'ww'],
        walls: { 1: ['Ww', 'Ww'], 8: ['www', 'wdw'] },
        gablets: [[8, 0.52, 2.67, 1.24]],
        paths: false,
      },
    ],
    [
      'w206376734',
      'gardenCourt',
      {
        front: 4,
        eaves: 5.3,
        ridge: 7,
        wall: 'gault:#bdac88',
        cover: 'plain:#80533e',
        roof: 'hip',
        floors: 2,
        glazing: 'bars',
        sill: '#eee5d5',
        lintel: 'render:#e4dac6',
        usual: ['wnw', 'www'],
        pitch: 3.68,
        door: '#355047',
        walls: { 4: ['wwn', 'wdw'], 5: ['wwwwW', 'wFwwW'] },
        stacks: [
          [1.22, 7.9, 3],
          [7.98, 14.1, 2],
        ],
      },
    ],
    [
      'w161910750',
      'courtFlats',
      {
        front: 8,
        eaves: 5.7,
        ridge: 7.6,
        floors: 2,
        roof: 'hip',
        wall: 'gault:#c7af82',
        cover: 'plain:#745244',
        door: '#415768',
        walls: { 1: ['WW', 'ww'], 3: ['W', 'W'], 6: ['wW', 'wn'], 8: ['wn', 'wD'] },
        usual: ['wwW', 'wsw'],
        pitch: 3.88,
        bands: [[2.83, 0.15, 'brick:#a6553c']],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
