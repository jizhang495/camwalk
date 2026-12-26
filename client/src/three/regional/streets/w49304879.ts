import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Chantry Close. Cambridge City Council's draft SHLAA (28 June 2011) records
// ten single-storey houses, permission C/64/0604, gardens and garages.
// https://democracy.cambridge.gov.uk/documents/s6692/West%20Chesterton.pdf
// Pitched roofs in the 2021 EPCs for 4 and 7, for example
// https://streetscan.co.uk/property/7-chantry-close-cambridge-cb4-1ar
// EA 1 m composite, 2022 edition: 3.3 and 3.5 m returns on w166372199
// and w190914201. Shallow pitches and the heights of the other pair,
// straight terrace and garages are estimates. The OSM plan at b4224293
// places two pairs of rows on separate private walks. Entries face
// those walks. Bays, finishes, roof breaks and garage count inferred.
const bungalow = {
  roof: 'gable',
  eaves: 2.65,
  ridge: 3.65,
  overhang: 0.23,
  cover: 'concrete:#615a50',
  wall: 'gault:#c1a877',
  head: 2.2,
  sizes: { W: [2.4, 1.52, 3], w: [1.4, 1.2, 2], s: [0.92, 0.62, 1] },
  trim: '#edece5',
  frame: '#e8e6dd',
  gutter: '#41443f',
  paths: undefined,
} satisfies BlockOptions

export default {
  blocks: [
    // Western path w49304881. The backs of the first pair face the Crescent.
    [
      'w166372189',
      'store',
      {
        ...bungalow,
        front: 5,
        door: '#385d59',
        walls: {
          1: ['wFW'],
          2: ['s.'],
          3: ['Wdsw'],
          5: ['wsdW'],
          6: ['.s'],
          7: ['WFw'],
        },
      },
    ],
    [
      'w166372195',
      'store',
      {
        ...bungalow,
        front: 3,
        door: '#526375',
        wall: 'gault:#bba378',
        walls: { 0: ['s.'], 1: ['wFWWFwwFW'], 2: ['.s'], 3: ['WdswwsdWWdsw'] },
      },
    ],
    // Eastern path w49304880, stepped rows with the centre bungalow
    // standing forward of its two neighbours.
    [
      'w166372199',
      'store',
      {
        ...bungalow,
        front: 7,
        ridge: 3.5,
        door: '#754a43',
        walls: {
          1: ['wFW'],
          3: ['WFw'],
          4: ['s.'],
          5: ['wsdW'],
          7: ['Wdsw'],
          9: ['wsdW'],
          10: ['.s'],
          11: ['WFw'],
        },
      },
    ],
    [
      'w190914201',
      'store',
      {
        ...bungalow,
        front: 1,
        ridge: 3.75,
        door: '#364c54',
        walls: { 1: ['wsdW'], 2: ['.s'], 3: ['WFw'], 5: ['wFW'], 6: ['s.'], 7: ['Wdsw'] },
      },
    ],
    [
      'w190914200',
      'store',
      {
        front: 3,
        eaves: 2.55,
        ridge: 2.55,
        cover: 'felt:#686965',
        wall: 'gault:#b4996d',
        garageDoor: '#757f80',
        walls: { 3: ['GGGGGG'] },
      },
    ],
  ],
} satisfies StreetStudy
