import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cromwell Road, on the approach to Coldhams Lane. Cromwell Park started in
// 1934 (https://capturingcambridge.org/romsey/cromwell-road/cromwell-park-estate/).
// For the local brick, render, bays and tiles see https://www.onthemarket.com/details/10361840/
// OSM footprints and EA 1 m heights. Colours, joinery, gardens and the age
// and roof of the small building beside the junction are estimates.

const landing: WallPlan = { lower: [[0.68, 0.76, 1]], upper: [[0.52, 0.86, 1]] }
const endWindows: WallPlan = {
  lower: [[0.34, 1.22, 2]],
  upper: [
    [0.28, 0.84, 1],
    [0.67, 0.96, 2],
  ],
}
const rearWindows: WallPlan = {
  door: 0.29,
  lower: [[0.7, 1.85, 3]],
  upper: [
    [0.26, 1.22, 2],
    [0.7, 1.8, 3],
  ],
}

export default {
  homes: [
    // Shallow plan on the lane, with no height return. Keep the forecourt open.
    {
      type: 'infill',
      edge: 2,
      depth: 5.5,
      eaves: 5.3,
      ridge: 7.05,
      wall: 'gault:#bc9f75',
      cover: 'concrete:#564d47',
      porch: 'hood',
      frame: '#4e5353',
      garden: 'open',
      drive: 'none',
      paving: 'block',
      homes: [['w1279377849', 'R', { paint: '#37454b', walls: { rear: rearWindows, left: landing } }]],
    },
    // The terrace turns with Cromwell Road. The service lane passes the backs.
    {
      type: 'renderedRow',
      edge: 2,
      depth: 7.2,
      eaves: 5.4,
      ridge: 7.75,
      wall: 'brick:#975f4c',
      upper: 'render:#e8ddc2',
      split: 2.68,
      sides: 'gault:#bda476',
      cover: 'plain:#735043',
      stackWall: 'brick:#975f4c',
      stackHigh: 0.94,
      bay: { wide: 2.48, apron: 'render:#eeeade' },
      gutter: '#373a38',
      garden: 'wall',
      gardenWall: 'brick:#975f4c',
      homes: [
        [
          'w430755326',
          'L',
          {
            paint: '#334954',
            garden: 'privet',
            doorStyle: 'stained',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
        [
          'w430755325',
          'R',
          { paint: '#733d36', drive: 'front', paving: 'block', glazing: 'plain', loft: ['light'] },
        ],
        [
          'w430755322',
          'L',
          { paint: '#29443c', upper: 'dash:#cabd9f', garden: 'hedge', paving: 'flags', doorStyle: 'panel' },
        ],
        [
          'w430755321',
          'R',
          {
            paint: '#414142',
            drive: 'front',
            paving: 'gravel',
            garden: 'open',
            walls: { right: landing },
            frame: '#d8d7cb',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
