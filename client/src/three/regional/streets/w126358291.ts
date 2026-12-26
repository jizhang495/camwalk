import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Beehive Centre, south and east edges of the car park. Decision of
// 9 December 2025, inspector's report §§2.6–2.8 and 2.18, records the
// single-storey retail halls with service backs towards Sleaford Street.
// https://assets.publishing.service.gov.uk/media/69382737cfacd5e888491c5d/251209_Combined_DL_IR_RtoC_-_Beehive_Centre_Cambridge__3360616_.pdf#page=23
// Use December 2026 OSM, including the end of each mapped door path,
// and the EA 1 m heights (flight date unknown). Ridge directions,
// shutters, shopfront divisions, facing materials and fascia colours are
// estimates. Let the shop windows and entry curtains reach the first
// fascia band, below the deep roof void. Tenancies are left open.
const slate = 'zinc:#555e62'
const alloy = 'zinc:#969fa2'
const buff = 'brick:#ad866b'
const hall: BlockOptions = {
  roof: 'gable',
  ridges: 'across',
  cover: 'zinc:#8f9798',
  wall: 'zinc:#bbc0bf',
  gutter: '#636963',
  trim: '#495456',
  overhang: 0.24,
  ground: 4.36,
  head: 3.48,
  frame: '#394449',
  sill: '#4a5659',
  door: '#3f5257',
  slab: '#657377',
  garageDoor: '#808889',
  canopy: 'slab',
  piers: 0.12,
  glazing: 'top',
  sizes: { D: [2.62, 3.05, 2], F: [3.3, 3.23, 3], L: [1.65, 2.42, 1], G: [3.86, 4.25, 1], w: [1.28, 1.06, 2] },
  bands: [
    [0, 1.07, buff],
    [3.73, 0.26, alloy],
    [6.96, 0.31, slate],
  ],
  finishes: { s: slate, a: alloy, b: buff },
}
export default {
  blocks: [
    // East hall and the low corner shop. The west frontage turns to a
    // chamfered entrance before the footway and cycleway diverge.
    [
      'w42867739',
      'store',
      {
        ...hall,
        front: 2,
        eaves: 7.6,
        ridge: 9.7,
        walls: { 0: ['..G.L.G.'], 2: ['.FFFFDFFFF.'], 3: ['.......Lw'] },
        clad: { 0: ['..a...a.'], 2: ['b..asssa..b'] },
      },
    ],
    [
      'w194617270',
      'store',
      {
        front: 6,
        roof: 'hip',
        cover: 'zinc:#7f8989',
        wall: 'brick:#a67b5f',
        trim: '#647071',
        frame: '#3f504f',
        gutter: '#3a4d4d',
        door: '#414d49',
        canopy: 'slab',
        slab: '#546865',
        overhang: 0.18,
        eaves: 4.8,
        ridge: 6,
        ground: 4.28,
        head: 3.12,
        sizes: { F: [2.86, 2.82, 3], D: [2.4, 2.65, 2] },
        walls: { 0: ['FFFFw'], 2: ['w.'], 3: ['.L.'], 5: ['wFF'], 6: ['D'] },
        bands: [
          [3.37, 0.94, 'board:#546963'],
          [4.31, 0.12, 'board:#d9d6c7'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
