import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Rustat House, 60–62 Clifton Road. The office range faces the drive
// w4196864 on the west. Cambridge Design, 1985, split into three units
// after 2000 according to Cambridge 2000 (23 May 2007).
// https://www.cambridge2000.com/cambridge2000/html/2007/P52317651.html
// The OSM extract of 16 Dec 2026 gives an 89 m range and an office tag.
// EA 1 m local range 7.7–10.5 m, with no fitted ridge direction. The
// long ridge, two office floors, entrance modules, glazing, colours and
// the use and heights of the three square service huts are estimates.
// Keep the changing occupants unnamed. The forecourt is in cliftonNorth.
const hut = {
  front: 3,
  eaves: 2.61,
  parapet: 0.12,
  wall: 'brick:#996852',
  trim: '#797673',
  door: '#546259',
  walls: { 3: ['L'], 1: ['s'] },
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w143731161',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 7.7,
        ridge: 10.5,
        roof: 'hip',
        ridges: 'along',
        wall: 'brick:#ae7b62',
        cover: 'concrete:#655852',
        frame: '#454e52',
        sill: '#cbc5ba',
        trim: '#424748',
        canopy: 'slab',
        slab: '#989b97',
        door: '#415256',
        bands: [
          [0.48, 0.16, 'brick:#774d3e'],
          [3.58, 0.25, 'brick:#895842'],
          [7.12, 0.16, 'brick:#895842'],
        ],
        head: 2.78,
        piers: 0.12,
        sizes: { W: [2.63, 1.84, 3], D: [2.26, 2.66, 2], g: [2.32, 2.59, 2] },
        walls: {
          0: ['WWWW.WWWW.WWWW.WWWW.WWWW.WWWW', 'WWWW.WWWW.WWWW.WWWW.WWWW.WWWW'],
          1: ['W.WWW.W', 'W.LWW.W'],
          2: ['WWWWgWWWW.WWWWgWWWW.WWWWgWWWW', 'WWWWDWWWW.WWWWDWWWW.WWWWDWWWW'],
          3: ['WW.n.WW', 'WW.L.WW'],
        },
        clad: { 2: ['....z.........z.........z....'] },
        finishes: { z: 'zinc:#535b61' },
      },
    ],
    ['w861197526', 'store', hut],
    ['w861197527', 'store', { ...hut, door: '#666d70', eaves: 2.56 }],
    [
      'w861197528',
      'store',
      {
        front: 0,
        eaves: 2.45,
        ridge: 2.84,
        roof: 'mono',
        cover: 'zinc:#75797c',
        wall: 'board:#847163',
        door: '#50595a',
      },
    ],
  ],
} satisfies StreetStudy
