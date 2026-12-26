import type { StreetStudy } from '../streetStudies'

// Pinehurst. The 2011 West Cambridge appraisal records the two garden
// courts of the 1930s and later blocks of the 1980s. Keep the deep lawns
// clear. The two taller outlines stand on either side of the drive.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
// Four floors beneath the surveyed EA rooflines. Stair heads, entries,
// sashes, small service lights, brick shade and tile colours inferred.
export default {
  blocks: [
    [
      'w148617076',
      'gardenCourt',
      {
        front: 11,
        floors: 4,
        eaves: 12.3,
        ridge: 15.8,
        wall: 'brick:#9b634b',
        cover: 'plain:#6c4c40',
        frame: '#efeadf',
        glazing: 'bars',
        usual: ['w'],
        walls: {
          11: ['wWwwWwwwwWwwWw'],
          1: ['wwn'],
          3: ['wgw', 'wDw'],
          5: ['wWWw'],
          7: ['wgw', 'wDw'],
          9: ['nww'],
          0: ['wWw'],
          10: ['wWw'],
        },
        bars: [
          { at: [0, 44.65, 0, 9] },
          { at: [7.4, 15.96, 4.1, 17.08], ridges: 'across' },
          { at: [27.97, 35.98, 4.03, 16.4], ridges: 'across' },
        ],
        bands: [
          [0.76, 0.17, 'brick:#824632'],
          [12, 0.14, 'painted:#dfd9c6'],
        ],
        stacks: [
          [6.55, 4.45, 4],
          [18.29, 4.45, 4],
          [26.4, 4.45, 4],
          [37.2, 4.45, 4],
        ],
        door: '#48534d',
        paths: false,
      },
    ],
    [
      'w148617077',
      'gardenCourt',
      {
        front: 14,
        floors: 4,
        eaves: 11.3,
        ridge: 14.3,
        wall: 'brick:#a16c52',
        cover: 'plain:#70514a',
        frame: '#eae7dc',
        glazing: 'top',
        usual: ['w'],
        walls: {
          1: ['wwgw', 'wwDw'],
          2: ['wnw'],
          5: ['wnw'],
          6: ['wgw', 'wDw'],
          9: ['wWw'],
          11: ['wnw'],
          14: ['WwwWwwW'],
          15: ['www'],
        },
        bars: [
          { at: [0, 21.9, 0, 12.7] },
          { at: [-4.97, 5.64, 3.6, 12.85] },
          { at: [1.67, 13.6, 8.5, 23.46], ridges: 'across' },
          { at: [2.9, 13.17, 20.95, 28.97] },
          { at: [12.74, 24.59, 10.8, 22.99] },
        ],
        bands: [
          [0.76, 0.19, 'brick:#864e36'],
          [11, 0.14, 'painted:#dfd9c6'],
        ],
        stacks: [
          [5.9, 6.19, 4],
          [16.76, 6.19, 4],
          [7.58, 20.03, 4],
        ],
        door: '#3a554a',
        paths: false,
      },
    ],
    // Compact house on the south side of the drive. No survey height here.
    [
      'w148617114',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        eaves: 5.65,
        ridge: 8.2,
        wall: 'brick:#a86b53',
        cover: 'plain:#755449',
        walls: { 1: ['wWw', 'dwW'], 3: ['www'], 2: ['nw'], 0: ['ww'] },
        door: '#3c5651',
        usual: ['.'],
        stacks: [[7.49, 4.1, 3]],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
