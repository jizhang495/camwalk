import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// S2, western half of the same raised garden as w1463230882 and
// w1463230885 on Milne. The Dobb front turns through the kink in the
// southern road. Keep the ground floor closed against w1463230883.
// https://democracy.cambridge.gov.uk/documents/s60021/21.04036.REM-EddingtonS1S2-JDCC-Report.pdf
// https://democracy.cambridge.gov.uk/documents/s60042/Eddington%20S1S2%20drawing%20Pack%201.pdf
// JDCC drawings 17 Aug 2022. Buff masonry and bronze metalwork aligned
// with the adjoining study. Post-2019 build. Heights, window and stair
// counts, the position of planting and solar panels are estimates.
const court = {
  wall: 'brick:#cbb99e',
  base: 'brick:#ae9e89',
  frame: '#79583d',
  trim: '#756453',
  panel: 'zinc:#99774e',
  sill: '#947759',
  door: '#624b35',
  rail: '#856647',
  slab: '#b9a78f',
  balcony: [1.16],
  glazing: 'plain',
  parapet: 0.4,
  cover: 'felt:#81846b',
  overhang: 0.02,
  piers: 0.08,
  head: 2.48,
  sizes: { F: [1.36, 2.16, 2], P: [1.44, 2.02, 2], w: [1.23, 1.74, 1], J: [1.73, 2.23, 2] },
  bands: [
    [3.09, 0.17, 'brick:#dacdb7'],
    [12.25, 0.14, 'brick:#b3a58d'],
  ],
  finishes: { b: 'brick:#b9a985', g: 'brick:#aaa397', m: 'zinc:#957756' },
  floors: 4,
  eaves: 12.55,
  ridge: 12.55,
} satisfies BlockOptions
export default {
  blocks: [
    [
      'w1463230881',
      'cityFlats',
      {
        ...court,
        front: 10,
        walls: {
          1: ['P', 'L'],
          2: ['wF', 'LF'],
          4: ['FRFP', '....'],
          5: ['FwRFPwFJFRFPw', '.............'],
          6: ['wRFFJFRFPw', '..........'],
          7: ['JFP', '...'],
          8: ['FPFgRF', 'FLFDFP'],
          9: ['FRFPwFFgFFJFRF', 'FLFPFFFDFFLFFF'],
          10: ['FJFPFRFFgFFRFPJFJFRP', 'FLFPFFFFDFFLFPFFJFLP'],
        },
        clad: {
          9: ['..b....m....g.', '..g....m....b.'],
          10: ['..bg....m....g....bg', '..b.....m....g....g.'],
        },
        solar: 22,
      },
    ],
    [
      'w1302322198',
      'cityFlats',
      {
        ...court,
        front: 0,
        wall: 'brick:#b28f69:#c5b59d:0.82',
        frame: '#4b4742',
        panel: 'zinc:#5a5042',
        rail: '#52483a',
        sheetFrames: true,
        // The bronze top continues the Dobb Way balcony stacks. Retain
        // the setback facing the garden. See places/dobbGarden for the
        // street openings in Geograph 8247619 and 8286196 (2026).
        top: { back: 1.15, keep: [0, 1, 2, 5], high: 2.96, wall: 'zinc:#705f32', usual: ['FwF'] },
        walls: {
          0: ['FRFPwFFgFFJFRFFJFRFPgFFRFPFF', 'FLFPFFFDFFLFFFFFFFPLDFFFPLFF'],
          3: ['FFPwRFF', 'FLPwLFF'],
          4: ['FJFRFwRFJFRFPFRFFwRFPF', '......................'],
          5: ['FJFRgFF', 'FFLFDFF'],
        },
        clad: { 0: ['..b....m....g....bg.m...b...', '..g....m....b....b..m...g...'] },
        solar: 18,
      },
    ],
  ],
} satisfies StreetStudy
