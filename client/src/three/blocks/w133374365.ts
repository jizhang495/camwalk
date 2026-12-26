import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { board, entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// Unit 6 is the western of the two detached sheds on drawing 1130-008 A.
// https://www.howdens.com/find-a-depot/cambridge
// Cabinet faces and a worktop in the glazed trade-counter bay. The
// arrangement is an estimate. Leave the lane through to units 1–5 open.
function joinery(k: Kit, w: number) {
  const oak = '#ba9068',
    green = '#61776e',
    white = '#e3ddd0'
  for (let i = 0; i < 6; i++) {
    const x = ((i - 2.5) * w) / 6,
      width = w / 6 - 0.02
    const shade = i < 3 ? green : oak
    k.box(x, 0.445, -0.33, width, 0.89, 0.29, shade)
    k.box(x, 0.43, -0.18, width - 0.12, 0.651, 0.027, i < 3 ? '#475f55' : '#987453')
    k.box(x, 0.742, -0.14, 0.212, 0.029, 0.051, 'metal:#c6b18a')
    if (i === 2 || i === 3) continue
    k.box(x, 1.78, -0.366, width, 0.66, 0.199, white)
    k.box(x + (i % 2 ? -0.27 : 0.27), 1.615, -0.244, 0.031, 0.187, 0.058, oak)
  }
  k.box(0, 0.915, -0.329, w - 0.025, 0.056, 0.366, 'stone:#e9e8df')
  k.box(0, 1.077, -0.265, 0.52, 0.269, 0.13, 'metal:#565857')
}
const charcoal = 'metal:#41474c',
  bright = 'enamel:#e0e5e4'

export default {
  id: 'w133374365',
  name: 'Howdens, Coldhams Road',
  view: [2109.39, -330.729, 2114.013, -351.008, 3.105],
  eaves: 5.94,
  roofRise: 0.96,
  wall: 'brick:#ac7158',
  roof: 'metal:#939a9c',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 3,
        section: [
          [0, 5.94],
          [10.46, 6.9],
          [20.94, 5.94],
        ],
        brick: 'brick:#ac7158',
        dado: 2.93,
        cladding: 'metal:#575d62',
        flashing: charcoal,
        roof: 'metal:#939a9c',
        rooflights: [3.18, 9.57, 16.02, 22.44],
      },
      (side, i) => {
        if (i === 3) {
          pipe(side, 0.34)
          windowBay(side, 5.68, 4.81, 0.29, 2.61, 4, charcoal, joinery)
          entrance(side, 9.45, 2.15, charcoal, true, 2.62)
          windowBay(side, 13.51, 5.29, 0.82, 2.61, 5, bright)
          k.box(9.46, 2.76, 0.47, 3.19, 0.117, 1.09, charcoal)
          k.box(9.46, 2.79, 1.017, 3.21, 0.133, 0.047, 'enamel:#aa302a')
          board(k, 9.51, 4.33, 10.5, 1.55, 'HOWDENS', '#b72924', '#fff7ee')
          shutter(side, 21.04, 4.73, 4.36, 'enamel:#424d57')
          pipe(side, side.w - 0.34)
        } else if (i === 2) {
          // West gable alongside the bend of Coldhams Road.
          board(k, 11.37, 4.42, 8.3, 1.28, 'HOWDENS', '#b72924', '#fff7ee')
          windowBay(side, 17.09, 3.87, 1.09, 2.63, 4, bright)
          exitDoor(side, 5.05, charcoal)
          pipe(side, 0.38)
        } else if (i === 1) {
          windowBay(side, 6.35, 3.61, 3.62, 4.55, 4)
          windowBay(side, 12.82, 3.61, 3.62, 4.55, 4)
          exitDoor(side, 20.91, 'enamel:#6a4843', 1.84)
          pipe(side, 0.31)
          pipe(side, side.w - 0.31)
        } else {
          windowBay(side, 14.91, 3.29, 3.71, 4.5, 3)
          exitDoor(side, 6.58, charcoal)
        }
      }
    )
  },
} satisfies BuildingDetail
