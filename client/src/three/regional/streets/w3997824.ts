import type { StreetStudy } from '../streetStudies'

// Small buildings north of the Pinehurst junction. The southern cottage
// stands on the drive. Leave its narrow verge open. EA composite for
// eaves and ridge. Tile and casement style estimated from the late 19th
// century houses in the 2011 West Cambridge Conservation Area Appraisal.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
export default {
  blocks: [
    [
      'w373906421',
      'gardenCourt',
      {
        front: 5,
        floors: 2,
        eaves: 4.7,
        ridge: 7,
        roof: 'gable',
        cover: 'plain:#794c3e',
        wall: 'brick:#af694d',
        glazing: 'bars',
        usual: ['.'],
        walls: { 5: ['wwww', 'wdww'], 4: ['nw'], 3: ['ww'], 0: ['w'] },
        gablets: [[5, 0.68, 3.39, 1.86]],
        stacks: [[2.38, 3.8, 3]],
        door: '#3a5044',
        paths: false,
      },
    ],
    [
      'w1302861035',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        eaves: 5.8,
        ridge: 7.1,
        cover: 'concrete:#62504b',
        wall: 'brick:#ac755c',
        glazing: 'top',
        usual: ['.'],
        walls: { 1: ['wWw', 'dWw'], 3: ['wnww'], 2: ['ww'], 5: ['n'] },
        door: '#4d574c',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
