import type { StreetStudy } from '../streetStudies'

// North-facing service entrance on the eastern side of Church Rate Walk.
// OSM setbacks and EA 2022 eaves. The stair, rear bays, dormer positions
// and material colours are estimates.
export default {
  blocks: [
    [
      'w161910753',
      'gardenCourt',
      {
        front: 9,
        eaves: 6.1,
        ridge: 8.4,
        floors: 2,
        wall: 'gault:#caba96',
        door: '#355047',
        cover: 'slate:#63666a',
        walls: { 1: ['WJC', 'WwC'], 7: ['ww', 'WW'], 9: ['Wn', 'WD'], 10: ['wWw', 'www'] },
        usual: ['wn', 'ww'],
        bay: [2.66, 0.65],
        dormers: [5.8, 0.98, 1.12],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
