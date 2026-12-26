import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Howe Farm, south-west of Huntingdon Road opposite Orchard Drive.
// On 26 Dec 2026 all six OpenStreetMap ways still had their 2012 corners,
// within 6 cm of the imported rings. EA 2022 composite height ranges.
// Only w155194942 has a fitted axis (eaves along edges 1 and 3).
// Cambridge University Reporter, 22 May 2024, pp. 598–599, records the
// empty cottages, flats, office and sheds and the security shutters.
// https://www.admin.cam.ac.uk/reporter/2023-24/weekly/6742/6742-public.pdf#page=5
// Eddington, September 2025. Photo A5.5 looks across the yard towards
// Girton. The 20 August boundary plan names the house and shows the row
// and outbuildings. The bat assessment §1.6 confirms that the buildings
// present in 2024 were demolished that year. Earlier losses are recorded
// separately in the Reporter. Retain this historical view until a joint
// map and collision refresh. No new drives or public destinations.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=37
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=233
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=101
// Exact uses, rear openings, shutter patterns and finishes are estimates.
const concrete = 'render:#9f9d90'
const iron = '#5d6463'
const shuttered = {
  wall: 'brick:#a05943',
  cover: 'plain:#754744',
  roof: 'gable',
  door: iron,
  frame: '#d8d8d0',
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
    // Detached range on the far side of the two sheds in A5.5. Pale
    // gable, red-brown roof and small lights along the yard, possibly
    // the former office. The position of the doorway is inferred.
    [
      'w155194936',
      'store',
      {
        front: 0,
        eaves: 3.8,
        ridge: 6,
        roof: 'gable',
        cover: 'plain:#894e44',
        wall: 'gault:#c5aa7c',
        trim: iron,
        gutter: iron,
        door: '#505854',
        frame: '#d6d4c8',
        bands: [[0.19, 0.36, concrete]],
        walls: { 0: ['ww.L.wwww'], 1: ['.s.'], 2: ['s..s..s'], 3: ['.'] },
        sizes: { L: [1.32, 2.23, 0], w: [1.23, 1.38, 2], s: [1.4, 0.58, 2] },
      },
    ],
    // The two parallel ranges at the left of A5.5 each have a single
    // gable facing the yard. Their facing walls (1 and 3) stay blind.
    [
      'w155194942',
      'store',
      {
        front: 0,
        eaves: 3.1,
        ridge: 4.8,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#655457',
        wall: 'zinc:#989c98',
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
        roof: 'gable',
        ridges: 'across',
        eaves: 4.8,
        ridge: 7.2,
        cover: 'zinc:#818181',
        wall: 'zinc:#a6adb0',
        trim: '#535951',
        door: iron,
        garageDoor: '#90999e',
        bands: [[0.76, 1.5, concrete]],
        piers: 0.14,
        head: 4.12,
        walls: { 0: ['..GG.'], 1: ['sss.sss.ss'], 2: ['.L....L.'] },
        widths: { 0: [1, 1, 1.25, 1.25, 0.6] },
        sizes: { G: [5, 3.87, 0], L: [2.42, 3.25, 0], s: [2.55, 0.7, 3] },
      },
    ],
    // The plan separates the three plots in Howe Farm Close from Howe
    // Farm House, despite the old house-name tag on this long outline.
    // The red wall, white frames and dark red roof show through the trees.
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
      },
    ],
    // Detached building at the plan's Howe Farm House label. The hip,
    // chimney and subdivision into flats remain uncertain.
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
    // The small block at the east end is drawn in three parts. The
    // shuttered garage use and opening side are inferred.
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
        walls: { 1: ['GGG'], 3: ['s.s'] },
        sizes: { G: [2.12, 2.32, 0] },
      },
    ],
  ],
} satisfies StreetStudy
