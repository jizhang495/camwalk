import type { StreetStudy } from '../streetStudies'

// Berrylands, just off Birch Close. Three storeys behind the tall
// hedge. The paired garage doors face the flats across w4047752.
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
// The service-side entrance and the number of doors further along
// the row are estimates. Keep the blank long wall to Birch Close.
const reveal = { deep: 0.132, sill: 0.049 }
const brick = 'gault:#a38d71'
const ivory = '#eeeae2'

export default {
  blocks: [
    [
      'w176640986',
      'councilFlats',
      {
        front: 2,
        roof: 'flat',
        cover: 'felt:#726968',
        overhang: 0.091,
        eaves: 8.134,
        ridge: 8.134,
        parapet: 0.225,
        floors: 3,
        wall: brick,
        trim: ivory,
        frame: ivory,
        gutter: ivory,
        sill: '#95775f',
        glazing: 'top',
        bands: [[7.698, 0.436, 'board:#e7e7de']],
        walls: { 0: ['nWWn.nW'], 1: ['.nn.'], 2: ['wWgWw', 'wWDWw'], 3: ['nn'] },
        sizes: { W: [2.275, 1.983, 3], w: [1.512, 1.334, 2], n: [0.913, 1.093, 1] },
        widths: { 0: [1.375, 2.839, 2.795, 1.502, 1.811, 1.763, 3.394], 1: [4.201, 2.874, 3.102, 2.197] },
        recesses: { 0: reveal, 1: reveal, 2: reveal, 3: reveal },
        head: 2.317,
        clad: { 0: ['....a..'] },
        finishes: { a: 'gault:#846f5a' },
        paths: false,
        door: '#515c65',
      },
    ],
    [
      'w877217175',
      'store',
      {
        front: 0,
        eaves: 2.449,
        wall: brick,
        cover: 'felt:#656469',
        trim: '#918778',
        gutter: '#655f56',
        walls: { 0: ['GG'], 1: ['.'], 2: ['.'], 3: ['GGGGGGGGGG.'] },
        garageDoor: '#4e6472',
        sizes: { G: [2.195, 2.024, 1] },
        widths: { 3: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.87] },
      },
    ],
  ],
} satisfies StreetStudy
