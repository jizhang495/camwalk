import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Two streets backing on the compacted lane. Cromwell Road is on its west,
// Brampton Road on the east. The 8 February 2012 report for Pym Court,
// §1.3, describes the short brick terraces opposite, their age and the
// little front gardens. Continue the bays, tiled roofs and panel colours
// from the adjoining studies at 6015847f, w824240993 and w307506876.
// See also the December 2015 draft Ridgeons SPD §2.8 and fig 89
// and the view south along Brampton Road dated 13 February 2017.
// https://www.cambridge.gov.uk/media/2458/ridgeons_site_cromwell_road_spdv2.pdf#page=46
// https://www.geograph.org.uk/photo/5280977
// The returns, stair windows, chimney positions, door handing, individual
// gables, porch changes and gardens here are estimated.
// https://democracy.cambridge.gov.uk/documents/s8872/171%20-%20211%20Cromwell%20Rd_lores.pdf
//
// December 2026 OSM extract for the gaps, depths and fronts. EA 1 m
// ranges (flight date unknown) guide the heights. Use common roofs to keep
// the ridge continuous over party walls. Missing end measurements on
// w129784591, w129784590, w129784585, w129784583, w430755248 and
// w430755415 take the height of the run. w430755413 has fitted eaves
// on edges 0 and 2. The Brampton row is seen from the opposite end.
const red = 'brick:#b7805c'
const buff = 'gault:#baa179'
const sand = 'brick:#bb8b62'
const ivory = 'render:#e0dccd'
const slate = '#49535c'
const pine = '#38534c'
const navy = '#394964'
const oxide = '#78443a'
const chalk = '#e7e3d8'
const terrace: HomeChange = {
  road: 'w824240993',
  edge: 2,
  wall: sand,
  roof: 'hip',
  overhang: 0.16,
  cover: 'plain:#695948',
  crest: '#5b4e45',
  trim: chalk,
  gutter: '#363635',
  frame: '#ecebe3',
  doorStyle: 'half',
  door: 0.78,
  porch: 'lean',
  hood: 'plain:#685543',
  paint: pine,
  stack: 'none',
  bay: {
    shape: 'canted',
    storeys: 2,
    wide: 2.36,
    out: 0.51,
    top: 'flat',
    at: 0.666,
    apron: 'render:#ebe7db',
    lights: 3,
  },
  lower: [],
  upperWindows: [[0.188, 0.67, 1, 4.99, 0.81]],
  heads: [2.3, 5.16],
  tall: [1.4, 1.25],
  glazing: 'top',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  screen: false,
  bins: false,
  thrift: true,
  flatBacks: true,
}
const canopy: HomeChange = { porch: 'canopy', hood: '#d6d2c8' }
const redStack: HomeChange = { stack: 'far', stackWall: red, stackHigh: 0.96, pots: 2 }
const narrow: HomeChange = { bay: { wide: 2.21, base: ivory }, upperWindows: [[0.192, 0.72, 1]] }
const peak: HomeChange = { gables: [{ wide: 2.67, top: 7.23, out: 0.54, wall: ivory, timber: '#514538' }] }
const end: HomeChange = { walls: { left: { lower: [[0.33, 0.94, 2]], upper: [[0.39, 0.84, 1]] } } }
const last: HomeChange = { walls: { right: { upper: [[0.4, 1.05, 2]] } } }

