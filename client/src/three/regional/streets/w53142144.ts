import type { StreetStudy } from '../streetStudies'

// Small ancillary outlines between the Hills Road offices and the turning
// lane behind Emerald. OSM at b4224293. Only w210309412 and w1469447346
// have EA 11 December 2019 fits. The remaining low flat roofs, service
// openings, stock brick and grey metal are estimates. No use is inferred.
export default {
  blocks: [
    [
      'w210309412',
      'store',
      {
        front: 6,
        eaves: 3.3,
        ridge: 4.4,
        roof: 'gable',
        ridges: 'across',
        bars: [
          { edge: 7, deep: 6.7, more: [0.3, 0.3], ridges: 'along' },
          { edge: 3, deep: 3.6, eaves: 3.1, roof: 'flat' },
        ],
        cover: 'concrete:#685f54',
        wall: 'brick:#9e7157',
        door: '#424e49',
        walls: { 6: ['Ld'], 7: ['s.s'], 0: ['.s'] },
      },
    ],
    [
      'w1469447346',
      'store',
      {
        front: 4,
        eaves: 3.2,
        ridge: 4.2,
        roof: 'gable',
        wall: 'gault:#b9a47d',
        cover: 'slate:#636363',
        walls: { 4: ['LLd'], 0: ['ss'] },
      },
    ],
    [
      'w1469447347',
      'store',
      { front: 2, eaves: 2.64, wall: 'zinc:#888b85', cover: 'felt:#797974', walls: { 2: ['LdL'], 1: ['s'] } },
    ],
    [
      'w1469447348',
      'store',
      { front: 1, eaves: 2.58, wall: 'brick:#9b705b', cover: 'felt:#606059', walls: { 1: ['Ld'] } },
    ],
    [
      'w1469447350',
      'store',
      { front: 1, eaves: 2.69, wall: 'gault:#c4ad86', cover: 'felt:#666b6a', walls: { 1: ['LL'], 3: ['s'] } },
    ],
  ],
} satisfies StreetStudy
