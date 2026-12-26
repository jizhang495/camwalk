import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Huntingdon Road SW, opposite Orchard Drive. Map and EA 1 m height
// ranges at b4224293. Only w155194942 has a fitted axis (edges 1, 3).
// Cambridge University Reporter, 22 May 2024, pp. 598–599, records the
// empty cottages, flats, office and sheds and the security shutters.
// https://www.admin.cam.ac.uk/reporter/2023-24/weekly/6742/6742-public.pdf#page=5
// Eddington's September 2025 survey reports demolition at Howe Farm in
// 2024. Keep these six probable matches in their mapped pre-clearance
// state until the regional map and its collision outlines are refreshed.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=101
// The exact uses by outline, shutter pattern, materials, roof form and
// stacks are estimates. No new drives through the closed yard.
const concrete = 'render:#9f9d90'
const grey = 'zinc:#777d7c'
const iron = '#5d6463'
const shuttered = {
  wall: 'gault:#b9a181',
  cover: 'concrete:#62594c',
  roof: 'gable',
  door: iron,
  frame: iron,
  glazing: 'top',
  trim: '#cbc6b6',
  gutter: '#494b49',
  paths: false,
  usual: ['.'],
  canopy: 'none',
  floors: 2,
} satisfies BlockOptions
export default {
  blocks: [
    // The detached shed has its long shuttered side towards the access lane.
    [
      'w155194936',
      'store',
      {
        front: 0,
        eaves: 3.8,
        ridge: 6,
        roof: 'gable',
        cover: grey,
        wall: 'plank:#7d8073',
        trim: iron,
        gutter: iron,
        piers: 0.12,
        door: '#555d59',
        garageDoor: '#69736a',
        bands: [[0.48, 0.94, concrete]],
        walls: { 0: ['G..LsG'], 1: ['.s.'], 2: ['s..s..s'], 3: ['.G.'] },
        widths: { 0: [1.25, 1, 1, 0.75, 0.75, 1.25] },
        sizes: { G: [4.2, 3.45, 0], s: [1.4, 0.58, 2] },
      },
    ],
    // One low range immediately behind the taller twin-span hall. Keep
    // the two facing walls (1 on the low, 3 on the high) entirely blind.
    [
      'w155194942',
      'store',
      {
        front: 0,
        eaves: 3.1,
        ridge: 4.8,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#7c7f79',
        wall: 'plank:#68665a',
        trim: '#55524c',
        garageDoor: '#514f46',
        door: '#68665d',
        bands: [[0.39, 0.75, concrete]],
        piers: 0.1,
        walls: { 0: ['G.L'], 2: ['.G.'], 3: ['s.s.s.s.s'] },
        sizes: { G: [3.64, 2.8, 0], s: [1.92, 0.46, 3] },
      },
    ],
    [
      'w155194943',
      'store',
      {
        front: 0,
        roof: 'zigzag',
        gables: 2,
        ridges: 'across',
        eaves: 4.8,
        ridge: 7.2,
        cover: 'zinc:#858883',
        wall: 'zinc:#788175',
        trim: '#535951',
        door: iron,
        garageDoor: '#5c655a',
        bands: [[0.76, 1.5, concrete]],
        piers: 0.14,
        head: 4.12,
        walls: { 0: ['.GG..GG.'], 1: ['sss.sss.ss'], 2: ['.L....L.'] },
        widths: { 0: [0.7, 1.3, 1.3, 0.7, 0.7, 1.3, 1.3, 0.7] },
        sizes: { G: [3.8, 3.87, 0], L: [2.42, 3.25, 0], s: [2.55, 0.7, 3] },
      },
    ],
    // Three repeated narrow fronts under one shallow ridge. Infill the
    // ground-floor openings with grey metal to keep the disuse legible.
    [
      'w171764960',
      'councilFlats',
      {
        ...shuttered,
        front: 1,
        eaves: 5.7,
        ridge: 7,
        walls: {
          0: ['.s.', '...'],
          1: ['WswwsWwsW', 'GLGGLGGLG'],
          2: ['.s.', '...'],
          3: ['wsWwsWWsw', 'GLGGLGGLG'],
        },
        sizes: { G: [1.82, 2.06, 0], L: [1, 2.15, 0] },
        garageDoor: '#737c7c',
        stacks: [
          [9.4, 3.72, 2],
          [19.4, 3.72, 2],
        ],
      },
    ],
    [
      'w171764965',
      'councilFlats',
      {
        ...shuttered,
        front: 1,
        roof: 'hip',
        eaves: 6.8,
        ridge: 8.8,
        wall: 'brick:#9c6b54',
        cover: 'slate:#626467',
        garageDoor: '#687275',
        walls: { 0: ['w..w', 'G..G'], 1: ['wnw', 'GLG'], 2: ['.w.', '.G.'], 3: ['wssw', 'GLLG'] },
        sizes: { G: [1.34, 2.26, 0], L: [1.12, 2.19, 0] },
        stacks: [[5.35, 4.1, 3]],
      },
    ],
    [
      'w171764981',
      'store',
      {
        front: 1,
        eaves: 3.2,
        ridge: 4.5,
        roof: 'gable',
        cover: 'concrete:#706251',
        wall: 'brick:#956249',
        trim: '#797973',
        door: iron,
        garageDoor: '#696c68',
        walls: { 1: ['LG'], 3: ['ss'] },
        sizes: { G: [3.4, 2.7, 0] },
      },
    ],
  ],
} satisfies StreetStudy
