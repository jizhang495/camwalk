import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Spens Avenue, on the Gough Way estate, built from about 1965 on land of Corpus
// Christi College: https://capturingcambridge.org/newnham/gough-way/larchfield-gough-way-estate-newnham/
//
// Measured: eaves, ridges, their direction, wings and garages, from the
// Environment Agency 1 m height survey flown on 11 December 2019.
//
// Seen in photographs:
// - w176193815 from the path, with its neighbour w176193812 and the garden side of
//   the flats beyond: red brick, a tiled lean-to over the door, white windows with
//   glazing bars, dark eaves. https://www.onthemarket.com/details/12823203/ (2022)
// - w176193819 at the edge of a view of the new houses next to it: buff-orange
//   brick, brown tiles, white windows.
//   https://www.nparchitects.co.uk/portfolios/design-four-detached-family-houses/ (2013)
// - The flats: brown fascia, dark engineering brick with groups of white windows,
//   a buff strip up the middle. The same garden view, and the text of the architects.
//
// Estimates: the other red houses follow w176193815. The three on the north side
// follow houses of the same estate in Gough Way in sales photographs of 2022 to
// 2025, listed in w3997891.ts. Doors and their colours, single windows, the north
// end of the flats and individual gardens are estimates too. The four houses
// of 2013 beyond them are in ../places/spens.ts.
const tiles = 'concrete:#5f544a'
const buff = 'gault:#b09c7c'
const brick = 'brick:#a8654c'
const orange = 'brick:#a97c5d'
// Keep the east engineering brick and lighter entrance bay from the earlier
// study. The two short approach paths end in the middle of their respective
// outlines. On the lawn side each pair of flats has two groups of three
// windows. The patio doors reach down to the floor. See places/larchfield.ts.
// https://www.onthemarket.com/details/16308561/
// https://media.onthemarket.com/properties/919630/doc_0_2.pdf#page=2
function flats(gableEnd: 'left' | 'right'): BlockOptions {
  return {
    gableEnd,
    front: 0,
    eaves: 8.4,
    ridge: 10.2,
    roof: 'hip',
    wall: buff,
    cover: tiles,
    crest: '#5a5047',
    trim: '#4d352b',
    gutter: '#e2e0d8',
    panel: 'board:#e8e6de',
    bands: [[8.043, 0.335, 'board:#735749']],
    frame: '#e9e9e6',
    walls: {
      0: ['nW.w.w.Wn', 'nW..D..Wn'],
      // The inner walls meet under the shared ridge.
      1: [gableEnd === 'left' ? 'g' : '.'],
      2: ['sws.sws', 'Fws.swF'],
      3: [gableEnd === 'left' ? '.' : 'g'],
    },
    widths: {
      0: [2.6, 5.2, 1, 1.35, 2.1, 1.35, 1, 5.2, 2.6],
      2: [4.16, 2.53, 3.4, 1.66, 3.4, 2.53, 4.16],
    },
    sizes: {
      W: [4.4, 1.3, 5],
      s: [2.175, 1.488, 2],
      w: [1.364, 1.512, 1],
      F: [2.181, 2.14, 2],
      g: [0.864, 2.2, 1],
    },
    displayWindows: { 2: [0.688, 2.2] },
    recesses: { 2: { deep: 0.113, sill: 0.052 } },
    clad: { 0: ['ddd...ddd'], 2: ['ddddddd', 'ppppppp'] },
    finishes: { d: 'brick:#434345:#929086:0.67', p: 'painted:#e5e5de' },
  }
}
const sixties: HomeChange = {
  wall: buff,
  cover: tiles,
  crest: '#5a5047',
  trim: '#e8e6de',
  gutter: '#dedcd5',
  thrift: true,
  flatBacks: true,
  doorStyle: 'half',
  porch: 'canopy',
  hood: '#e8e6de',
  garden: 'open',
  drive: 'garage',
  paving: 'tarmac',
  bins: false,
}
const red: HomeChange = {
  wall: brick,
  cover: 'concrete:#4f4540',
  crest: '#4a403b',
  hood: 'concrete:#4f4540',
  trim: '#3b312c',
  gutter: '#2f2b29',
  frame: '#efeee8',
  sill: '#a8654c',
  glazing: 'bars',
  flatBacks: true,
  doorStyle: 'half',
  garden: 'hedge',
  drive: 'none',
  paving: 'tarmac',
  bins: false,
  tall: [1.25, 1.2],
  lower: [
    [0.33, 1.2, 2],
    [0.72, 1.8, 3],
  ],
  upperWindows: [
    [0.12, 1.2, 2],
    [0.46, 1.2, 2],
    [0.82, 1.2, 2],
  ],
}
/** Tiled roof on brackets over the door and the window beside it, from the left end or the right. */
const porch = (from: number, to: number): HomeChange => ({
  porch: 'none',
  add: [{ at: [from, to, -1, 0], wing: { eaves: 2.35, ridge: 2.95, roof: 'lean', open: 2.3 } }],
})

