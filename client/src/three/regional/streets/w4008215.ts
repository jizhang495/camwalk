import type { Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D10 B185 w130125956. Although the Sherbourne Close turning is closer,
// the 2020 photograph places both square bays on Green End Road.
// https://www.rightmove.co.uk/house-prices/details/fe919f19-e145-46ce-9f44-3d531848b40e
const white = '#ebece7'
const closed = { lower: [] }
const bay: Wing = {
  eaves: 2.493,
  roof: 'flat',
  trim: white,
  wall: 'brick:#a86142',
  walls: {
    front: { lower: [[0.5, 2.721, 3, 2.407, 1.516]] },
    left: closed,
    right: closed,
  },
}

export default {
  homes: [
    {
      type: 'detached',
      road: 'w53019315',
      edge: 1,
      eaves: 5.278,
      ridge: 7.894,
      cover: 'concrete:#5b5144',
      roof: 'hip',
      trim: '#433c31',
      wall: 'dash:#ded3b1',
      frame: white,
      glazing: 'top',
      gutter: '#332f29',
      stack: 'left',
      stackWall: 'gault:#99886e',
      stackHigh: 1.178,
      pots: 2,
      bay: false,
      lower: [],
      upperWindows: [
        [0.209, 1.978, 3],
        [0.469, 0.706, 1],
        [0.765, 2.182, 3],
      ],
      heads: [2.416, 5.031],
      tall: [1.449, 1.249],
      door: 4.225,
      paint: white,
      doorStyle: 'fan',
      porch: 'none',
      add: [
        { at: [0.283, 3.379, -0.722, 0], wing: bay },
        { at: [5.762, 8.858, -0.722, 0], wing: bay },
      ],
      drive: 'full',
      garden: 'open',
      paving: 'gravel',
      bins: false,
      screen: false,
      homes: [['w130125956', 'L']],
    },
  ],
} satisfies StreetStudy
