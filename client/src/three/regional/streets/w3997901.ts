import type { StreetStudy } from '../streetStudies'

// Northern edge of Champneys Walk and Newnham College. The Old Labs
// belong to the Champneys group. The tall laboratory is a single
// storey with two gables, approached from the east.
// https://newn.cam.ac.uk/about/architecture/the-champneys-buildings
// https://en.wikipedia.org/wiki/Listed_buildings_in_Cambridge_(west)
// OSM footprints, EA 2022 survey except w209556827. Estimated brick
// dressings, laboratory glazing, store uses and rear doors. The houses on
// both sides of the road have their own painter in champneysWalk.
export default {
  blocks: [
    [
      'w160958902',
      'store',
      {
        front: 2,
        eaves: 5,
        ridge: 7,
        wall: 'brick:#ac573e',
        cover: 'plain:#8f4d3e',
        roof: 'zigzag',
        gables: 2,
        frame: '#eeeadd',
        door: '#355047',
        glazing: 'bars',
        sill: '#eeeadd',
        lintel: 'gault:#d2be96',
        head: 3.63,
        canopy: 'gable',
        walls: { 1: ['WWWW'], 2: ['WWDWW'], 3: ['wWWw'], 4: ['WWwW'] },
        sizes: { W: [1.97, 2.64, 3], w: [1.28, 2.44, 2], D: [1.86, 2.69, 2] },
        bands: [
          [0.67, 0.15, 'gault:#d2be96'],
          [4.62, 0.22, 'gault:#d2be96'],
        ],
        stacks: [
          [4.43, 11.15, 3],
          [13.2, 11.15, 3],
        ],
      },
    ],
    [
      'w175103915',
      'store',
      {
        front: 2,
        eaves: 4.1,
        ridge: 5.5,
        roof: 'gable',
        wall: 'brick:#a5604d',
        cover: 'plain:#96543e',
        street: ['wLwdw'],
        usual: ['s'],
        pitch: 3.47,
        door: '#544d45',
        roofLights: 5.48,
      },
    ],
    [
      'w209556827',
      'store',
      {
        front: 2,
        eaves: 2.82,
        ridge: 4.04,
        wall: 'brick:#b27755',
        cover: 'plain:#8e5944',
        roof: 'hip',
        door: '#355047',
        street: ['dW'],
        usual: ['s'],
        pitch: 4.48,
      },
    ],
    [
      'w350583600',
      'store',
      {
        front: 1,
        eaves: 3.9,
        ridge: 5.6,
        roof: 'gable',
        wall: 'gault:#ceaf82',
        cover: 'plain:#835542',
        frame: '#eeeadd',
        door: '#53463e',
        walls: { 1: ['GGGd'], 3: ['swsw'] },
        garageDoor: '#56493d',
        lintel: 'brick:#a6553c',
      },
    ],
  ],
} satisfies StreetStudy