export default {
  homes: [
    // The broader pair faces the first turn, opposite the end of Pym Court.
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 7.08,
      eaves: 5.7,
      ridge: 7.4,
      wall: red,
      bay: false,
      door: 1.02,
      lower: [[0.666, 2.24, 4]],
      upperWindows: [
        [0.217, 1.16, 2],
        [0.67, 2.12, 3],
      ],
      homes: [
        ['w430755320', 'R', { ...end, ...redStack, ...canopy, garden: 'beds', paint: navy }],
        ['w129784587', 'L', { ...last, ...canopy, paint: oxide, upper: ivory, split: 2.83 }],
      ],
    },
    // Pym Court mouth. The first eight lie on one straight line.
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 6.65,
      eaves: 5.91,
      ridge: 7.68,
      homes: [
        ['w430755319', 'L', { ...end, ...redStack, paint: navy, garden: 'hedge' }],
        ['w430755314', 'R', { ...canopy, paint: chalk, garden: 'beds' }],
        ['w430755311', 'L', { ...narrow, paint: oxide, wall: red, garden: 'open', paving: 'block' }],
        ['w430755308', 'R', { ...redStack, paint: pine, garden: 'wall' }],
        ['w430755306', 'L', { ...canopy, wall: 'painted:#d6d1bb', paint: slate }],
        ['w430755303', 'R', { paint: navy, garden: 'beds', glazing: 'plain', paving: 'concrete' }],
        ['w430755297', 'L', { ...redStack, ...narrow, paint: chalk, garden: 'hedge' }],
        ['w129784591', 'R', { ...last, paint: oxide, porch: 'none', wall: red }],
      ],
    },
    // The second break in the terrace opens opposite the path into the green.
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 6.81,
      eaves: 5.96,
      ridge: 7.81,
      wall: 'brick:#b48864',
      cover: 'plain:#60534b',
      homes: [
        ['w430755295', 'L', { ...peak, ...end, paint: slate, garden: 'wall' }],
        ['w430755294', 'R', { ...canopy, paint: pine, ...redStack }],
        ['w430755293', 'L', { ...canopy, paint: navy, paving: 'block', garden: 'hedge' }],
        ['w430755291', 'R', { ...narrow, paint: oxide, garden: 'beds' }],
        ['w430755290', 'L', { ...redStack, paint: slate, upper: ivory, split: 2.8 }],
        ['w430755289', 'R', { paint: chalk, garden: 'hedge', porch: 'none' }],
        ['w430755288', 'L', { ...canopy, paint: pine, wall: sand, paving: 'block' }],
        ['w129784590', 'R', { ...peak, ...last, ...redStack, paint: navy, garden: 'beds' }],
      ],
    },
    // Third and fourth groups, opposite the green. The fourth has a
    // marginally lower crest. The slimmer landing window is repeated here.
    {
      type: 'rowOfFour',
      ...terrace,
      ...narrow,
      depth: 6.64,
      eaves: 5.85,
      ridge: 7.69,
      wall: sand,
      homes: [
        ['w430755286', 'R', { ...end, paint: oxide, garden: 'beds' }],
        ['w430755285', 'L', { ...redStack, paint: pine, porch: 'none' }],
        ['w430755284', 'R', { ...canopy, paint: slate, garden: 'wall', wall: red }],
        ['w430755283', 'L', { ...canopy, paint: chalk, upper: ivory, split: 2.81, garden: 'wall' }],
        ['w430755282', 'R', { ...redStack, paint: navy, paving: 'concrete' }],
        ['w430755281', 'L', { paint: oxide, garden: 'hedge' }],
        ['w430755280', 'R', { paint: chalk, porch: 'none', wall: 'painted:#ddd6c7', garden: 'beds' }],
        ['w129784585', 'L', { ...last, ...redStack, paint: pine }],
      ],
    },
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 6.59,
      eaves: 5.87,
      ridge: 7.58,
      wall: 'brick:#bd906b',
      cover: 'plain:#60544a',
      homes: [
        ['w430755279', 'L', { ...peak, ...end, ...canopy, paint: navy, garden: 'hedge' }],
        ['w430755278', 'R', { ...redStack, paint: slate, paving: 'block' }],
        ['w430755274', 'L', { paint: pine, garden: 'beds', wall: red }],
        ['w430755273', 'R', { ...narrow, ...canopy, paint: chalk }],
        ['w430755271', 'L', { ...redStack, ...canopy, paint: oxide, garden: 'wall' }],
        ['w430755270', 'R', { paint: slate, paving: 'block', upper: 'dash:#d8c9ae', split: 2.84 }],
        ['w430755269', 'L', { ...narrow, paint: navy, garden: 'beds' }],
        ['w129784583', 'R', { ...peak, ...last, ...redStack, paint: pine, garden: 'hedge' }],
      ],
    },
    // Across from Winstanley Court the terraces step back and gain depth.
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 7.08,
      eaves: 5.89,
      ridge: 7.7,
      wall: red,
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 2.37,
        out: 0.56,
        top: 'flat',
        at: 0.66,
        apron: ivory,
        lights: 3,
      },
      homes: [
        ['w129784592', 'R', { ...end, ...redStack, paint: pine, garden: 'beds' }],
        ['w430755267', 'L', { ...canopy, paint: oxide, garden: 'wall' }],
        ['w430755265', 'R', { ...canopy, paint: slate, paving: 'block' }],
        ['w430755262', 'L', { ...narrow, ...redStack, paint: navy, garden: 'hedge' }],
        ['w430755258', 'R', { paint: chalk, upper: ivory, split: 2.82, garden: 'open' }],
        ['w430755255', 'L', { ...narrow, paint: pine, garden: 'beds' }],
        ['w430755251', 'R', { ...redStack, paint: oxide, paving: 'block' }],
        ['w430755248', 'L', { ...last, paint: slate, garden: 'hedge' }],
      ],
    },
    // These are the northern pair of the row continued in the study of
    // numbers 116–126. Match its 5.7 m eaves and 7.9 m crest at the join.
    {
      type: 'rowOfFour',
      ...terrace,
      depth: 7.2,
      eaves: 5.7,
      ridge: 7.9,
      wall: 'brick:#bd8a60',
      cover: 'plain:#6b5a43',
      crest: '#64503f',
      drive: 'front',
      homes: [
        ['w430755244', 'L', { ...end, ...canopy, paint: navy, garden: 'beds' }],
        ['w430755241', 'R', { ...redStack, paint: pine, paving: 'concrete' }],
      ],
    },
    // Brampton Road, western frontage. Read from the south, with the
    // shallower eaves suggested by the two-slope fit at w430755413.
    {
      type: 'rowOfFour',
      ...terrace,
      road: 'w307506876',
      footway: 5.7,
      edge: 0,
      depth: 7.34,
      wall: buff,
      eaves: 5.45,
      ridge: 7.66,
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 2.1,
        out: 0.45,
        at: 0.63,
        top: 'flat',
        apron: 'dash:#ece9e0',
        lights: 3,
      },
      door: 0.71,
      upperWindows: [],
      heads: [2.14, 4.97],
      cover: 'plain:#644e43',
      homes: [
        // Keep the southern return open and bring the two doors together.
        ['w430755415', 'R', { paint: navy, porch: 'none', garden: 'open', paving: 'block' }],
        ['w430755413', 'L', { ...redStack, ...canopy, paint: oxide, garden: 'wall' }],
        ['w430755409', 'L', { ...canopy, paint: pine, garden: 'wall', paving: 'block' }],
        ['w430755400', 'R', { ...narrow, paint: slate, upper: ivory, split: 2.72 }],
        ['w430755396', 'L', { ...redStack, paint: chalk, garden: 'hedge' }],
      ],
    },
  ],
} satisfies StreetStudy
