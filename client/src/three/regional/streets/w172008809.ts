import type { StreetStudy } from '../streetStudies'

// The drive of Parkside College. The long low block in the north-west corner of its grounds
// stands at 3.3 m in the 2022 height survey. No photograph shows it, so its brick, windows
// and doors are estimates.
export default {
  blocks: [
    [
      'w171463862',
      'store',
      {
        front: 0,
        eaves: 3.3,
        wall: 'brick:#a78a76',
        cover: 'felt:#7a766f',
        trim: '#e4e2da',
        gutter: '#3a3835',
        walls: { 0: ['wwdww'], 1: ['w'], 2: ['w'], 3: ['www'], 4: ['wwwwww'], 5: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
