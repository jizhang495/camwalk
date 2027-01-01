import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bistro, cup, disc } from './shopProps'

// North side of the square. The turquoise letters over the door and
// the line of folding windows are visible in Reginald Bassey's May 2022 views.
// https://commons.wikimedia.org/wiki/File:A_view_of_Cambridge,_UK_23.jpg
// https://commons.wikimedia.org/wiki/File:A_view_of_Cambridge,_UK_25.jpg
const ink = 'metal:#222729',
  wood = '#895937',
  amber = '#b65029',
  linen = '#e4dbc5'
const lamps = ['#e64e29', '#db9543', '#ec5a21', '#a8ad29']

function light(k: Kit, x: number, z: number, tint: string) {
  k.cyl(x, 2.577, z, 0.012, 0.014, 0.691, ink, 5)
  cup(k, x, 2.222, z, 0.058, 0.231, 0.145, tint, 8)
  cup(k, x, 2.148, z, 0.191, 0.195, 0.023, 'light:#ffdc9c', 8)
}

function entrance(k: Kit) {
  k.sign(2.75, 2.889, -0.092, 2.674, 0.277, 'las IGUANAS', 'transparent', '#34cbd9', 0, {
    border: false,
    weight: 680,
    height: 0.86,
    pixelsPerMetre: 440,
  })
  for (const x of [0.55, 5.41]) {
    k.box(x, 3.656, 0.13, 0.117, 0.476, 0.227, ink)
    k.rod(x, 3.668, 0.095, x, 3.941, 0.417, 0.034, ink, 6)
    k.cyl(x, 3.959, 0.417, 0.026, 0.257, 0.149, ink, 10)
    k.cyl(x, 3.836, 0.417, 0.202, 0.157, 0.113, 'light:#fff0ce', 9)
  }
  // The outer pair of doors remains shut.
  k.box(2.948, 1.096, -0.255, 0.038, 0.462, 0.067, 'metal:#c4c4b8')
  k.at(2.75, -0.298, -0.411, 0, () => {
    lining(k, 3.759, 3.046, 5.2, '#a7704a', '#7b5940')
    k.at(0.195, 0, -3.576, 0, () => counter(k, 2.979, '#bc835a', '#4b3027'))
    for (let i = 0; i < 2; i++) {
      const y = 1.354 + i * 0.413
      k.box(0, y - 0.087, -4.964, 2.889, 0.047, 0.188, ink)
      for (let j = 0; j < 10; j++) {
        const x = -1.228 + j * 0.272
        cup(k, x, y + 0.048, -4.943, 0.066, 0.069, 0.215, j % 3 ? '#562725' : '#385345')
        cup(k, x, y + 0.195, -4.945, 0.02, 0.035, 0.099, j % 2 ? '#7f7b40' : '#c39b5a')
      }
    }
    for (const x of [-1, 0, 1]) light(k, x, -3.246, '#c9522c')
  })
}

// The operator shows pale chairs, orange booths and low hanging lamps.
// Table spacing and the position of the bar are estimates.
// https://www.iguanas.co.uk/restaurants/cambridge
function dining(k: Kit) {
  k.at(9.75, -0.228, -0.418, 0, () => {
    lining(k, 6.483, 3.071, 5.829, linen, '#896547')
    for (const s of [-1, 1]) {
      k.box(1.414 * s, 0.376, -4.917, 2.577, 0.748, 0.713, wood)
      k.box(1.414 * s, 0.818, -4.793, 2.607, 0.661, 0.202, amber)
    }
    for (const [i, x] of [-2.183, 0.037, 2.05].entries()) {
      for (const [row, z] of [-1.203, -3.412].entries()) {
        if (!row && i === 1) continue
        k.at(x, 0, z, 0, () => bistro(k, wood, row ? amber : '#95b2ae'))
        light(k, x, z, lamps[i + row])
      }
    }
    for (const x of [-2.056, -0.454, 1.116, 2.026]) {
      disc(k, x, 1.926, -5.745, 0.33, '#bf582f', 12)
      disc(k, x, 1.926, -5.725, 0.246, '#91682a', 12)
      disc(k, x, 1.926, -5.713, 0.148, '#66828b', 12)
    }
  })
}

// The lobby to the right is separately glazed. A stair rail and pale
// service boxes can be seen in the November 2026 Cheffins view.
function lobby(k: Kit) {
  k.at(15.4, -0.135, -0.407, 0, () => {
    lining(k, 3.935, 3.03, 4.422, '#e6e3dd', 'flags:#c4b9aa')
    for (let i = 0; i < 7; i++)
      k.box(-0.045 + i * 0.243, (i + 1) * 0.084, -3.528, 0.246, (i + 1) * 0.168, 1.449, 'stone:#bbb4a6')
    k.rod(-0.14, 0.957, -2.817, 1.524, 2.15, -2.817, 0.033, 'metal:#6c6c6b', 6)
    k.box(1.338, 0.439, -1.396, 0.995, 0.882, 0.507, '#cdcac0')
    for (let i = 0; i < 4; i++) k.box(1.279, 0.197 + i * 0.182, -1.124, 0.651, 0.042, 0.027, '#62554a')
    k.box(-1.286, 1.398, -2.127, 0.712, 2.796, 0.71, '#e7e4db')
  })
}

export function northFront(k: Kit) {
  entrance(k)
  dining(k)
  lobby(k)
}
