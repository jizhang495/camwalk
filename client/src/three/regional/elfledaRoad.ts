import type { HomeRow } from './homeTypes'
import { chalk, red } from './whitehillRoad'

// The interwar pairs either side of Whitehill Road share some details,
// but the two stretches have different porches and bay construction.
// See the street files for the photographed addresses. The EA 1 m
// last-return DSM less DTM, P_10771, 11 December 2019, locates each main
// pitch. It is offset locally from the map, particularly at the two ends.
// Retain mapped party walls and infer hidden finishes from the same row.
type Front = Omit<HomeRow, 'homes'>

const brick = 'brick:#99543a:#c58b60:0.36'
export const bayFront = {
  type: 'rowOfFour',
  eaves: 5.42,
  ridge: 8.26,
  depth: 8.43,
  overhang: 0.16,
  roof: 'hip',
  cover: 'plain:#725848',
  crest: '#965c38',
  stack: 'far',
  stackWall: 'brick:#804330',
  stackBand: 'brick:#995a3e',
  stackLong: 1.21,
  stackHigh: 1.13,
  pots: 3,
  potColour: '#805338',
  wall: brick,
  trim: '#dfd8c7',
  gutter: '#352e28',
  heads: [2.28, 5.06],
  tall: [1.44, 1.36],
  door: 1.33,
  porch: 'hood',
  porchSize: [1.69, 0.28],
  porchPaint: '#f9ebce',
  hood: '#ede0c0',
  paint: chalk,
  glazing: 'top',
  sideLight: false,
  upperWindows: [[0.23, 1.22, 2]],
  bay: {
    shape: 'canted',
    storeys: 2,
    top: 'flat',
    at: 0.651,
    lights: 3,
    wide: 2.4,
    out: 0.64,
    base: brick,
    apron: 'render:#e6d0a5',
  },
  rear: { eaves: 2.72, roof: 'flat', wall: red },
  garden: 'wall',
  gardenWall: red,
  drive: 'front',
  paving: 'block',
  screen: true,
} satisfies Front

export const gabledFront = {
  ...bayFront,
  eaves: 5.52,
  depth: 8.35,
  bay: { ...bayFront.bay, top: 'gable', gable: 'board:#f6efe7', apron: 'render:#e7d9c3', out: 0.73 },
} satisfies Front

// Dark ring of header bricks and the heavier piers between the two
// floors of the bay east of Whitehill Road.
export const arch = {
  ...bayFront,
  wall: 'brick:#a15d41:#723c31:0.34',
  cover: 'plain:#715849',
  eaves: 5.43,
  depth: 9.27,
  ridge: 8.35,
  porch: 'arch',
  porchSize: [1.37, 0.47],
  door: 1.15,
  ring: 'brick:#9c543a:#643627:0.4',
  upperWindows: [[0.202, 1.07, 2]],
  bay: {
    ...bayFront.bay,
    shape: 'square',
    apron: 'render:#e9dfd4',
    wide: 2.46,
    out: 0.71,
    at: 0.671,
    lights: 3,
  },
} satisfies Front

export const bungalow = {
  type: 'bungalow',
  eaves: 2.68,
  ridge: 4.77,
  door: 4.12,
  porch: 'none',
  cover: 'plain:#775b4a',
  trim: chalk,
  gutter: '#463e39',
  lower: [
    [0.219, 1.76, 3],
    [0.783, 1.7, 3],
  ],
  heads: [2.22, 4.8],
  tall: [1.29, 1.1],
  wall: 'brick:#b87954',
  garden: 'hedge',
  drive: 'side',
  screen: false,
} satisfies Front
