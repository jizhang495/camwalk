import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { board, entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// McDonald Architects 1130-008, 009 and 011, January 2012, in the
// East Area Committee papers for 21 June, printed pages 90–92.
// https://democracy.cambridge.gov.uk/documents/g702/Public%20reports%20pack%2021st-Jun-2012%2019.00%20East%20Area%20Committee.pdf?T=10#page=106
// The marketed building is one Unit 8. Keep the two mezzanine window
// groups in different planes, but a single goods door on the forecourt.
const grey = 'metal:#575f68',
  silver = 'metal:#929a9e'
function counter(k: Kit, w: number) {
  k.box(0, 0.47, -0.34, w - 0.04, 0.94, 0.31, '#314e70')
  k.box(0, 0.96, -0.33, w - 0.03, 0.056, 0.39, '#c4c3bb')
  for (const y of [1.4, 1.84]) {
    k.box(0, y, -0.424, w - 0.05, 0.044, 0.242, grey)
    for (let j = 0; j < 5; j++) {
      const x = ((j - 2) * w) / 5
      k.box(x, y + 0.16, -0.41, w * 0.14, 0.254, 0.207, j % 2 ? '#b27645' : '#e5dfca')
      k.box(x, y + 0.21, -0.302, w * 0.082, 0.065, 0.022, '#426590')
    }
  }
}

export default {
  id: 'w707589120',
  name: 'Edmundson Electrical, Coldhams Road',
  view: [2166.393, -310.802, 2170.663, -329.809, 3.42],
  eaves: 7.6,
  roofRise: 1,
  roof: silver,
  wall: 'metal:#a7aeb1',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 4,
        section: [
          [0, 7.6],
          [11.63, 8.6],
          [23.38, 7.6],
        ],
        cladding: 'metal:#a7aeb1',
        brick: 'painted:#73787b',
        dado: 0.29,
        flashing: grey,
        roof: silver,
        rooflights: [2.85, 8.69, 14.5, 20.3, 26.1, 31.9],
        vents: [
          [6, 7.5],
          [18, 15.6],
          [29, 7.5],
        ],
      },
      (side, i) => {
        const { w } = side
        if (i === 5) {
          windowBay(side, 4.25, 3.58, 0.13, 2.58, 4, grey, counter)
          entrance(side, 6.71, 1.15, grey, false, 2.53)
          shutter(side, 9.8, 3.84, 4.34, 'enamel:#42526c')
          windowBay(side, 18.34, 4.75, 0.16, 2.55, 5, grey)
          board(k, 4.77, 4.06, 5.87, 1.14, 'EDMUNDSON ELECTRICAL', '#193e78', '#f5f6f7')
          board(k, 6.55, 2.94, 2.26, 0.45, 'SALES COUNTER', '#214883', '#fbfbf4')
          board(k, 1.18, 5.78, 1.29, 1.82, '8', '#505a62', '#faf9f4')
          for (const x of [0.25, w - 0.25]) pipe(side, x, grey)
          for (const x of [3.45, 13.2, 19.15]) {
            k.box(x, 6.82, 0.103, 0.482, 0.196, 0.207, grey)
            k.box(x, 6.78, 0.212, 0.394, 0.108, 0.042, '#fff7d4')
          }
        } else if (i === 3) {
          exitDoor(side, 3.15, grey, 1.91)
          exitDoor(side, 10.16, grey, 1.91)
          windowBay(side, 14.39, 3.8, 3.45, 4.61, 4, grey)
          pipe(side, w - 0.31)
        } else if (i === 1) {
          // Office in the south-east corner looks north over the yard.
          windowBay(side, 2.72, 3.75, 3.45, 4.61, 4, grey)
          pipe(side, 0.26)
        } else {
          // Continually sheeted east and west returns with deeper verge
          // folds around the loading frontage and at grid C.
          for (const x of [0.16, w - 0.16]) k.box(x, 3.84, 0.053, 0.276, 7.48, 0.145, grey)
          if (i === 2 || i === 4) pipe(side, 0.51)
        }
      }
    )
  },
} satisfies BuildingDetail
