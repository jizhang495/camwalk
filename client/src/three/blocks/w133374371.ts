import type { BuildingDetail } from './types'
import { board, entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// One unbroken ridge, three narrow middle units and larger end bays.
// McDonald Architects drawing 1130-008 A, 2012. The shutter pair at
// 2 and 3 follows JLL's refurbishment details.
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2024/05/3-coldhams-road-brochure.pdf
const blue = 'enamel:#245d9a',
  graphite = 'metal:#414a54',
  frame = 'metal:#adb4ba'
const divisions = [0.22, 15.7, 27.5, 39.4, 51.3, 70.16]

export default {
  id: 'w133374371',
  name: 'Coldhams Road Industrial Estate, Units 1–5',
  view: [2137.8, -374.9, 2140.112, -391.659, 2.82],
  eaves: 5.55,
  roofRise: 0.85,
  wall: 'brick:#ad6d50',
  roof: 'metal:#8d959e',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 3,
        section: [
          [0, 5.55],
          [9.07, 6.4],
          [18.16, 5.55],
        ],
        brick: 'brick:#ad6d50',
        dado: 2.76,
        cladding: 'metal:#515968',
        flashing: graphite,
        roof: 'metal:#8d959e',
        rooflights: [3.84, 11.66, 18.6, 24.5, 30.5, 36.4, 42.44, 48.22, 54.64, 60.85, 67.11],
      },
      (side, i) => {
        const { w, grade } = side
        if (i === 3) {
          for (const x of divisions) pipe(side, x, graphite)
          for (const [index, x] of [1.52, 17, 38.15, 40.58, 52.6].entries()) {
            k.sign(x, 4.61, 0.069, 0.99, 1.29, String(index + 1), 'transparent', '#f0f2ef', 0, {
              font: 'Arial,sans-serif',
              border: false,
              height: 0.95,
            })
          }
          // End unit on the road and the two handed middle bays.
          windowBay(side, 3.77, 4.69, grade(3.77) + 0.83, 2.46, 4, frame)
          entrance(side, 7.52, 1.71, blue)
          shutter(side, 11.75, 4.58, 4.31, 'enamel:#375f8a')
          windowBay(side, 18.29, 3.62, grade(18.29) + 0.8, 2.36, 3, frame)
          entrance(side, 21.12, 1.18, blue, false, 2.36)
          shutter(side, 24.51, 4.3, 4.26, blue)
          shutter(side, 30.44, 4.3, 4.26, blue)
          entrance(side, 33.91, 1.18, blue, false, 2.36)
          windowBay(side, 36.76, 3.67, grade(36.76) + 0.82, 2.36, 3, frame)
          windowBay(side, 41.77, 3.35, 0.67, 2.28, 3)
          entrance(side, 44.77, 1.89, graphite)
          shutter(side, 48.54, 4.07, 4.18, 'enamel:#294e7a')
          board(k, 43.17, 3.41, 6.16, 0.95, 'QVS ELECTRICAL', '#fbfafa', '#1a4571')
          shutter(side, 55.68, 4.61, 4.32, 'enamel:#27558d')
          entrance(side, 60.3, 1.38, blue, false, 2.34)
          windowBay(side, 65.04, 6.25, grade(65.04) + 0.9, 2.19, 5, frame)
          for (const x of [7.52, 21.12, 33.91, 44.77, 60.3]) {
            k.box(x, 2.748, 0.095, 0.498, 0.177, 0.204, graphite)
            k.box(x, 2.716, 0.203, 0.436, 0.084, 0.029, '#fff0c9')
          }
        } else if (i === 1) {
          for (const x of divisions) pipe(side, w - x, graphite)
          for (const x of [2.8, 20.61, 33.09, 50.72, 65.85]) exitDoor(side, x, 'enamel:#8e4635')
          for (const x of [8.1, 26.15, 39.32, 46.08, 60.5]) windowBay(side, x, 2.17, 3.58, 4.4, 3, frame)
        } else if (i === 2) {
          windowBay(side, 12.61, 5.82, 1.08, 2.52, 5, frame)
          exitDoor(side, 6.95, graphite)
          pipe(side, 0.34)
        } else {
          windowBay(side, 11.82, 2.45, 3.61, 4.43, 3, frame)
          pipe(side, w - 0.34)
        }
      }
    )
  },
} satisfies BuildingDetail
