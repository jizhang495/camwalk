import type { BlockOptions, BlockRow } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Colwyn Close, D12 B233. The plan on p21 identifies the curved terrace
// and the pair of entrances on opposite sides of each roof. The later
// pictures show the roof windows facing the green and low buff walls.
// https://democracy.cambridge.gov.uk/documents/s4052/Colwyn%20Close%20Tree%20Report%203.pdf#page=21
// https://www.onthemarket.com/details/20742895/ shows No 32, the adjoining
// recess at 34, white frames, buff brick and steep concrete tiles.
// EA composite 1 m last returns, TL4060, 2022 edition. Over the 11 roofs
// eaves are about 2.4 m, crests 6.9–7.2 m. The scanned fronts drift up to
// two metres east. Keep the mapped party lines and the walk beside them.
// Garden splits, finishes around the bend and hidden openings are estimates.
const buff = 'gault:#d3b380:#bba886:0.26'
const porch: NonNullable<BlockOptions['add']>[number] = {
  at: [0.05, 2.65, -0.83, 0.02],
  eaves: 2.38,
  ridge: 2.62,
  roof: 'mono',
  overhang: 0.09,
  door: '#f1f1eb',
  canopy: 'none',
  walls: { 0: ['.FD'] },
  widths: { 0: [0.77, 0.69, 1.14] },
  sizes: { F: [0.59, 1.89, 1] },
}

// The short outer walks follow the bend onto the parking court on the
// north side. The other doors open into the gardens around the green.
// Alternate the glazed lobby with the open setback of its neighbour.
function pair(
  id: string,
  width: number,
  back: [number, number],
  lobby: boolean,
  narrow = false,
  edge = 2
): BlockRow {
  const garden = (edge + 2) % 4
  const door = lobby ? 2.05 : width - 1.18
  const [a, b] = back
  const gate = lobby ? a + 0.25 * (b - a) : a + 0.75 * (b - a)
  const out = lobby && !narrow
  // The photographed pair share a continuous canopy and a paved court.
  // colwynCourt supplies the open half, services and the path to the bays.
  const recess = id === 'w176322156'
  const court = recess || id === 'w176322155'
  return [
    id,
    'councilFlats',
    {
      front: edge,
      floors: 1,
      roof: 'gable',
      ridges: 'along',
      eaves: 2.48,
      ridge: 7.15,
      wall: buff,
      cover: 'agedClay:#746454',
      frame: '#f6f1e8',
      door: '#f4f0e7',
      gutter: '#2a2d2d',
      canopy: out || narrow || recess ? 'none' : 'slab',
      trim: '#f0ede4',
      overhang: 0.16,
      head: 2.11,
      bands: [[0.125, 0.11, 'brick:#a85c41']],
      usual: ['.'],
      walls: { [edge]: lobby ? [out ? '.w' : 'dw'] : [recess ? '.wD' : 'wd'], [garden]: [lobby ? 'Wd' : 'dW'] },
      widths: { [edge]: lobby ? [2.68, width - 2.68] : recess ? [3.97, 2.18, 2.36] : [width - 2.36, 2.36] },
      sizes: { w: [1.33, 1.15, 2], W: [2.09, 1.36, 3] },
      add: out ? [porch] : [],
      roofLights: court ? undefined : 2.36,
      // Around the bend two mapped facades already reach the kerb.
      // Keep these porches flush and leave the lane to the road painter.
      paths:
        narrow || court
          ? false
          : [
              [
                [door, out ? -0.81 : 0],
                [door, -1.97],
              ],
            ],
      fences: [
        ['wall', [a + 0.13, 8.3], [gate - 0.64, 8.3], 0.96, '#cfb482'],
        ['wall', [gate + 0.64, 8.3], [b - 0.13, 8.3], 0.96, '#cfb482'],
      ],
    },
  ]
}

export default {
  tarmac: true,
  blocks: [
    // Two storeys facing Gilbert Road and the lower range running
    // alongside the western kerb of Colwyn Close.
    [
      'w164013969',
      'councilFlats',
      {
        front: 4,
        floors: 2,
        eaves: 5.23,
        ridge: 7.45,
        bars: [
          { at: [-12.61, 0.68, 0.69, 8.77], ridges: 'along' },
          { at: [-0.1, 14.27, -0.06, 4.91], ridges: 'along', eaves: 2.71, ridge: 4.43 },
        ],
        wall: 'brick:#ae7952',
        cover: 'concrete:#69534a',
        usual: ['.'],
        walls: { 2: ['wWwW', 'wdWd'], 4: ['....', 'wWwW'], 7: ['wwWw', 'WdWd'] },
        paths: false,
      },
    ],
    // Nos 1–6 are three back-to-back pairs. The tree masks the north
    // gable in the survey. Use the clean south section for the ridge.
    [
      'w164013960',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.18,
        ridge: 7.39,
        ridges: 'across',
        wall: 'gault:#b88858',
        cover: 'concrete:#645849',
        usual: ['.'],
        walls: { 0: ['wW', 'dw'], 1: ['WwWwWw', 'WdWdWd'], 2: ['.w', 'w.'], 3: ['wWwWwW', 'dWdWdW'] },
        paths: false,
        canopy: 'hood',
        fences: [['hedge', [1.2, -1.12], [6.88, -1.12], 0.83, '#738047']],
      },
    ],
    // Even numbers 16–36 run from the entrance north, then east.
    pair('w176322148', 5.41, [0, 5.6], true),
    pair('w176322152', 4.83, [-2.46, 4.65], false),
    pair('w176322154', 6.4, [2.17, 9.35], true, true, 3),
    pair('w176322157', 7.94, [-0.06, 4.73], false, true),
    pair('w176322151', 7.84, [2.34, 7.77], true, true),
    pair('w176322150', 7.57, [0.14, 5.13], false, true),
    pair('w176322486', 5.91, [0, 6.07], true),
    pair('w176322153', 5.77, [0.03, 5.74], false),
    pair('w176322155', 6.63, [0.03, 6.68], true),
    pair('w176322156', 8.51, [2.78, 8.49], false),
    pair('w176322149', 7.43, [0.29, 5.09], true),
  ],
} satisfies StreetStudy