export default {
  homes: [
    // North side, from the west. Flat garages in front, joined to the porch.
    {
      type: 'lowSemi',
      ...sixties,
      crossing: 4.3,
      homes: [
        [
          'w176193840',
          'R',
          {
            edge: 5,
            eaves: 5.1,
            ridge: 6.8,
            setBack: 3,
            depth: 12.8,
            front: { eaves: 2.65, garage: true, paint: '#e6e4dc' },
            patches: [[0.52, 5.4, 2.75, 5, 'board:#e8e6de']],
            stack: 'door',
            add: [{ at: [8.32, 12.5, -3, 0], wing: 2.65 }],
          },
        ],
        [
          'w176193816',
          'R',
          {
            edge: 5,
            eaves: 5.1,
            ridge: 6.6,
            depth: 8.8,
            front: { eaves: 2.6, garage: true, paint: '#5c7f96' },
            patches: [[0.3, 4.4, 2.75, 5, 'tile:#5b4138']],
          },
        ],
        [
          'w176193819',
          'L',
          {
            edge: 1,
            main: [-5.1, 7.4],
            eaves: 5.1,
            ridge: 6.5,
            depth: 9.1,
            wall: orange,
            front: { eaves: 2.6, garage: true, paint: '#e6e4dc' },
          },
        ],
      ],
    },
    // South side, from the east. A path runs along the hedges.
    {
      type: 'leanPorch',
      ...red,
      crossing: 4.3,
      homes: [
        ['w176193827', 'L', { edge: 1, eaves: 5.4, ridge: 7.8, depth: 8.3, ...porch(0.1, 4.2) }],
        [
          'w176193837',
          'R',
          { edge: 3, eaves: 5.2, ridge: 7.2, depth: 6.7, rear: [5.1, 6.4, 'gable'], ...porch(5, 9.4) },
        ],
        [
          'w176193815',
          'L',
          { edge: 3, eaves: 5.2, ridge: 7.1, depth: 6.8, rear: [5.2, 6.6, 'gable'], ...porch(0.1, 6.2) },
        ],
        [
          'w176193812',
          'L',
          {
            edge: 1,
            eaves: 5.3,
            ridge: 7.7,
            depth: 8.8,
            main: [0, 9.2],
            side: [5.2, 6.4, 'cross'],
            ...porch(0.1, 2.8),
          },
        ],
      ],
    },
    // Round the end of the short arm.
    {
      type: 'leanPorch',
      ...red,
      homes: [
        [
          'w176193859',
          'L',
          {
            edge: 0,
            eaves: 5.2,
            ridge: 7.2,
            depth: 6.5,
            rear: [5, 6.3, 'gable'],
            road: 'w3997891',
            ...porch(0.1, 5),
          },
        ],
        [
          'w176193854',
          'L',
          {
            edge: 3,
            eaves: 5.4,
            ridge: 7.7,
            depth: 8.2,
            main: [0, 7.7],
            side: { eaves: 2.7, garage: true },
            plot: 2.5,
          },
        ],
        ['w192964747', 'R', { edge: 1, eaves: 5.4, ridge: 7.1, depth: 7.6, plot: 3 }],
        // Its gable looks at the head of the road over a flat garage.
        [
          'w192964748',
          'L',
          {
            edge: 3,
            eaves: 5.5,
            ridge: 7.2,
            ridges: 'each',
            main: [2.2, 9.17],
            door: 3.4,
            lower: [[0.45, 1.2, 2]],
            upperWindows: [
              [0.4, 1.2, 2],
              [0.72, 1.8, 3],
            ],
            depth: 14.4,
            side: false,
            front: { eaves: 2.6, garage: true },
            add: [
              { at: [0, 2.2, 0, 4.6], wing: [4.2, 5.2, 'cross'] },
              { at: [9.17, 10.8, 0, 2.2], wing: 2.6 },
            ],
            plot: 3,
            drive: 'garage',
          },
        ],
        [
          'w176193814',
          'R',
          {
            edge: 3,
            eaves: 5.4,
            ridge: 7.8,
            depth: 8.8,
            main: [-4.2, 3.65],
            front: { eaves: 2.6, garage: true },
            plot: 3,
            drive: 'garage',
          },
        ],
      ],
    },
    {
      type: 'garage',
      wall: brick,
      cover: 'concrete:#4f4540',
      crest: '#4a403b',
      trim: '#3b312c',
      gutter: '#2f2b29',
      homes: [['w432922458', 'C', { edge: 0, eaves: 2.7, ridge: 4.2 }]],
    },
  ],
  blocks: [
    ['w192966813', 'councilFlats', flats('right')],
    ['w176193793', 'councilFlats', flats('left')],
  ],
} satisfies StreetStudy
