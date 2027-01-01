import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Gilbert Close, seen across the green from Histon Road in 2018.
// https://www.geograph.org.uk/photo/5936239
// Matched two-storey brick ranges, with white vertical glazing over
// recessed entrances. The EA 1 m composite gives a 6.7 m ridge and
// picks out the short cross wings behind the street. The rear windows,
// depth of each recess and hidden ends are estimates.
const flats: BlockOptions = {
  floors: 2,
  eaves: 5.29,
  ridge: 6.71,
  overhang: 0.18,
  wall: 'gault:#bba483:#9e8970:0.5',
  cover: 'concrete:#565049',
  trim: '#756c5a',
  gutter: '#4f514c',
  frame: '#edece5',
  sill: '#dad8cd',
  panel: 'brick:#77624b',
  canopy: 'none',
  head: 2.3,
  sizes: {
    W: [2.38, 1.33, 4],
    w: [1.42, 1.39, 2],
    n: [0.88, 1.43, 1],
    F: [3.15, 2.27, 6],
    R: [3.15, 2.27, 3],
    T: [2.25, 2.35, 0],
  },
  paths: false,
}

const stair = ['WwnFnwW', 'WwnRnwW']
const widths = [3.56, 2.41, 1.81, 3.5, 1.81, 2.41, 3.56]
const wings = {
  0: ['WnW'],
  4: ['wWw'],
  8: ['WnW'],
}

export default {
  blocks: [
    [
      'w175730290',
      'councilFlats',
      {
        ...flats,
        front: 12,
        // The path through the pair lies on their shared line in the
        // map. Fit it in the projecting bay immediately to its west.
        // The matching aprons are part of histonRoadside.
        walls: { ...wings, 10: ['n', 'T'], 12: stair, 13: ['nw'] },
        widths: { 12: widths },
      },
    ],
    [
      'w175730277',
      'councilFlats',
      {
        ...flats,
        front: 10,
        walls: { ...wings, 9: ['wn'], 10: stair, 12: ['n'] },
        widths: { 10: widths },
      },
    ],
  ],
} satisfies StreetStudy
