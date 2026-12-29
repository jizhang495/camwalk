import type { Kit } from '../kit'
import { strip } from '../regional/barnabasChurch'

// Salisbury Arms from Wilkin Street, John Sutton, 28 May 2024.
// https://www.geograph.org.uk/photo/7784268
// The boards face the same way, with an extra face on the hanging one.
const iron = 'enamel:#242831'
const rim = '#143951'
const blue = '#206392'
const white = '#f7f2de'
const gold = '#f6ce70'
const letters = {
  font: '"Arial Narrow", Arial, sans-serif',
  weight: 700,
  height: 0.94,
  tracking: 0.055,
  border: false,
}

/** Large blue sign below the narrow roof aerial. Centre on the west gable. */
export function westBoard(k: Kit) {
  k.box(0, 5, 0.072, 1.72, 1.17, 0.139, rim)
  k.box(0, 5, 0.145, 1.62, 1.07, 0.036, blue)
  for (const s of [-1, 1]) {
    k.box(s * 0.84, 5, 0.143, 0.041, 1.13, 0.066, '#34749c')
    k.box(0, 5 + s * 0.563, 0.145, 1.76, 0.04, 0.07, '#7aafcb')
    k.cyl(s * 0.694, 5.044, 0.172, 0.032, 0.032, 0.012, gold, 7, Math.PI / 2)
  }
  k.box(0, 5.612, 0.12, 1.803, 0.043, 0.246, iron)
  k.sign(0, 5.314, 0.17, 0.234, 0.148, 'THE', 'transparent', white, 0, letters)
  k.sign(0, 5.049, 0.17, 1.292, 0.318, 'SALISBURY', 'transparent', '#ffe3a0', 0, letters)
  k.sign(0, 4.727, 0.17, 0.686, 0.314, 'ARMS', 'transparent', '#ffe3a0', 0, letters)
  // Two clips stand the mast clear of the roof verge and the sign cable.
  for (const y of [6.422, 6.823]) k.box(0, y, 0.086, 0.185, 0.054, 0.202, iron)
  k.cyl(0.035, 7.681, 0.158, 0.018, 0.026, 2.596, 'metal:#bcbdb7', 6)
  k.box(0.035, 9.002, 0.16, 0.211, 0.159, 0.105, 'metal:#717379')
  for (const x of [-0.053, 0.123]) k.cyl(x, 9.151, 0.156, 0.012, 0.012, 0.229, iron, 5)
  strip(
    k,
    [
      [-0.055, 6.72],
      [-0.065, 5.85],
      [1.403, 5.85],
      [1.548, 5.749],
      [1.548, 3.799],
    ],
    0.012,
    0.012,
    0.024,
    iron
  )
}

/** A simplified shield with blue waves, gold charges and a light name panel. */
function shield(k: Kit) {
  k.box(0, 0, 0, 0.772, 1.064, 0.064, rim)
  for (const s of [-1, 1])
    k.at(0, 0, s * 0.035, s < 0 ? Math.PI : 0, () => {
      k.box(0, 0.132, 0.005, 0.706, 0.699, 0.012, white)
      for (const side of [-1, 1]) {
        const x = side * 0.177
        k.box(x, 0.143 - side * 0.16, 0.015, 0.338, 0.307, 0.019, blue)
        k.box(x, 0.143 + side * 0.16, 0.03, 0.131, 0.208, 0.021, gold)
        for (const dy of [-0.076, 0.033]) {
          const y = 0.143 - side * 0.16 + dy
          strip(
            k,
            [
              [x - 0.163, y],
              [x - 0.072, y + 0.046],
              [x + 0.067, y],
              [x + 0.162, y + 0.05],
            ],
            0.019,
            0.024,
            0.012,
            white
          )
        }
        k.box(side * 0.209, -0.41, 0.014, 0.394, 0.042, 0.03, gold, 0, 0, side * 0.462)
      }
      k.box(0, -0.223, 0.029, 0.716, 0.144, 0.018, white)
      k.tri([-0.34, -0.29, 0.026], [0, -0.483, 0.026], [0.34, -0.29, 0.026], white)
      k.sign(0, -0.223, 0.048, 0.681, 0.131, 'SALISBURY', 'transparent', rim, 0, letters)
      k.sign(0, -0.347, 0.048, 0.327, 0.114, 'ARMS', 'transparent', rim, 0, letters)
      k.sign(0, 0.818, 0.041, 0.804, 0.182, 'WELLS & CO', 'transparent', white, 0, {
        border: false,
        height: 0.6,
        weight: 600,
      })
    })
}

/** The sign hangs above head height on the kitchen side of the last door. */
export function wilkinSign(k: Kit) {
  k.at(26.34, 3.436, 0.556, Math.PI / 2, () => {
    k.box(0.032, 0.82, 0, 1.046, 0.25, 0.106, iron)
    k.box(0, 0.628, 0, 0.92, 0.038, 0.132, iron)
    k.box(0, -0.55, 0, 0.796, 0.047, 0.12, iron)
    k.box(0.527, 0.704, 0, 0.093, 0.49, 0.107, iron)
    for (const side of [-1, 1]) k.cyl(side * 0.288, 0.624, 0, 0.019, 0.019, 0.212, iron, 5)
    k.box(0, -0.596, 0, 0.131, 0.131, 0.123, gold, 0, 0, Math.PI / 4)
    shield(k)
  })
}
