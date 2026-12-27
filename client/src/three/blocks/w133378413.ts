import type { BuildingDetail } from './types'
import { entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// The east range of Restwell House on the 2011 council site plan (617).
// The workshop opens inwards, onto the yard around the small island.
// The long section continues past the first step. A narrower pitch
// returns over the extension on the common side, ending at the second step.
const brown = 'metal:#6b5143',
  edge = 'metal:#3e3733',
  cream = 'metal:#d1c6ae'

export default {
  id: 'w133378413',
  name: 'Restwell House, east workshops',
  view: [2155.8, -506.9, 2162.79, -508.79, 2.73],
  eaves: 5.2,
  roofRise: 2.2,
  wall: brown,
  roof: 'metal:#756e66',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 6,
        section: [
          [0, 5.2],
          [7.34, 7.4],
          [14.68, 5.2],
          [19.2, 6.5],
          [23.78, 5.2],
        ],
        brick: 'brick:#9c6d50',
        dado: 1.15,
        cladding: brown,
        flashing: edge,
        roof: 'metal:#756e66',
        rooflights: [4.12, 12.4, 20.66, 28.84, 36.93, 45.19, 53.38],
        vents: [
          [16.26, 6.4],
          [33.72, 6.4],
          [40.83, 18.43],
        ],
      },
      (side, i) => {
        const { w } = side
        if (i === 6) {
          // Keep the first 20.8 m blind behind the north return, w133378410.
          side.from = 20.86
          pipe(side, 21.12, edge)
          shutter(side, 24.55, 4.54, 4.08, 'enamel:#625951')
          exitDoor(side, 28.31, edge)
          windowBay(side, 31.36, 3.64, 1.19, 2.5, 3, cream)
          entrance(side, 35.67, 1.32, cream, false, 2.43)
          shutter(side, 39.65, 4.37, 4.19, 'enamel:#454949')
          pipe(side, 42.67, edge)
          for (const x of [46.22, 54.2]) {
            windowBay(side, x, 4.55, 0.94, 2.44, 4, cream)
            windowBay(side, x, 4.55, 3.21, 4.55, 4, cream)
          }
          entrance(side, 50.24, 1.86, edge)
          k.box(50.24, 2.77, 0.335, 2.9, 0.135, 0.827, edge)
          pipe(side, w - 0.29, edge)
          for (const x of [28.31, 35.67, 50.24]) {
            k.box(x, 2.948, 0.106, 0.506, 0.17, 0.22, edge)
            k.box(x, 2.918, 0.221, 0.418, 0.084, 0.053, '#e9e0cd')
          }
        } else if (i === 7) {
          windowBay(side, 4.07, 4.91, 1.04, 2.46, 4, cream)
          windowBay(side, 4.07, 4.91, 3.24, 4.53, 4, cream)
          exitDoor(side, 11.02, edge, 1.68)
          pipe(side, 14.67, edge)
          windowBay(side, 18.44, 4.76, 3.11, 4.21, 4)
        } else if (i === 0) {
          windowBay(side, 4.31, 4.42, 3.28, 4.21, 4)
          pipe(side, w - 0.32, edge)
        } else if (i === 2) {
          pipe(side, 0.41, edge)
          for (const x of [4.36, 12.11]) windowBay(side, x, 4.13, 3.26, 4.2, 4)
          exitDoor(side, 16.09, edge)
          pipe(side, w - 0.27, edge)
        } else if (i === 3) {
          windowBay(side, 4.49, 3.34, 3.49, 4.24, 3)
        } else if (i === 4) {
          // Long back wall beside the fence. High lights above the brickwork.
          for (const x of [4.71, 13.12, 21.48]) windowBay(side, x, 4.37, 3.4, 4.22, 4)
          exitDoor(side, 9.04, 'enamel:#644d41')
          pipe(side, 17.41, edge)
          pipe(side, w - 0.33, edge)
        } else if (i === 5) {
          windowBay(side, 6.45, 3.76, 3.34, 4.26, 4)
        }
      }
    )
  },
} satisfies BuildingDetail
