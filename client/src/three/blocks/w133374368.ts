import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { board, entrance, exitDoor, hall, pipe, shutter, windowBay } from './coldhamsTrade'

// Unit 7. Cambridge showroom and mosaic displays, with dimensions and
// return elevations estimated from the industrial estate plans.
// https://www.toppstiles.co.uk/store_finder/cambridge
const frame = 'metal:#314456',
  blue = 'enamel:#204b76'
const samples = ['#cfbb9e', '#f0e9dd', '#5f847d', '#9e9d98', '#385368', '#ba714d']
function tiles(k: Kit, w: number) {
  for (let j = 0; j < 3; j++) {
    const x = ((j - 1) * w) / 3,
      width = w / 3 - 0.056
    k.box(x, 1.045, -0.366, width, 1.86, 0.098, '#6f665c')
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 2; col++) {
        const tint = samples[(j * 2 + ((col + row) % 2)) % samples.length]
        k.box(
          x + ((col - 0.5) * (width - 0.07)) / 2,
          0.402 + row * 0.429,
          -0.267,
          (width - 0.09) / 2,
          0.414,
          0.069,
          tint
        )
      }
  }
  k.box(0, 0.087, -0.338, w - 0.022, 0.174, 0.34, '#d7d4cb')
}

export default {
  id: 'w133374368',
  name: 'Topps Tiles, Coldhams Road',
  view: [2143.647, -324.087, 2147.613, -341.809, 2.925],
  eaves: 6.5,
  roofRise: 0.9,
  wall: 'brick:#ab765d',
  roof: 'metal:#938e87',
  mass(k, site) {
    return hall(
      k,
      site,
      {
        eave: 3,
        section: [
          [0, 6.5],
          [10.77, 7.4],
          [21.52, 6.5],
        ],
        brick: 'brick:#ab765d',
        dado: 2.97,
        cladding: 'metal:#746051',
        flashing: 'metal:#514236',
        roof: 'metal:#938e87',
        rooflights: [2.68, 8.08, 13.44, 18.82],
      },
      (side, i) => {
        if (i === 3) {
          // Double doors beneath the white-on-blue panel. Ceramic
          // samples and poster frames stay behind the building line.
          windowBay(side, 4.16, 4.39, 0.33, 2.59, 3, frame, tiles)
          entrance(side, 7.93, 2.37, frame, true, 2.58)
          for (const [j, x] of [10.39, 11.73, 13.07].entries()) {
            k.box(x, 1.61, 0.054, 1.21, 1.67, 0.098, frame)
            k.box(x, 1.61, 0.109, 1.112, 1.573, 0.032, '#faf5e6')
            k.box(x, 1.81, 0.133, 1.018, 1.029, 0.026, samples[2 * j])
            k.box(x, 1.098, 0.137, 1.018, 0.314, 0.03, blue)
            for (const y of [1.157, 1.061]) k.box(x, y, 0.157, 0.76, 0.034, 0.021, '#d1e0d7')
          }
          board(k, 7.85, 4.28, 8.25, 1.66, 'Topps Tiles', '#175797', '#fffefa')
          k.box(7.93, 2.803, 0.362, 3.52, 0.187, 0.897, blue)
          shutter(side, 17.48, 4.36, 4.55, 'enamel:#3f5165')
          pipe(side, 0.25)
          pipe(side, side.w - 0.25)
        } else if (i === 2) {
          windowBay(side, 16.56, 4.52, 0.98, 2.61, 4)
          board(k, 15.92, 4.39, 5.32, 1.03, 'Topps Tiles', '#175797', '#fffefa')
          exitDoor(side, 5.77, blue)
        } else if (i === 1) {
          pipe(side, 0.24)
          windowBay(side, 5.54, 3.27, 4.33, 5.22, 3)
          windowBay(side, 10.72, 3.27, 4.33, 5.22, 3)
          exitDoor(side, 16.16, frame, 1.85)
          pipe(side, side.w - 0.24)
        } else {
          // Narrow service gap beside the taller stepped unit.
          pipe(side, 3.6)
          pipe(side, side.w - 0.26)
        }
      }
    )
  },
} satisfies BuildingDetail
