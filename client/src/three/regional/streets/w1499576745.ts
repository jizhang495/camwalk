import type { StreetStudy } from '../streetStudies'

// Garden buildings behind Derby Road. No EA 1 m samples on these small
// outlines. The east ends of the northern plots look into private gardens.
// The three southern stores have a short end on the service side. Heights,
// windows, construction and garage uses are estimates from the plans.
// Keep all door leaves and parking inside the plots and off the track.
const felt = 'felt:#555552'
const stock = 'gault:#b19e7c'
export default {
  blocks: [
    // Northern group, from the end of the lane towards the short return.
    [
      'w1378825760',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 2.28,
        ridge: 3.23,
        cover: 'concrete:#62574f',
        wall: stock,
        walls: { 0: ['Ld'], 3: ['.ss.'] },
        door: '#4d5652',
      },
    ],
    [
      'w1378825762',
      'store',
      { front: 0, eaves: 2.1, ridge: 2.1, cover: felt, wall: 'plank:#775c41', street: ['d'], door: '#62533f' },
    ],
    [
      'w1378825761',
      'store',
      {
        front: 0,
        eaves: 2.24,
        ridge: 2.85,
        roof: 'mono',
        ridges: 'along',
        cover: 'zinc:#777e7c',
        wall: 'board:#798071',
        walls: { 0: ['wd'], 3: ['.s.s'] },
        door: '#4e5953',
      },
    ],
    [
      'w1378825763',
      'store',
      {
        front: 0,
        eaves: 2.06,
        ridge: 2.53,
        roof: 'gable',
        ridges: 'across',
        cover: felt,
        wall: 'plank:#816447',
        street: ['d'],
        door: '#594736',
      },
    ],
    [
      'w1378825766',
      'store',
      {
        front: 0,
        eaves: 2.51,
        ridge: 2.51,
        cover: felt,
        wall: 'board:#596057',
        walls: { 0: ['Wd'], 3: ['.s'] },
        frame: '#bfb9a6',
        door: '#414c47',
      },
    ],
    [
      'w1378825767',
      'store',
      {
        front: 0,
        eaves: 2.18,
        ridge: 2.66,
        roof: 'gable',
        ridges: 'across',
        cover: felt,
        wall: 'plank:#856950',
        street: ['L'],
        door: '#695642',
      },
    ],
    [
      'w1378825765',
      'store',
      {
        front: 0,
        eaves: 2.03,
        ridge: 2.03,
        wall: 'plank:#65503d',
        cover: felt,
        street: ['d.'],
        door: '#79624c',
      },
    ],
    [
      'w1378825764',
      'store',
      {
        front: 0,
        eaves: 2.27,
        ridge: 2.92,
        roof: 'gable',
        ridges: 'across',
        cover: 'plain:#735446',
        wall: stock,
        street: ['ds'],
        door: '#465449',
      },
    ],
    // South of the track. The wider plot has a double opening, the narrowest
    // one has boarded doors and high-level light from the garden end.
    [
      'w1499576747',
      'store',
      {
        front: 1,
        eaves: 2.37,
        ridge: 2.37,
        wall: 'brick:#9d715c',
        cover: felt,
        walls: { 1: ['G'], 3: ['sd'] },
        garageDoor: '#586859',
        door: '#625448',
      },
    ],
    [
      'w1499576748',
      'store',
      {
        front: 1,
        eaves: 2.31,
        ridge: 2.94,
        roof: 'gable',
        ridges: 'across',
        wall: 'board:#737568',
        cover: 'zinc:#6c7273',
        walls: { 1: ['L'], 3: ['s'] },
        door: '#454d45',
      },
    ],
    [
      'w1499576746',
      'store',
      {
        front: 1,
        eaves: 2.55,
        ridge: 3.66,
        roof: 'gable',
        ridges: 'across',
        cover: 'concrete:#655950',
        wall: stock,
        walls: { 1: ['GG'], 0: ['..ss'], 3: ['wdw'] },
        garageDoor: '#6c7479',
        door: '#4d5455',
      },
    ],
  ],
} satisfies StreetStudy
