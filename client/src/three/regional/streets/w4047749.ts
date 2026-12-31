import type { Home, HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// 1–16 Birch Close. Each short terrace has a front path at right
// angles to the road. A shallow canopy joins a low brick projection.
// Measured on No. 15, Redmayne Arnold & Harris, October 2025.
// https://www.onthemarket.com/details/18105642/
// The end of the first terrace has the same hanging tiles and brick.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/aYROQ-CF3kW8_oxv4DsZ-Q.pdf
// EA TL4560 and the map give the run of each roof. Positions of the
// stores outside the photographed houses and the boundaries are estimates.
const white = '#ecebe5'
const base = {
  type: 'estateRow',
  edge: 0,
  wall: 'gault:#b9906c',
  cover: 'concrete:#594942',
  overhang: 0.187,
  crest: '#65574a',
  trim: white,
  gutter: white,
  frame: white,
  sill: '#76513c',
  door: 2.804,
  doorStyle: 'half',
  paint: '#633b32',
  lower: [[0.235, 1.863, 2, 2.405, 1.292]],
  upperWindows: [
    [0.259, 2.074, 3, 4.847, 1.129],
    [0.688, 0.807, 1, 4.839, 1.126],
  ],
  walls: { left: {}, right: {} },
  glazing: 'mixed',
  garden: 'open',
  drive: 'none',
  paving: 'concrete',
  bins: false,
  stackWall: 'gault:#ae815c',
  pots: 2,
} satisfies HomeChange & { type: 'estateRow' }

function house(id: string, wide: number, side: 'L' | 'R', change: HomeChange = {}): Home {
  // Doors and casements follow the handing of the house. The two
  // added parts use metres from its physical left corner.
  const span = (a: number, b: number): [number, number, number, number] =>
    side === 'L' ? [a, b, -2.116, 0] : [wide - b, wide - a, -2.116, 0]
  return [
    id,
    side,
    {
      patches: [[0.5, wide - 0.394, 2.422, 5.221, 'tile:#503932']],
      add: [
        {
          at: span(2.078, 3.42),
          wing: { eaves: 2.783, open: 2.554, roof: 'flat', trim: white, wall: 'board:#ecebe5' },
        },
        {
          at: span(3.42, wide - 0.071),
          wing: {
            eaves: 2.783,
            roof: 'flat',
            trim: white,
            walls: { front: { lower: [[0.658, 0.556, 1, 2.316, 0.814]] }, left: {}, right: {} },
          },
        },
      ],
      ...change,
    },
  ]
}

const screen: HomeOptions['fences'] = [['fence', [5.708, 2.879], [7.603, 2.879], 1.784, '#805a42']]

export default {
  homes: [
    {
      ...base,
      eaves: 5.395,
      ridge: 7.111,
      plot: 6.109,
      homes: [
        house('w877217063', 5.622, 'R', { stack: 'left' }),
        house('w877217064', 5.701, 'L', { paint: '#35505a' }),
        house('w877217065', 5.622, 'R', { stack: 'left' }),
        house('w877217066', 5.64, 'L', { paint: '#e6ded1' }),
        house('w28410582', 5.701, 'R', { stack: 'right', paint: '#963828', fences: screen }),
      ],
    },
    {
      ...base,
      eaves: 5.334,
      ridge: 7.025,
      plot: 6.094,
      homes: [
        house('w877217054', 5.42, 'L', { paint: '#36463e' }),
        house('w877217055', 5.482, 'R', { stack: 'left' }),
        house('w877217056', 5.42, 'L', { paint: '#ddd6cc' }),
        house('w877217057', 5.561, 'R', { stack: 'left', paint: '#734530' }),
        house('w28410583', 5.42, 'L'),
      ],
    },
    {
      ...base,
      eaves: 5.281,
      ridge: 7.114,
      plot: 5.673,
      homes: [
        house('w877217058', 5.622, 'L', { stack: 'left', paint: '#6e5041' }),
        house('w877217059', 5.685, 'L', { stack: 'left', paint: '#3e4e5c' }),
        house('w877217060', 5.701, 'L', { stack: 'left', paint: '#dad5ce' }),
        house('w877217061', 5.622, 'L', { stack: 'left' }),
        house('w877217062', 5.622, 'L', { stack: 'left', paint: '#473737' }),
        house('w28410584', 5.622, 'L', { stack: 'left', paint: '#514c42' }),
      ],
    },
  ],
} satisfies StreetStudy
