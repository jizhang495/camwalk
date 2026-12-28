import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Cambridge Riverside, west of Kingsley Walk. Berkeley's plan sets out
// *ten* homes, with three floors at 5 and 6, four at the remaining eight.
// Integral garages, oak entrances with a glazed panel, aluminium joinery
// and folding garden doors. Rear first-floor sitting rooms except at
// 5 and 6. The four-storey end has windows in its return.
// https://media.onthemarket.com/properties/919645/doc_0_1.pdf#page=13
// https://www.onthemarket.com/details/11316542/
// The number of townhouses is also in the 7 December 2022 planning minutes.
// https://democracy.cambridge.gov.uk/documents/s61962/Minutes%20Public%20Pack%2007122022%20Planning.pdf#page=6
// OSM has ten equal plots. Use these divisions even for the central pair
// which the plans show slightly wider. The direction of the garage pairs,
// placement of the upper lights and finishes are estimated. EA suggests
// around two metres of roof above the upper floor in the taller houses.
const townhouse: BlockOptions = {
  front: 1,
  floors: 4,
  eaves: 10.86,
  ridge: 12.87,
  roof: 'gable',
  ridges: 'along',
  parapet: 0,
  cover: 'zinc:#53595b',
  crown: 4.6,
  overhang: 0.11,
  canopy: 'none',
  trim: '#4c5051',
  wall: 'gault:#b9a27e',
  base: 'brick:#90725a',
  upper: 'zinc:#64696b',
  frame: '#3c4243',
  door: '#966c44',
  garageDoor: '#53565a',
  rail: '#383e41',
  usual: ['.'],
  sizes: { G: [3.22, 2.19, 1], F: [2.46, 2.06, 3], W: [2.43, 1.62, 3], J: [2.65, 2.12, 3], w: [1.23, 1.62, 2] },
}
const left: BlockOptions = {
  ...townhouse,
  widths: { 1: [2.5, 4.02] },
  walls: { 1: ['nW', 'wW', 'wJ', 'dG'], 3: ['nnW', 'wwW', 'wFF', 'XXX'] },
}
const right: BlockOptions = {
  ...townhouse,
  widths: { 1: [4.02, 2.5] },
  walls: { 1: ['Wn', 'Ww', 'Jw', 'Gd'], 3: ['Wnn', 'Www', 'FFw', 'XXX'] },
}
const lower: BlockOptions = {
  ...townhouse,
  floors: 3,
  eaves: 9.34,
  ridge: 12.48,
  upper: 'gault:#b9a27e',
  cover: 'zinc:#545758',
  crown: 5.6,
}

// Cambridge Riverside. The two northern blocks have faceted ends with
// deep balconies towards the river. Follow the Cambridge 2000 photograph
// of Keynes House dated 5 June 2013 for the stacked decks and top floor.
// https://www.cambridge2000.com/cambridge2000/html/2013/P60518902.html
// Views within the courts and the stepped approach from Newmarket Road:
// https://www.rightmove.co.uk/properties/172879877
// https://search.savills.com/property-detail/gbcarecal120026l
// https://search.savills.com/property-detail/gbcarecal130088l
// EA separates the parapet and recessed upper floor. The exact recesses,
// returns onto the gardens and lobbies are estimated. Keep decks away
// from party boundaries between Newton Court and the U-shaped east range.
const court: BlockOptions = {
  floors: 4,
  wall: 'gault:#bda682',
  base: 'gault:#b19b78',
  frame: '#393d40',
  panel: 'plank:#987254',
  balcony: [1.24],
  rail: '#363b3e',
  slab: '#c7c5bc',
  trim: '#5f6363',
  parapet: 0.29,
  usual: ['FwP'],
  pitch: 3.2,
  canopy: 'slab',
  door: '#454a4b',
  sizes: { F: [1.67, 2.12, 2], J: [1.92, 2.13, 2], W: [2.42, 1.64, 3] },
  top: { back: 1.47, high: 2.91, wall: 'zinc:#5d6264', usual: ['FWF'] },
}

