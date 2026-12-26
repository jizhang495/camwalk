import type { StreetStudy } from '../streetStudies'

// King's College School. No. 50 on Grange Road has two storeys under
// varied gables, turrets and an attic, described in the 2011 West
// Cambridge appraisal, p 31. Its road front and the angled return are
// separate ranges. Classroom wings follow the map and EA roof heights.
// Window rhythm, gable positions and turret heights are estimates.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
export default {
  blocks: [
    [
      'w147988685',
      'gardenCourt',
      {
        front: 17,
        floors: 2,
        eaves: 7.34,
        ridge: 11.36,
        wall: 'brick:#aa654e',
        cover: 'plain:#70463b',
        glazing: 'bars',
        frame: '#eee2ce',
        lintel: 'brick:#be7750',
        door: '#42413c',
        canopy: 'gable',
        usual: ['w'],
        walls: {
          17: ['WwwwWwwwwWw', 'WwwwWwDwwWw'],
          18: ['wnw'],
          3: ['wwwww'],
          5: ['www'],
          10: ['wwwwww'],
          15: ['wwwwWww'],
        },
        bars: [
          { at: [-0.37, 36.7, 0, 11.11], roof: 'gable' },
          { at: [21.98, 34.94, 7.85, 15.92], ridge: 9.81 },
          { edge: 3, deep: 11.35, more: [1.85, 13.22] },
          { edge: 5, deep: 10.95 },
          { turret: [24.76, 11.87, 2.83], sides: 8, ridge: 12.93 },
          { turret: [31.7, 39.3, 3.3], sides: 8, ridge: 12.34 },
        ],
        gablets: [
          [17, 0.115, 6, 3.2],
          [17, 0.589, 4.7, 3.54],
          [17, 0.856, 5.7, 2.98],
          [15, 0.5, 4.55, 2.84],
        ],
        gablePosts: true,
        stacks: [
          [7.58, 5.32, 4],
          [25.5, 5.36, 4],
          [35.6, 24.57, 3],
        ],
        paths: false,
      },
    ],
    [
      'w133762420',
      'gardenCourt',
      {
        front: 2,
        floors: 2,
        eaves: 7.3,
        ridge: 11.1,
        wall: 'brick:#aa7157',
        cover: 'plain:#745447',
        pitch: 3.5,
        usual: ['w'],
        glazing: 'top',
        frame: '#efeadf',
        walls: {
          2: ['WWWwwwwWWW', 'WWWwDwwWWW'],
          5: ['wWWW'],
          7: ['wwwWWW'],
          12: ['wwWww'],
          13: ['wwwwww', 'wwwwDw'],
          15: ['wwWWW'],
        },
        bars: [
          { at: [0, 41.5, 0, 12.18] },
          { at: [-8.1, 0.2, -10.31, 7.78] },
          { at: [32.63, 41.45, -8.15, 7.83], ridge: 10.38 },
          { at: [5.27, 22.74, 6.3, 27.87] },
          { at: [22, 31, 11, 19.54] },
          { at: [28.86, 40.13, 0, 26.81] },
        ],
        gablets: [
          [2, 0.165, 6.25, 3],
          [2, 0.845, 6.25, 3],
        ],
        door: '#405668',
        paths: false,
      },
    ],
    [
      'w133762444',
      'store',
      {
        front: 0,
        eaves: 3.1,
        ridge: 4.4,
        roof: 'gable',
        wall: 'brick:#b57856',
        cover: 'plain:#71483c',
        walls: { 0: ['WWdWW'], 1: ['ww'], 2: ['wWWw'] },
        door: '#435260',
        paths: false,
      },
    ],
    [
      'w133762458',
      'store',
      {
        front: 5,
        eaves: 3.32,
        ridge: 4.65,
        roof: 'hip',
        wall: 'board:#926f53',
        cover: 'slate:#636262',
        walls: { 5: ['wDw'], 0: ['WW'], 4: ['ww'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
