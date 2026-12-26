import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The small detached outlines between the Beehive Centre and Hampden
// Gardens on the December 2026 OSM extract. The two 9 m structures
// have level EA 1 m returns (flight date unknown). Scale the shorter
// unmeasured roofs from those. Metal panels, vents and service doors
// are estimates. No function or public access is recorded.
const panel: BlockOptions = {
  wall: 'zinc:#959993',
  cover: 'felt:#696d6a',
  trim: '#61675f',
  door: '#525d57',
  overhang: 0.09,
  parapet: 0.1,
  bands: [[0, 0.32, 'render:#84847e']],
}
export default {
  blocks: [
    [
      'w1337808026',
      'store',
      { ...panel, front: 3, eaves: 3.15, ridge: 3.15, wall: 'brick:#967460', walls: { 3: ['Ls'], 0: ['s'] } },
    ],
    ['w1337808027', 'store', { ...panel, front: 2, eaves: 2.87, ridge: 2.87, walls: { 2: ['L'], 1: ['s'] } }],
    [
      'w1337816003',
      'store',
      { ...panel, front: 2, wall: 'zinc:#828a80', eaves: 2.72, ridge: 2.72, walls: { 2: ['.d'] } },
    ],
    [
      'w1337816004',
      'store',
      { ...panel, front: 0, eaves: 2.6, ridge: 2.6, wall: 'board:#737d72', walls: { 0: ['L'] } },
    ],
    [
      'w1337808028',
      'store',
      { ...panel, front: 0, eaves: 3.55, ridge: 3.55, walls: { 0: ['Ls.'], 2: ['.s.'] } },
    ],
    [
      'w1337808029',
      'store',
      { ...panel, front: 0, eaves: 3.9, ridge: 3.9, wall: 'zinc:#989891', walls: { 0: ['.Ls.'], 2: ['s..s'] } },
    ],
    [
      'w1337808030',
      'store',
      { ...panel, front: 0, eaves: 4, ridge: 4, wall: 'zinc:#8f958f', walls: { 0: ['.sL.'], 2: ['s..s'] } },
    ],
  ],
} satisfies StreetStudy