// Looking west down the Elizabeth Way approach, Hugh Venables, 14 June 2014.
// https://www.geograph.org.uk/photo/4040280
// The two shaded corners have quieter buff brick, weathered boards and
// blue-grey metalwork. The south plinth and the north corner decks follow
// these openings in places/kingsleyWalkEdge.ts. Colours are estimates.
const approach = {
  ...court,
  wall: 'gault:#ab9b7b:#a99e87:0.44',
  base: 'gault:#a59678:#a39882:0.44',
  frame: '#46555d',
  panel: 'plank:#bda995',
  rail: '#51616a',
  slab: '#424d54',
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w335604932',
      'cityFlats',
      { ...left, walls: { ...left.walls, 0: ['.n..n.', '.w..w.', '.w..w.', '....w.'] } },
    ],
    ['w583379801', 'cityFlats', right],
    ['w583379800', 'cityFlats', left],
    [
      'w583379799',
      'cityFlats',
      {
        ...right,
        wall: 'gault:#b59d7a',
        walls: { 1: ['Fn', 'Ww', 'Jw', 'Gd'], 3: ['Wnn', 'Www', 'FFw', 'XXX'] },
      },
    ],
    [
      'w583379798',
      'cityFlats',
      { ...lower, widths: left.widths, walls: { 1: ['wW', 'FJ', 'dG'], 3: ['Wnw', 'wnW', 'XXX'] } },
    ],
    [
      'w583379797',
      'cityFlats',
      { ...lower, widths: right.widths, walls: { 1: ['Ww', 'JF', 'Gd'], 3: ['wnW', 'Wnw', 'XXX'] } },
    ],
    [
      'w583379796',
      'cityFlats',
      {
        ...left,
        wall: 'gault:#b59d7a',
        walls: { 1: ['nF', 'wW', 'wJ', 'dG'], 3: ['nnW', 'wwW', 'wFF', 'XXX'] },
      },
    ],
    ['w583379795', 'cityFlats', right],
    [
      'w583379794',
      'cityFlats',
      { ...left, walls: { 1: ['nF', 'wW', 'wJ', 'dG'], 3: ['nWW', 'wwW', 'wFF', 'XXX'] } },
    ],
    [
      'w583379793',
      'cityFlats',
      { ...right, walls: { ...right.walls, 2: ['.n..n.', '.w..w.', '.w..w.', '.w....'] } },
    ],
    // Marlowe. The eastern flank runs through to the canted river end.
    [
      'w204519910',
      'cityFlats',
      {
        ...court,
        front: 2,
        eaves: 12.08,
        ridge: 12.08,
        walls: {
          1: ['wPBFw', 'wPFFw'],
          2: ['FPgPF', 'FPDPF'],
          3: ['wFBwFPBFwFPBw', 'wFFwFPFFwFPFw'],
          4: ['FB', 'FF'],
          5: ['BB', 'FF'],
          6: ['BF', 'FF'],
          7: ['BP', 'FP'],
          8: ['PFBwFPBF', 'PFFwFPFF'],
          9: ['FJwFP', 'FFwFP'],
        },
        top: { ...court.top!, back: 1.34, keep: [4, 5, 6], walls: { 4: ['FF'], 5: ['X'], 6: ['FF'] } },
      },
    ],
    // Keynes. A deeper southern wing faces Kingsley Walk.
    [
      'w204519909',
      'cityFlats',
      {
        ...approach,
        front: 0,
        eaves: 12.02,
        ridge: 12.02,
        balcony: [1.38],
        // Three tall lights behind the corner deck. W stays shorter on the penthouse.
        sizes: { ...court.sizes, s: [2.42, 2.12, 3] },
        walls: {
          0: ['wFBPwgFPBwF', 'wFFPwDFPFwF'],
          1: ['sPwBFPwBFPwBFP', 'sPwFFPwFFPwFFP'],
          2: ['FB', 'FF'],
          3: ['BB', 'FF'],
          4: ['BF', 'FF'],
          5: ['BP', 'FP'],
          6: ['FBRwFPBF', 'FFFwFPFF'],
          7: ['FJwFP', 'FFwFP'],
          8: ['wPgPw', 'wPDPw'],
        },
        top: {
          ...court.top!,
          back: 1.48,
          high: 3.08,
          keep: [2, 3, 4],
          walls: { 2: ['FF'], 3: ['X'], 4: ['FF'] },
        },
      },
    ],
    // Newton Court. Long entrance side towards the town houses.
    [
      'w204544431',
      'cityFlats',
      {
        ...court,
        front: 3,
        eaves: 11.47,
        ridge: 11.47,
        wall: 'gault:#baa17f',
        walls: {
          3: ['BFPwBFgPFBwFPgFwBPFB', 'FFPwFFDPFFwFPDFwFPFF'],
          2: ['FwBPFwB', 'FwFPFwF'],
          0: ['BFwgPFB', 'FFwDPFF'],
        },
        top: { ...court.top!, back: 1.82, high: 3.13 },
      },
    ],
    // The open end of the court looks west. Outer face towards Elizabeth Way.
    [
      'w583379802',
      'cityFlats',
      {
        ...approach,
        wall: 'gault:#b9ae8d:#b5ac93:0.44',
        base: 'gault:#b3a787:#b1a68c:0.44',
        front: 8,
        eaves: 11.62,
        ridge: 11.62,
        // The narrow light alternates sides of one boarded opening.
        widths: {
          5: [...Array<number>(20).fill(3.15), 0.73, 1.14, 1.14, 0.47, 2.82],
          6: [2.82, 3.62, 3.22, 3.22],
        },
        sizes: { ...court.sizes, n: [0.84, 2.08, 1], J: [1.76, 2.12, 2] },
        walls: {
          0: ['FPwBFPwBFPw', 'FPwFFPwFFPw'],
          1: ['BwPwgFPB', 'FwPwDFPF'],
          2: ['wPFBwPFBwPF', 'wPFFwPFFwPF'],
          4: ['BFPwFPBFwFPwBFPwF', 'FFPwFPFFwFPwFFPwF'],
          5: [
            'FJwPFFJwPFFJwPFFJwPF.n..J',
            'FJwPFFJwPFFJwPFFJwPF..n.J',
            'FJwPFFJwPFFJwPFFJwPF.n..J',
            'FFwPFFFwPFFFwPFFFwPF..n.F',
          ],
          6: ['n.wP'],
          8: ['FBRwFPgFwPFB', 'FFFwFPDFwPFF'],
        },
        top: { ...court.top!, back: 1.52, high: 2.82 },
      },
    ],
    // Brooke rises a further floor at the Newmarket Road junction.
    [
      'w204544432',
      'cityFlats',
      {
        ...court,
        front: 2,
        eaves: 14.83,
        ridge: 14.83,
        floors: 5,
        walls: {
          0: ['FPBwFwBPF', 'FPFwFwFPF'],
          1: ['BFPFB', 'FFPFF'],
          2: ['BFPwgFPFB', 'FFPwDFPFF'],
          4: ['PFJ', 'PFF'],
          7: ['wBw', 'wFw'],
        },
        top: { ...court.top!, back: 1.37, high: 3.12, roof: 'mono', rise: 0.67 },
      },
    ],
  ],
} satisfies StreetStudy
